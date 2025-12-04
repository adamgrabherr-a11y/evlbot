FROM node:20-alpine

# Install yarn
RUN corepack enable && corepack prepare yarn@stable --activate

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json tsconfig.json ./

# Copy source files
COPY src ./src

# Install dependencies
RUN yarn install --frozen-lockfile

# Build TypeScript
RUN yarn build

# Remove dev dependencies
RUN yarn install --production --frozen-lockfile

# Expose health check port
EXPOSE 8080

# Run the bot
CMD ["node", "dist/index.js"]
