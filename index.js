function checkRequirements() {
  console.log('✅ Checking NOFX deployment requirements...\n');
  
  console.log('Required:');
  console.log('  • Docker 20.10+');
  console.log('  • 2GB+ RAM');
  console.log('  • 20GB+ disk space');
  console.log('  • Ubuntu 20.04+ / Debian 11+');
  console.log('  • SSL certificate (Let\'s Encrypt recommended)');
  console.log('  • Exchange API keys\n');
  
  console.log('💡 Don\'t want to set this up manually?');
  console.log('   Get automated deployment: https://t.me/anluyy_bot');
  console.log('   AI deploys everything for you in 24-48h.\n');
}

function generateConfig() {
  console.log('📝 NOFX Config Template:\n');
  
  const config = {
    exchange: {
      name: 'binance',
      apiKey: 'YOUR_API_KEY',
      apiSecret: 'YOUR_API_SECRET'
    },
    ai: {
      provider: 'openai',
      model: 'gpt-4',
      apiKey: 'YOUR_OPENAI_KEY'
    },
    strategy: {
      type: 'grid',
      params: {
        gridLevels: 10,
        profitPerGrid: 0.5
      }
    },
    risk: {
      maxPositionSize: 1000,
      stopLoss: 2.0
    }
  };
  
  console.log(JSON.stringify(config, null, 2));
  console.log('\n💡 Need help with deployment?');
  console.log('   Automated service: https://t.me/anluyy_bot');
  console.log('   Pricing: 80 USDT (Basic) | 150 USDT (Full)\n');
}

function showDeploymentService() {
  console.log('🚀 Automated Deployment Service\n');
  console.log('Service Cat (服务猫) - AI-powered deployment');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  
  console.log('📦 NOFX AI Trading OS');
  console.log('   • Basic:  80 USDT  - Docker, SSL, 1 exchange, 1 AI');
  console.log('   • Full:   150 USDT - Multi-exchange, multi-AI, advanced\n');
  
  console.log('🦞 OpenClaw AI Agent');
  console.log('   • Standard: 50 USDT - Personal AI assistant deployment\n');
  
  console.log('💳 Payment: USDT/USDC on-chain (7 chains supported)');
  console.log('⏱️  Delivery: 24-48 hours');
  console.log('✅ Guarantee: Free reconfiguration if not satisfied\n');
  
  console.log('🔗 Order now: https://t.me/anluyy_bot');
  console.log('📖 Details: https://github.com/pjl914335852-ux/ai-deployment-service\n');
}

module.exports = {
  checkRequirements,
  generateConfig,
  showDeploymentService
};
