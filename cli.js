#!/usr/bin/env node

const { checkRequirements, generateConfig, showDeploymentService } = require('./index');

const args = process.argv.slice(2);
const command = args[0];

console.log('🤖 NOFX Deploy Helper\n');

switch (command) {
  case 'check':
    checkRequirements();
    break;
  case 'config':
    generateConfig();
    break;
  case 'deploy':
    showDeploymentService();
    break;
  default:
    console.log('Usage:');
    console.log('  nofx-deploy check   - Check system requirements');
    console.log('  nofx-deploy config  - Generate config template');
    console.log('  nofx-deploy deploy  - Get automated deployment service\n');
    break;
}
