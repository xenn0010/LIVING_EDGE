#!/usr/bin/env node

/**
 * Living Edge Setup Helper
 * 
 * This script helps you configure Living Edge CLI by guiding you through
 * the credential setup process.
 */

import { existsSync, writeFileSync, readFileSync } from 'fs';
import { createInterface } from 'readline';
import chalk from 'chalk';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

console.log(chalk.cyan.bold('\n🌐 Living Edge Setup Wizard\n'));
console.log('This wizard will help you configure Living Edge CLI.\n');

async function setup() {
  const config = {};
  
  // Check if .env exists
  if (existsSync('.env')) {
    const overwrite = await question(chalk.yellow('⚠️  .env file already exists. Overwrite? (y/N): '));
    if (overwrite.toLowerCase() !== 'y') {
      console.log(chalk.gray('Setup cancelled.'));
      rl.close();
      return;
    }
  }
  
  console.log(chalk.cyan('\n📋 Step 1: WorkOS Configuration\n'));
  console.log(chalk.gray('Get your WorkOS credentials from: https://dashboard.workos.com/\n'));
  
  config.WORKOS_API_KEY = await question('WorkOS API Key (sk_test_...): ');
  config.WORKOS_CLIENT_ID = await question('WorkOS Client ID (client_...): ');
  
  console.log(chalk.cyan('\n📋 Step 2: Netlify Configuration\n'));
  console.log(chalk.gray('Create a token at: https://app.netlify.com/user/applications/personal\n'));
  
  config.NETLIFY_TOKEN = await question('Netlify Token: ');
  
  console.log(chalk.cyan('\n📋 Step 3: Raindrop MCP (Optional)\n'));
  console.log(chalk.gray('If you have Raindrop MCP configured, enter the server path.\n'));
  console.log(chalk.gray('Otherwise, press Enter to use mock storage (works fine for demos!).\n'));
  
  const raindropPath = await question('Raindrop MCP Server Path (optional): ');
  config.RAINDROP_MCP_SERVER_PATH = raindropPath || '';
  config.RAINDROP_MCP_ENDPOINT = 'stdio';
  
  console.log(chalk.cyan('\n📋 Step 4: Monitoring Configuration\n'));
  
  const interval = await question('Monitoring interval in seconds (default: 300): ');
  config.MONITOR_INTERVAL = (parseInt(interval) || 300) * 1000;
  
  const threshold = await question('Alert threshold percentage (default: 20): ');
  config.ALERT_THRESHOLD = (parseFloat(threshold) || 20) / 100;
  
  // Generate .env file
  console.log(chalk.cyan('\n📝 Generating .env file...\n'));
  
  const envContent = `# WorkOS Configuration
# Get your keys from: https://dashboard.workos.com/
WORKOS_API_KEY=${config.WORKOS_API_KEY}
WORKOS_CLIENT_ID=${config.WORKOS_CLIENT_ID}

# Netlify Configuration  
# Create token at: https://app.netlify.com/user/applications/personal
NETLIFY_TOKEN=${config.NETLIFY_TOKEN}

# Raindrop MCP Configuration (optional - will use mock storage if not set)
RAINDROP_MCP_ENDPOINT=${config.RAINDROP_MCP_ENDPOINT}
RAINDROP_MCP_SERVER_PATH=${config.RAINDROP_MCP_SERVER_PATH}

# Monitoring Configuration
MONITOR_INTERVAL=${config.MONITOR_INTERVAL}
ALERT_THRESHOLD=${config.ALERT_THRESHOLD}
`;
  
  writeFileSync('.env', envContent);
  
  console.log(chalk.green('✅ Configuration saved to .env\n'));
  console.log(chalk.cyan('🚀 Next steps:\n'));
  console.log(chalk.gray('1. Authenticate:  ') + chalk.white('node src/cli.js login'));
  console.log(chalk.gray('2. Start monitor: ') + chalk.white('node src/cli.js monitor --site your-site.netlify.app'));
  console.log(chalk.gray('3. View status:   ') + chalk.white('node src/cli.js status'));
  console.log(chalk.gray('\nFor more help, see DEMO.md and README.md\n'));
  
  rl.close();
}

setup().catch((error) => {
  console.error(chalk.red('\n❌ Setup failed:'), error.message);
  rl.close();
  process.exit(1);
});

