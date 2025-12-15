export interface BotConfig {
  slackBotToken: string;
  channelId: string;
  channelLogId?: string;
  message: string;
  timezone: string;
  cronTime: string;
  port: number;
  serviceUrl?: string;
}

export interface HealthCheckResponse {
  status: string;
  message: string;
  schedule: string;
  timezone: string;
}
