export interface BotConfig {
  slackBotToken: string;
  channelId: string;
  message: string;
  timezone: string;
  cronTime: string;
  port: number;
}

export interface HealthCheckResponse {
  status: string;
  message: string;
  schedule: string;
  timezone: string;
}
