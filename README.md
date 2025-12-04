# 🤖 Slack Daily Bot (TypeScript)

Lightweight automated Slack bot that sends messages every working day at a scheduled time. Written in TypeScript for type safety and better developer experience.

## ✨ Features

- 📅 Sends messages on weekdays (Monday-Friday) at 10:30 AM
- ⚙️ Fully configurable via environment variables
- 🌍 Timezone-aware scheduling
- 🔧 Simple and lightweight (minimal dependencies)
- 🚀 Easy to deploy on any platform
- 💚 Health check endpoint included
- 🔷 **Written in TypeScript** with full type safety
- 🎯 Class-based architecture for better maintainability

## 📋 Requirements

- Node.js 18.0.0 or higher
- Yarn package manager
- A Slack workspace with admin access

## 🚀 Quick Start

### 1. Set Up Slack App

1. Go to https://api.slack.com/apps
2. Click **Create New App** → **From scratch**
3. Name your app (e.g., "Daily Bot") and select your workspace
4. Go to **OAuth & Permissions** → **Bot Token Scopes**
5. Add these scopes:
   - `chat:write`
   - `chat:write.public` (optional, for public channels)
6. Click **Install to Workspace** at the top
7. Copy the **Bot User OAuth Token** (starts with `xoxb-`)

### 2. Get Channel ID

1. Open Slack and go to your target channel
2. Right-click the channel name → **View channel details**
3. Scroll down and copy the **Channel ID**
4. Or invite the bot: type `/invite @YourBotName` in the channel

### 3. Install Dependencies

```bash
# Install Yarn if you don't have it
npm install -g yarn

# Install project dependencies
yarn install

# Build TypeScript
yarn build
```

### 4. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your values
nano .env
```

Add your Slack credentials:
```env
SLACK_BOT_TOKEN=xoxb-your-actual-token-here
SLACK_CHANNEL_ID=C1234567890
SLACK_MESSAGE=Good morning team! 🌅
TIMEZONE=Europe/Prague
CRON_TIME=30 10 * * 1-5
```

### 5. Test the Bot

```bash
# Run test to verify configuration
yarn test
```

You should see: `✅ Test message sent successfully!`

### 6. Start the Bot

```bash
# Production mode (compiled JavaScript)
yarn build
yarn start

# Development mode (with ts-node, no build needed)
yarn dev
```

The bot will:
- ✅ Start running immediately
- 📅 Send messages at the scheduled time
- 🌐 Run a health check server on port 8080

## 📂 Project Structure

```
slack-bot-ts/
├── src/
│   ├── index.ts          # Main bot application
│   ├── test.ts           # Test script
│   ├── config.ts         # Configuration loader
│   └── types.ts          # TypeScript type definitions
├── dist/                 # Compiled JavaScript (after build)
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── .env.example          # Environment variables template
├── .env                  # Your configuration (git-ignored)
├── .gitignore            # Git ignore rules
├── setup.sh              # Automated setup script
└── README.md             # This file
```

## ⚙️ Configuration

All configuration is done via the `.env` file:

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SLACK_BOT_TOKEN` | ✅ Yes | - | Your bot's OAuth token |
| `SLACK_CHANNEL_ID` | ✅ Yes | - | Target channel ID |
| `SLACK_MESSAGE` | No | "Good morning team! 🌅..." | Message to send |
| `CRON_TIME` | No | `30 10 * * 1-5` | Cron schedule |
| `TIMEZONE` | No | `Europe/Prague` | Timezone for scheduling |
| `PORT` | No | `8080` | Health check server port |

### Cron Schedule Format

```
* * * * *
│ │ │ │ │
│ │ │ │ └─ Day of week (0-7, 0 or 7 = Sunday)
│ │ │ └─── Month (1-12)
│ │ └───── Day of month (1-31)
│ └─────── Hour (0-23)
└───────── Minute (0-59)
```

**Examples:**
- `30 10 * * 1-5` - 10:30 AM, Monday to Friday
- `0 9 * * 1-5` - 9:00 AM, Monday to Friday
- `30 14 * * *` - 2:30 PM, every day
- `0 8 * * 1,3,5` - 8:00 AM, Monday, Wednesday, Friday

## 🛠️ Development

```bash
# Install dependencies
yarn install

# Build TypeScript
yarn build

# Run in development mode (no build needed)
yarn dev

# Test Slack connection
yarn test

# Watch mode (auto-rebuild on changes)
yarn watch

# Run compiled version
yarn start
```

## 🔷 TypeScript Benefits

This project uses TypeScript to provide:

- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: IntelliSense and autocomplete
- **Code Documentation**: Interfaces serve as documentation
- **Refactoring Confidence**: Rename with confidence
- **Modern JavaScript**: Use latest ES features

### Type Definitions

```typescript
// BotConfig interface
interface BotConfig {
  slackBotToken: string;
  channelId: string;
  message: string;
  timezone: string;
  cronTime: string;
  port: number;
}

// Health check response type
interface HealthCheckResponse {
  status: string;
  message: string;
  schedule: string;
  timezone: string;
}
```

## 🚀 Deployment

### DigitalOcean App Platform

1. Push code to GitHub
2. Go to DigitalOcean → **Create** → **Apps**
3. Connect your repository
4. Choose **Worker** type
5. Set build command: `yarn install && yarn build`
6. Set run command: `yarn start`
7. Add environment variables from your `.env`
8. Deploy!

**Cost:** ~$5/month

### DigitalOcean Droplet

```bash
# Connect to droplet
ssh root@your_droplet_ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Install Yarn
npm install -g yarn

# Install PM2
yarn global add pm2

# Clone/upload your code
git clone https://github.com/yourusername/slack-bot.git
cd slack-bot

# Install dependencies and build
yarn install
yarn build

# Create .env file with your credentials
nano .env

# Start with PM2
pm2 start dist/index.js --name slack-bot
pm2 startup
pm2 save
```

**Cost:** ~$4-6/month

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine

RUN corepack enable && corepack prepare yarn@stable --activate

WORKDIR /app

COPY package.json tsconfig.json ./
COPY src ./src

RUN yarn install
RUN yarn build

EXPOSE 8080

CMD ["yarn", "start"]
```

Build and run:
```bash
docker build -t slack-bot .
docker run -d --name slack-bot --env-file .env slack-bot
```

## 🔍 Monitoring

### Check Status

Visit `http://localhost:8080` or your server's URL to see:
- Bot status
- Current schedule
- Timezone setting

### View Logs

**Local/PM2:**
```bash
pm2 logs slack-bot
```

**DigitalOcean App Platform:**
- Go to your app → **Runtime Logs**

**Docker:**
```bash
docker logs -f slack-bot
```

## 🐛 Troubleshooting

### Bot not sending messages?

1. **Check logs** for errors
2. **Verify timezone** - server might be in different timezone
3. **Test connection** - Run `yarn test`
4. **Check bot permissions** in Slack app settings
5. **Ensure bot is invited** to the channel

### TypeScript build errors?

```bash
# Clean and rebuild
rm -rf dist
yarn build
```

### "Invalid auth" error?

- Your `SLACK_BOT_TOKEN` is incorrect or expired
- Go to https://api.slack.com/apps → Your App → OAuth & Permissions
- Reinstall the app to get a new token

### "Channel not found" error?

- Your `SLACK_CHANNEL_ID` is incorrect
- Double-check the channel ID
- Invite the bot: `/invite @YourBotName` in the channel

## 📦 Scripts Reference

| Command | Description |
|---------|-------------|
| `yarn install` | Install dependencies |
| `yarn build` | Compile TypeScript to JavaScript |
| `yarn start` | Run compiled bot (production) |
| `yarn dev` | Run bot in development mode with ts-node |
| `yarn test` | Test Slack connection |
| `yarn watch` | Watch for changes and auto-rebuild |

## 🎯 TypeScript vs JavaScript

**Why TypeScript?**

✅ **Type Safety**: Prevents runtime errors
✅ **Better IDE Support**: Autocomplete and IntelliSense
✅ **Refactoring**: Change code with confidence
✅ **Documentation**: Types serve as inline documentation
✅ **Modern Features**: Use latest JavaScript features

**Trade-offs:**

⚠️ Requires compilation step (`yarn build`)
⚠️ Additional dependencies (@types packages)
⚠️ Slightly more complex setup

**When to use JavaScript instead:**
- Very simple scripts
- Quick prototypes
- No IDE support needed

## 📝 License

MIT License - Feel free to use this for any purpose!

## 🤝 Contributing

Found a bug or have a feature request? Please open an issue!

## 💡 Tips

- Use `yarn dev` during development (no build needed)
- Use `yarn start` for production (better performance)
- TypeScript will catch many bugs before runtime
- Check `src/types.ts` for all type definitions
- Use VS Code for best TypeScript experience

## 🆘 Support

If you need help:
1. Check the troubleshooting section above
2. Verify TypeScript compilation: `yarn build`
3. Review DigitalOcean or hosting platform docs
4. Check Slack API documentation
5. Open an issue in this repository

---

Made with ❤️ and TypeScript for automated Slack messaging
