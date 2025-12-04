#!/bin/bash

echo "🤖 Slack Daily Bot (TypeScript) - Quick Setup"
echo "=============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "   Install from: https://nodejs.org/"
    exit 1
fi

# Check if Yarn is installed
if ! command -v yarn &> /dev/null; then
    echo "📦 Installing Yarn..."
    npm install -g yarn
fi

echo "✅ Node.js $(node --version) found"
echo "✅ Yarn $(yarn --version) found"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
yarn install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env file with your Slack credentials:"
    echo "   - SLACK_BOT_TOKEN"
    echo "   - SLACK_CHANNEL_ID"
    echo ""
    echo "Run 'nano .env' to edit the file"
    echo ""
else
    echo "✅ .env file already exists"
    echo ""
fi

# Build TypeScript
echo "🔨 Building TypeScript..."
yarn build

if [ $? -ne 0 ]; then
    echo "❌ Failed to build TypeScript"
    exit 1
fi

echo "✅ TypeScript build successful"
echo ""

echo "🚀 Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit .env file with your credentials"
echo "  2. Run 'yarn test' to test connection"
echo "  3. Run 'yarn start' to start the bot"
echo "  4. Or run 'yarn dev' for development mode"
echo ""
