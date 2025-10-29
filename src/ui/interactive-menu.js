import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { showLogo } from './ascii-art.js';
import { login, getSession } from '../auth/workos.js';
import { startMonitor } from '../monitor/agent.js';
import { getSiteInfo } from '../netlify/client.js';

// Preset monitoring configurations
const PRESETS = {
  quick: {
    name: '⚡ Quick Check (30s intervals)',
    interval: 30,
    description: 'Fast monitoring for active development'
  },
  standard: {
    name: '📊 Standard Monitoring (5min intervals)',
    interval: 300,
    description: 'Balanced monitoring for production'
  },
  intensive: {
    name: '🔥 Intensive Monitoring (10s intervals)',
    interval: 10,
    description: 'High-frequency monitoring for critical periods'
  },
  longTerm: {
    name: '🌙 Long-term Monitoring (30min intervals)',
    interval: 1800,
    description: 'Low-frequency monitoring for trends'
  }
};

// Main interactive menu
export async function showInteractiveMenu() {
  // Show logo
  showLogo();

  console.log(chalk.cyan.bold('\n  Welcome to Living Edge! 🚀\n'));
  console.log(chalk.gray('  Autonomous Multi-Region Edge Function Monitoring\n'));

  // Check if user is logged in
  const session = getSession();

  if (!session) {
    await handleFirstTimeSetup();
  } else {
    console.log(chalk.green(`  ✅ Logged in as: ${session.email}\n`));
    await handleMainMenu(session);
  }
}

// First-time setup flow
async function handleFirstTimeSetup() {
  console.log(chalk.yellow('  ℹ️  You need to authenticate first\n'));

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        { name: '🔐 Login with WorkOS', value: 'login' },
        { name: '❌ Exit', value: 'exit' }
      ]
    }
  ]);

  if (action === 'exit') {
    console.log(chalk.gray('\n  👋 Goodbye!\n'));
    process.exit(0);
  }

  // Perform login
  const spinner = ora('Initiating WorkOS authentication...').start();

  try {
    spinner.text = 'Opening browser for authentication...';
    const session = await login();
    spinner.succeed(chalk.green(`Successfully authenticated as ${session.email}`));

    console.log(chalk.cyan('\n  🎉 Welcome to Living Edge!\n'));

    // After login, show main menu
    await handleMainMenu(session);

  } catch (error) {
    spinner.fail(chalk.red('Authentication failed'));
    console.error(chalk.red(`  Error: ${error.message}\n`));
    process.exit(1);
  }
}

// Main menu for authenticated users
async function handleMainMenu(session) {
  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        { name: '🚀 Start Monitoring', value: 'monitor' },
        { name: '📊 View Status', value: 'status' },
        { name: '🛑 Stop Monitoring', value: 'stop' },
        { name: '💬 Query Metrics', value: 'query' },
        { name: '🔄 Logout', value: 'logout' },
        { name: '❌ Exit', value: 'exit' }
      ]
    }
  ]);

  switch (action) {
    case 'monitor':
      await handleMonitorSetup();
      break;
    case 'status':
      await handleStatus();
      break;
    case 'stop':
      await handleStop();
      break;
    case 'query':
      await handleQuery();
      break;
    case 'logout':
      await handleLogout();
      break;
    case 'exit':
      console.log(chalk.gray('\n  👋 Goodbye!\n'));
      process.exit(0);
  }
}

// Monitor setup wizard
async function handleMonitorSetup() {
  console.log(chalk.cyan('\n  📡 Monitor Setup\n'));

  // Ask for Netlify site
  const { site } = await inquirer.prompt([
    {
      type: 'input',
      name: 'site',
      message: 'Enter your Netlify site name or URL:',
      validate: (input) => {
        if (!input || input.trim().length === 0) {
          return 'Site name is required';
        }
        return true;
      }
    }
  ]);

  // Verify site exists
  const spinner = ora('Verifying site...').start();

  try {
    const siteInfo = await getSiteInfo(site.trim());
    spinner.succeed(chalk.green(`Found site: ${siteInfo.name}`));
    console.log(chalk.gray(`  URL: ${siteInfo.url}\n`));
  } catch (error) {
    spinner.fail(chalk.red('Site not found'));
    console.error(chalk.red(`  Error: ${error.message}\n`));
    return await handleMainMenu(getSession());
  }

  // Choose preset
  const { preset } = await inquirer.prompt([
    {
      type: 'list',
      name: 'preset',
      message: 'Choose a monitoring preset:',
      choices: [
        { name: PRESETS.quick.name, value: 'quick' },
        { name: PRESETS.standard.name, value: 'standard' },
        { name: PRESETS.intensive.name, value: 'intensive' },
        { name: PRESETS.longTerm.name, value: 'longTerm' },
        { name: '⚙️  Custom configuration', value: 'custom' }
      ]
    }
  ]);

  let interval;

  if (preset === 'custom') {
    const { customInterval } = await inquirer.prompt([
      {
        type: 'number',
        name: 'customInterval',
        message: 'Enter monitoring interval (seconds):',
        default: 60,
        validate: (input) => {
          if (input < 5) {
            return 'Interval must be at least 5 seconds';
          }
          return true;
        }
      }
    ]);
    interval = customInterval;
  } else {
    interval = PRESETS[preset].interval;
    console.log(chalk.gray(`  ${PRESETS[preset].description}\n`));
  }

  // AI insights option
  const { enableAI } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'enableAI',
      message: 'Enable AI-powered insights? (requires OpenAI API key)',
      default: !!process.env.OPENAI_API_KEY
    }
  ]);

  if (enableAI && !process.env.OPENAI_API_KEY) {
    console.log(chalk.yellow('\n  ⚠️  OPENAI_API_KEY not found in .env file'));
    console.log(chalk.gray('  AI insights will be disabled. Add your OpenAI API key to enable.\n'));
  }

  // Daemon mode option
  const { daemon } = await inquirer.prompt([
    {
      type: 'list',
      name: 'daemon',
      message: 'How do you want to run the monitor?',
      choices: [
        { name: '📺 Foreground (with live dashboard)', value: false },
        { name: '⚙️  Background (daemon mode)', value: true }
      ]
    }
  ]);

  // Start monitoring
  console.log(chalk.cyan('\n  🚀 Starting monitoring...\n'));

  try {
    await startMonitor(
      site.trim(),
      interval * 1000,
      daemon,
      enableAI && !!process.env.OPENAI_API_KEY
    );

    if (daemon) {
      console.log(chalk.green('\n  ✅ Monitor started in background'));
      console.log(chalk.gray(`  Run 'living-edge status' to check status\n`));
      await handleMainMenu(getSession());
    }
    // If not daemon, startMonitor will run with dashboard and block

  } catch (error) {
    console.error(chalk.red(`\n  ❌ Failed to start monitoring: ${error.message}\n`));
    await handleMainMenu(getSession());
  }
}

