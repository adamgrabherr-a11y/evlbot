import { WebClient, ChatPostMessageResponse } from '@slack/web-api';
import cron from 'node-cron';
import http from 'http';
import https from 'https';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { loadConfig } from './config';
import { HealthCheckResponse } from './types';

dayjs.extend(utc);
dayjs.extend(timezone);

if (process.stdout.setDefaultEncoding) {
  process.stdout.setDefaultEncoding('utf8');
}
if (process.stderr.setDefaultEncoding) {
  process.stderr.setDefaultEncoding('utf8');
}

class SlackBot {
  private slack: WebClient;
  private config: ReturnType<typeof loadConfig>;
  private server: http.Server | null = null;
  private selfPingInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.config = loadConfig();
    this.slack = new WebClient(this.config.slackBotToken);
  }

  async sendMessage(): Promise<ChatPostMessageResponse> {
    try {
      const today = dayjs().tz(this.config.timezone).format('DD.MM.YYYY');
      const messageText = this.config.message.replace('{today}', today);

      const result = await this.slack.chat.postMessage({
        channel: this.config.channelId,
        text: messageText,
        blocks: [
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: messageText,
            },
          },
        ],
      });

      const timestamp = dayjs().tz(this.config.timezone).format('DD/MM/YYYY, HH:mm:ss');
      console.log(`✅ [${timestamp}] Message sent successfully to channel ${this.config.channelId}`);

      return result;
    } catch (error) {
      console.error('❌ Error sending message:', error instanceof Error ? error.message : error);
      throw error;
    }
  }

  startScheduler(): void {
    console.log('🤖 Slack Daily Bot Starting...');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📅 Schedule: ${this.config.cronTime}`);
    console.log(`🌍 Timezone: ${this.config.timezone}`);
    console.log(`📢 Channel: ${this.config.channelId}`);
    console.log(`💬 Message: ${this.config.message}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    cron.schedule(
      this.config.cronTime,
      () => {
        this.sendMessage().catch(err => {
          console.error('Failed to send scheduled message:', err);
        });
      },
      {
        timezone: this.config.timezone,
      }
    );

    console.log('✅ Bot is running and waiting for scheduled time');
    console.log('Press Ctrl+C to stop\n');
  }

  startHealthCheckServer(): void {
    this.server = http.createServer((req, res) => {
      if (req.url === '/health') {
        const response: HealthCheckResponse = {
          status: 'ok',
          message: 'Bot is running',
          schedule: this.config.cronTime,
          timezone: this.config.timezone,
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response, null, 2));
      } else if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <html>
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Slack Daily Bot</title>
            </head>
            <body style="font-family: Arial; padding: 20px;">
              <h1>🤖 Slack Daily Bot</h1>
              <p><strong>Status:</strong> Running ✅</p>
              <p><strong>Schedule:</strong> ${this.config.cronTime}</p>
              <p><strong>Timezone:</strong> ${this.config.timezone}</p>
              <p><strong>Channel:</strong> ${this.config.channelId}</p>
              <hr>
              <p><a href="/health">Health Check (JSON)</a></p>
            </body>
          </html>
        `);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    this.server.listen(this.config.port, () => {
      console.log(`🌐 Health check server listening on port ${this.config.port}`);
      console.log(`   Visit: http://localhost:${this.config.port}\n`);
    });
  }

  startSelfPing(): void {
    const PING_INTERVAL = 14 * 60 * 1000; // 14 minutes in milliseconds

    const ping = () => {
      if (this.config.serviceUrl) {
        // Use external URL for Render.com (HTTPS)
        const url = `${this.config.serviceUrl}/health`;

        https.get(url, (res) => {
          const timestamp = dayjs().tz(this.config.timezone).format('DD/MM/YYYY, HH:mm:ss');
          console.log(`🏓 [${timestamp}] Self-ping successful (status: ${res.statusCode})`);
        }).on('error', (error) => {
          console.error('Self-ping error:', error.message);
        });
      } else {
        // Fallback to localhost for local development
        const options = {
          hostname: 'localhost',
          port: this.config.port,
          path: '/health',
          method: 'GET',
        };

        const req = http.request(options, (res) => {
          const timestamp = dayjs().tz(this.config.timezone).format('DD/MM/YYYY, HH:mm:ss');
          console.log(`🏓 [${timestamp}] Self-ping successful (status: ${res.statusCode})`);
        });

        req.on('error', (error) => {
          console.error('Self-ping error:', error.message);
        });

        req.end();
      }
    };

    // Perform initial ping after 1 minute
    setTimeout(() => {
      ping();
      // Then set up regular interval
      this.selfPingInterval = setInterval(ping, PING_INTERVAL);
    }, 60000);

    const target = this.config.serviceUrl || `http://localhost:${this.config.port}`;
    console.log(`🏓 Self-ping enabled: pinging ${target}/health every 14 minutes to prevent inactivity`);
  }

  setupGracefulShutdown(): void {
    const shutdown = async (signal: string) => {
      console.log(`\n🛑 Received ${signal}, shutting down gracefully...`);

      // Send shutdown notification to Slack
      try {
        const timestamp = dayjs().tz(this.config.timezone).format('DD/MM/YYYY, HH:mm:ss');
        const logChannel = this.config.channelLogId || this.config.channelId;
        await this.slack.chat.postMessage({
          channel: logChannel,
          text: `⚠️ Bot is shutting down (${signal}) at ${timestamp}`,
        });
        console.log('📤 Shutdown notification sent to Slack');
      } catch (error) {
        console.error('❌ Failed to send shutdown notification:', error instanceof Error ? error.message : error);
      }

      // Clear self-ping interval
      if (this.selfPingInterval) {
        clearInterval(this.selfPingInterval);
        console.log('🏓 Self-ping stopped');
      }

      if (this.server) {
        this.server.close(() => {
          console.log('👋 Server closed');
          process.exit(0);
        });
      } else {
        process.exit(0);
      }
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  }

  start(): void {
    this.startScheduler();
    this.startHealthCheckServer();
    this.startSelfPing();
    this.setupGracefulShutdown();
  }
}

// Start the bot
const bot = new SlackBot();
bot.start();
