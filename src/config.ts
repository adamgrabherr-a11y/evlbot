import dotenv from 'dotenv';
import { BotConfig } from './types';
import dayjs from 'dayjs';

dotenv.config();

export function loadConfig(): BotConfig {
  const slackBotToken = process.env.SLACK_BOT_TOKEN;
  const channelId = process.env.SLACK_CHANNEL_ID;
  const tz = process.env.TIMEZONE || 'Europe/Prague';

  if (!slackBotToken) {
    throw new Error('❌ SLACK_BOT_TOKEN is required in .env file');
  }

  if (!channelId) {
    throw new Error('❌ SLACK_CHANNEL_ID is required in .env file');
  }

  return {
    slackBotToken,
    channelId,
    message: (process.env.SLACK_MESSAGE || 'Good morning team! 🌅 Daily standup reminder.').replace('{today}', dayjs().tz(tz).format('DD.MM.YYYY')),
    timezone: tz,
    cronTime: process.env.CRON_TIME || '* 6 * * 1-5',
    port: parseInt(process.env.PORT || '3000', 10),
    serviceUrl: process.env.SERVICE_URL,
  };
}
