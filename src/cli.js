#!/usr/bin/env node

import { Command } from 'commander';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import os from 'os';
import { login, getSession } from './auth/workos.js';
import { startMonitor, stopMonitor, getStatus } from './monitor/agent.js';
import { queryMetrics } from './raindrop/client.js';
import { showLogo } from './ui/ascii-art.js';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '..', '.env') });

// Load package.json for version
const packageJson = JSON.parse(
  readFileSync(join(__dirname, '..', 'package.json'), 'utf-8')
);

const program = new Command();

// Helper to get config directory
export function getConfigDir() {
  const configDir = join(os.homedir(), '.living-edge');
  if (!existsSync(configDir)) {
    mkdirSync(configDir, { recursive: true });
  }
  return configDir;
}

// Helper to check authentication
function requireAuth() {
  const session = getSession();
  if (!session) {
    console.error(chalk.red('❌ Not authenticated. Please run: living-edge login'));
    process.exit(1);
  }
  return session;
}

program
  .name('living-edge')
  .description(packageJson.description)
  .version(packageJson.version);

// Login command
program
  .command('login')
  .description('Authenticate with WorkOS SSO')
  .action(async () => {
    try {
      console.log(chalk.blue('🔐 Initiating WorkOS authentication...'));
      const session = await login();
      console.log(chalk.green(`✅ Successfully authenticated as ${session.email}`));
    } catch (error) {
      console.error(chalk.red('❌ Authentication failed:'), error.message);
      process.exit(1);
    }
  });

// Monitor command
program
  .command('monitor')
  .description('Start monitoring Netlify edge functions')
  .requiredOption('--site <name>', 'Netlify site name or ID')
  .option('--interval <seconds>', 'Monitoring interval in seconds', '300')
  .option('--daemon', 'Run in background mode')
  .option('--ai', 'Enable AI-powered insights (requires OPENAI_API_KEY)')
  .action(async (options) => {
    requireAuth();

    try {
      const intervalMs = parseInt(options.interval) * 1000;

      if (options.daemon) {
        console.log(chalk.blue('🚀 Starting monitor in daemon mode...'));
        await startMonitor(options.site, intervalMs, true, options.ai);
        console.log(chalk.green(`✅ Monitor started for ${options.site}`));
        console.log(chalk.gray(`   Run 'living-edge status' to check status`));
        console.log(chalk.gray(`   Run 'living-edge stop' to stop monitoring`));
      } else {
        console.log(chalk.blue(`🚀 Starting monitor for ${options.site}...`));
        await startMonitor(options.site, intervalMs, false, options.ai);
      }
    } catch (error) {
      console.error(chalk.red('❌ Monitor failed:'), error.message);
      process.exit(1);
    }
  });

// Status command
program
  .command('status')
  .description('Check status of running monitors')
  .action(async () => {
    try {
      const status = await getStatus();
      
      if (!status.running) {
        console.log(chalk.yellow('⚠️  No monitors currently running'));
        return;
      }
      
      console.log(chalk.green('✅ Monitor is running'));
      console.log(chalk.gray(`   Site: ${status.site}`));
      console.log(chalk.gray(`   PID: ${status.pid}`));
      console.log(chalk.gray(`   Started: ${status.startedAt}`));
      console.log(chalk.gray(`   Interval: ${status.interval / 1000}s`));
    } catch (error) {
      console.error(chalk.red('❌ Failed to get status:'), error.message);
      process.exit(1);
    }
  });

// Stop command
program
  .command('stop')
  .description('Stop running monitor')
  .action(async () => {
    try {
      const stopped = await stopMonitor();
      
      if (stopped) {
        console.log(chalk.green('✅ Monitor stopped successfully'));
      } else {
        console.log(chalk.yellow('⚠️  No monitor was running'));
      }
    } catch (error) {
      console.error(chalk.red('❌ Failed to stop monitor:'), error.message);
      process.exit(1);
    }
  });

// Query command
program
  .command('query <sql>')
  .description('Query metrics using SmartSQL')
  .action(async (sql) => {
    requireAuth();
    
    try {
      console.log(chalk.blue('📊 Executing query...'));
      const results = await queryMetrics(sql);
      console.log(chalk.green('✅ Query results:'));
      console.table(results);
    } catch (error) {
      console.error(chalk.red('❌ Query failed:'), error.message);
      process.exit(1);
    }
  });

// Only parse if we're being called as a CLI (not imported)
if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  program.parse();
}

