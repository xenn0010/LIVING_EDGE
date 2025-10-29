import { getSiteInfo, discoverEdgeFunctions } from '../netlify/client.js';
import { testFromAllRegions, calculateStats } from '../testing/regions.js';
import { storeBaseline, getBaseline, storeMetric, storeAlert, getRecentAlerts } from '../raindrop/client.js';
import { renderDashboard } from '../ui/dashboard.js';
import { generateInsights } from '../ai/insights.js';
import chalk from 'chalk';
import { existsSync, readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'fs';
import { join } from 'path';
import { getConfigDir } from '../cli.js';
import { fork } from 'child_process';

const ALERT_THRESHOLD = parseFloat(process.env.ALERT_THRESHOLD) || 0.20; // 20% threshold
let aiInsightsEnabled = false;

// Get monitor state file path
function getMonitorStatePath() {
  return join(getConfigDir(), 'monitor-state.json');
}

// Get PID file path
function getPidPath() {
  return join(getConfigDir(), 'monitor.pid');
}

// Get logs directory
function getLogsDir() {
  const logsDir = join(getConfigDir(), 'logs');
  if (!existsSync(logsDir)) {
    mkdirSync(logsDir, { recursive: true });
  }
  return logsDir;
}

// Check if monitor is running
function isMonitorRunning() {
  const pidPath = getPidPath();
  
  if (!existsSync(pidPath)) {
    return false;
  }
  
  try {
    const pid = parseInt(readFileSync(pidPath, 'utf-8'));
    process.kill(pid, 0); // Check if process exists
    return true;
  } catch (error) {
    // Process doesn't exist
    unlinkSync(pidPath);
    return false;
  }
}

// Monitor loop
async function monitorLoop(site, interval, isDashboard = true) {
  console.log(chalk.blue(`🔍 Discovering site: ${site}`));
  
  // Get site info
  const siteInfo = await getSiteInfo(site);
  console.log(chalk.green(`✅ Found site: ${siteInfo.name} (${siteInfo.url})`));
  
  // Discover edge functions
  console.log(chalk.blue('🔍 Discovering edge functions...'));
  const edgeFunctions = await discoverEdgeFunctions(siteInfo.id);
  console.log(chalk.green(`✅ Found ${edgeFunctions.length} endpoint(s)`));
  
  if (edgeFunctions.length === 0) {
    throw new Error('No edge functions found to monitor');
  }
  
  // Initialize monitoring data
  const monitoringData = {
    site: siteInfo,
    endpoints: edgeFunctions,
    results: [],
    alerts: [],
    startTime: new Date().toISOString(),
  };
  
  let cycleCount = 0;
  
  // Monitoring cycle
  const runCycle = async () => {
    cycleCount++;
    const cycleStartTime = new Date();
    
    for (const endpoint of edgeFunctions) {
      console.log(chalk.gray(`\n📡 Testing ${endpoint.name} from all regions...`));
      
      // Test from all regions
      const results = await testFromAllRegions(endpoint.url);
      const stats = calculateStats(results);
      
      // Check for baseline
      let baseline = await getBaseline(endpoint.url);
      let isAnomalous = false;
      let deviation = 0;
      
      if (!baseline) {
        // First run - establish baseline
        console.log(chalk.yellow(`📊 Learning baseline for ${endpoint.name}...`));
        await storeBaseline(endpoint.url, stats.avgLatency);
        baseline = { avgLatency: stats.avgLatency };
      } else {
        // Compare against baseline
        deviation = (stats.avgLatency - baseline.avgLatency) / baseline.avgLatency;
        
        if (Math.abs(deviation) > ALERT_THRESHOLD) {
          isAnomalous = true;
          
          const alert = {
            endpoint: endpoint.name,
            url: endpoint.url,
            type: deviation > 0 ? 'latency_spike' : 'latency_drop',
            baseline: baseline.avgLatency,
            current: stats.avgLatency,
            deviation: Math.round(deviation * 100),
            timestamp: new Date().toISOString(),
          };
          
          await storeAlert(alert);
          monitoringData.alerts.push(alert);
          
          console.log(chalk.red(`🚨 ALERT: ${endpoint.name} latency ${deviation > 0 ? 'increased' : 'decreased'} by ${Math.abs(Math.round(deviation * 100))}%`));
          console.log(chalk.red(`   Baseline: ${baseline.avgLatency}ms → Current: ${stats.avgLatency}ms`));
        }
      }
      
      // Store metrics
      const metricData = {
        endpoint: endpoint.name,
        url: endpoint.url,
        timestamp: new Date().toISOString(),
        stats,
        results,
        baseline: baseline.avgLatency,
        isAnomalous,
        deviation: Math.round(deviation * 100),
      };
      
      await storeMetric(metricData);
      monitoringData.results.push(metricData);

      // Display results
      console.log(chalk.green(`✅ ${endpoint.name} results:`));
      console.log(chalk.gray(`   Avg: ${stats.avgLatency}ms | Min: ${stats.minLatency}ms | Max: ${stats.maxLatency}ms | P95: ${stats.p95Latency}ms`));
      console.log(chalk.gray(`   Success: ${stats.successRate.toFixed(1)}% (${stats.successfulTests}/${stats.totalTests})`));

      if (baseline) {
        const color = isAnomalous ? chalk.red : chalk.green;
        console.log(color(`   Baseline: ${baseline.avgLatency}ms | Deviation: ${deviation > 0 ? '+' : ''}${Math.round(deviation * 100)}%`));
      }

      // Generate AI insights if enabled
      if (aiInsightsEnabled) {
        console.log(chalk.cyan('\n🤖 Generating AI insights...'));
        const insights = await generateInsights(metricData);
        console.log(chalk.cyan('\n💡 AI Insights:'));
        console.log(chalk.white(insights.insights));
        console.log(chalk.gray(`   (${insights.type} analysis)\n`));

        // Store insights with metric data
        metricData.aiInsights = insights;
      }
    }
    
    console.log(chalk.blue(`\n⏰ Cycle ${cycleCount} completed. Next check in ${interval / 1000}s...`));
  };
  
  // Start dashboard if in foreground mode
  if (isDashboard) {
    await renderDashboard(monitoringData, runCycle, interval);
  } else {
    // Run cycles in background
    await runCycle();
    setInterval(runCycle, interval);
  }
}

// Start monitoring
export async function startMonitor(site, interval, daemon = false, enableAI = false) {
  if (isMonitorRunning()) {
    throw new Error('Monitor is already running. Stop it first with: living-edge stop');
  }

  // Enable AI insights if requested
  aiInsightsEnabled = enableAI;

  const state = {
    site,
    interval,
    startedAt: new Date().toISOString(),
    pid: process.pid,
    aiEnabled: enableAI,
  };
  
  writeFileSync(getMonitorStatePath(), JSON.stringify(state, null, 2));
  writeFileSync(getPidPath(), process.pid.toString());
  
  if (daemon) {
    // Fork process for background execution
    const child = fork(new URL(import.meta.url).pathname, ['--daemon-mode', site, interval.toString()], {
      detached: true,
      stdio: 'ignore',
    });
    
    child.unref();
    return;
  }
  
  // Run in foreground with dashboard
  try {
    await monitorLoop(site, interval, true);
  } catch (error) {
    // Clean up on error
    if (existsSync(getPidPath())) {
      unlinkSync(getPidPath());
    }
    if (existsSync(getMonitorStatePath())) {
      unlinkSync(getMonitorStatePath());
    }
    throw error;
  }
}

// Get monitor status
export async function getStatus() {
  if (!isMonitorRunning()) {
    return { running: false };
  }
  
  const statePath = getMonitorStatePath();
  
  if (!existsSync(statePath)) {
    return { running: false };
  }
  
  const state = JSON.parse(readFileSync(statePath, 'utf-8'));
  
  return {
    running: true,
    ...state,
  };
}

// Stop monitor
export async function stopMonitor() {
  const pidPath = getPidPath();
  
  if (!existsSync(pidPath)) {
    return false;
  }
  
  try {
    const pid = parseInt(readFileSync(pidPath, 'utf-8'));
    process.kill(pid, 'SIGTERM');
    
    unlinkSync(pidPath);
    
    const statePath = getMonitorStatePath();
    if (existsSync(statePath)) {
      unlinkSync(statePath);
    }
    
    return true;
  } catch (error) {
    // Process doesn't exist, clean up files
    unlinkSync(pidPath);
    return false;
  }
}

// Handle daemon mode (when process is forked)
if (process.argv.includes('--daemon-mode')) {
  const site = process.argv[process.argv.indexOf('--daemon-mode') + 1];
  const interval = parseInt(process.argv[process.argv.indexOf('--daemon-mode') + 2]);
  
  monitorLoop(site, interval, false).catch(error => {
    console.error('Monitor error:', error);
    process.exit(1);
  });
}

