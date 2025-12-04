import { WebClient } from '@slack/web-api';
import { loadConfig } from './config';

async function testConnection(): Promise<void> {
  console.log('🧪 Testing Slack Bot Connection...\n');

  try {
    const config = loadConfig();
    
    console.log('✅ Environment variables found');
    console.log(`   Channel: ${config.channelId}\n`);

    const slack = new WebClient(config.slackBotToken);

    // Test authentication
    console.log('🔐 Testing authentication...');
    const authTest = await slack.auth.test();
    console.log(`✅ Authenticated as: ${authTest.user}`);
    console.log(`   Team: ${authTest.team}\n`);

    // Send test message
    console.log('📤 Sending test message...');
    const result = await slack.chat.postMessage({
      channel: config.channelId,
      text: '🧪 Test message from Slack Bot (TypeScript)! If you see this, everything is working correctly. ✅',
    });

    console.log('✅ Test message sent successfully!');
    console.log(`   Timestamp: ${result.ts}`);
    console.log('\n🎉 All tests passed! Your bot is ready to use.');
  } catch (error) {
    console.error('\n❌ Test failed:', error instanceof Error ? error.message : error);

    if (error && typeof error === 'object' && 'data' in error) {
      const slackError = error as { data?: { error?: string } };
      
      if (slackError.data?.error === 'invalid_auth') {
        console.error('   → Check your SLACK_BOT_TOKEN');
      } else if (slackError.data?.error === 'channel_not_found') {
        console.error('   → Check your SLACK_CHANNEL_ID');
      } else if (slackError.data?.error === 'not_in_channel') {
        console.error('   → Invite the bot to the channel first');
      }
    }

    process.exit(1);
  }
}

testConnection();