// Status handler
async function handleStatus() {
  const { getStatus } = await import('../monitor/agent.js');

  console.log(chalk.cyan('\n  📊 Monitor Status\n'));

  try {
    const status = await getStatus();

    if (!status.running) {
      console.log(chalk.yellow('  ⚠️  No monitors currently running\n'));
    } else {
      console.log(chalk.green('  ✅ Monitor is running'));
      console.log(chalk.gray(`  Site: ${status.site}`));
      console.log(chalk.gray(`  PID: ${status.pid}`));
      console.log(chalk.gray(`  Started: ${status.startedAt}`));
      console.log(chalk.gray(`  Interval: ${status.interval / 1000}s\n`));
    }
  } catch (error) {
    console.error(chalk.red(`  ❌ Error: ${error.message}\n`));
  }

  await handleMainMenu(getSession());
}

// Stop handler
async function handleStop() {
  const { stopMonitor } = await import('../monitor/agent.js');

  console.log(chalk.cyan('\n  🛑 Stopping Monitor\n'));

  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: 'Are you sure you want to stop monitoring?',
      default: false
    }
  ]);

  if (!confirm) {
    console.log(chalk.gray('  Cancelled\n'));
    return await handleMainMenu(getSession());
  }

  const spinner = ora('Stopping monitor...').start();

  try {
    const stopped = await stopMonitor();

    if (stopped) {
      spinner.succeed(chalk.green('Monitor stopped successfully'));
    } else {
      spinner.warn(chalk.yellow('No monitor was running'));
    }
  } catch (error) {
    spinner.fail(chalk.red('Failed to stop monitor'));
    console.error(chalk.red(`  Error: ${error.message}`));
  }

  console.log('');
  await handleMainMenu(getSession());
}

// Query handler
async function handleQuery() {
  const { queryMetrics } = await import('../raindrop/client.js');

  console.log(chalk.cyan('\n  💬 Query Metrics\n'));

  const { queryType } = await inquirer.prompt([
    {
      type: 'list',
      name: 'queryType',
      message: 'Choose a query:',
      choices: [
        { name: '📊 Recent metrics (last 10)', value: 'recent' },
        { name: '🚨 Recent alerts', value: 'alerts' },
        { name: '📈 Performance summary', value: 'summary' },
        { name: '⚙️  Custom SQL query', value: 'custom' },
        { name: '⬅️  Back', value: 'back' }
      ]
    }
  ]);

  if (queryType === 'back') {
    return await handleMainMenu(getSession());
  }

  let sql;

  switch (queryType) {
    case 'recent':
      sql = 'SELECT * FROM metrics ORDER BY timestamp DESC LIMIT 10';
      break;
    case 'alerts':
      sql = 'SELECT * FROM alerts ORDER BY timestamp DESC LIMIT 10';
      break;
    case 'summary':
      sql = 'SELECT endpoint, AVG(avgLatency) as avg_latency, COUNT(*) as checks FROM metrics GROUP BY endpoint';
      break;
    case 'custom':
      const { customSQL } = await inquirer.prompt([
        {
          type: 'input',
          name: 'customSQL',
          message: 'Enter SQL query:',
          validate: (input) => input.trim().length > 0 || 'Query cannot be empty'
        }
      ]);
      sql = customSQL;
      break;
  }

  const spinner = ora('Executing query...').start();

  try {
    const results = await queryMetrics(sql);
    spinner.succeed(chalk.green('Query completed'));

    if (results && results.length > 0) {
      console.log('');
      console.table(results);
    } else {
      console.log(chalk.yellow('\n  No results found\n'));
    }
  } catch (error) {
    spinner.fail(chalk.red('Query failed'));
    console.error(chalk.red(`  Error: ${error.message}\n`));
  }

  await handleMainMenu(getSession());
}

// Logout handler
async function handleLogout() {
  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: 'Are you sure you want to logout?',
      default: false
    }
  ]);

  if (confirm) {
    // Remove session file
    const { unlinkSync, existsSync } = await import('fs');
    const { join } = await import('path');
    const { getConfigDir } = await import('../cli.js');

    const sessionPath = join(getConfigDir(), 'session.json');
    if (existsSync(sessionPath)) {
      unlinkSync(sessionPath);
    }

    console.log(chalk.green('\n  ✅ Logged out successfully'));
    console.log(chalk.gray('  👋 Goodbye!\n'));
    process.exit(0);
  }

  await handleMainMenu(getSession());
}
