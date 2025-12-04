import { WebClient, ChatPostMessageResponse } from '@slack/web-api';
import cron from 'node-cron';
import http from 'http';
import { loadConfig } from './config';
import { HealthCheckResponse } from './types';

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

  constructor() {
    this.config = loadConfig();
    this.slack = new WebClient(this.config.slackBotToken);
  }

  async sendMessage(): Promise<ChatPostMessageResponse> {
    try {
      const result = await this.slack.chat.postMessage({
        channel: this.config.channelId,
        text: this.config.message,
        blocks: [
          {
            type: 'section',
            text: {
              type: 'mrkdwn',
              text: this.config.message,
            },
          },
        ],
      });

      const timestamp = new Date().toISOString();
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

  setupGracefulShutdown(): void {
    const shutdown = (signal: string) => {
      console.log(`\n🛑 Received ${signal}, shutting down gracefully...`);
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
    this.setupGracefulShutdown();
  }
}

// Start the bot
const bot = new SlackBot();
bot.start();
