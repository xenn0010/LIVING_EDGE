import blessed from 'blessed';
import chalk from 'chalk';
import { createBanner, createSparkline, createTrendIndicator, imageToAscii } from './img2ascii.js';

// Render blessed-based terminal dashboard
export async function renderDashboard(monitoringData, runCycle, interval) {
  // Create screen
  const screen = blessed.screen({
    smartCSR: true,
    title: 'Living Edge Monitor',
  });
  
  // Banner box (ASCII art header)
  const bannerBox = blessed.box({
    top: 0,
    left: 0,
    width: '100%',
    height: 5,
    content: `{cyan-fg}${createBanner()}{/cyan-fg}`,
    tags: true,
    style: {
      bg: 'black',
    },
  });
  
  // Site info box
  const siteBox = blessed.box({
    top: 5,
    left: 0,
    width: '100%',
    height: 3,
    content: formatSiteInfo(monitoringData.site),
    tags: true,
    border: {
      type: 'line',
    },
    style: {
      border: {
        fg: 'cyan',
      },
    },
  });
  
  // Latency table
  const latencyTable = blessed.box({
    top: 8,
    left: 0,
    width: '70%',
    height: '55%',
    label: ' Region Latency ',
    content: '',
    tags: true,
    border: {
      type: 'line',
    },
    style: {
      border: {
        fg: 'green',
      },
    },
    scrollable: true,
    alwaysScroll: true,
    scrollbar: {
      ch: ' ',
      bg: 'blue',
    },
  });
  
  // Stats box
  const statsBox = blessed.box({
    top: 8,
    left: '70%',
    width: '30%',
    height: '55%',
    label: ' Statistics ',
    content: '',
    tags: true,
    border: {
      type: 'line',
    },
    style: {
      border: {
        fg: 'yellow',
      },
    },
  });
  
  // Alerts box
  const alertsBox = blessed.box({
    top: '63%',
    left: 0,
    width: '100%',
    height: '37%-5',
    label: ' Recent Alerts ',
    content: '{yellow-fg}No alerts yet{/yellow-fg}',
    tags: true,
    border: {
      type: 'line',
    },
    style: {
      border: {
        fg: 'red',
      },
    },
    scrollable: true,
    alwaysScroll: true,
  });
  
  // Status bar
  const statusBar = blessed.box({
    bottom: 0,
    left: 0,
    width: '100%',
    height: 1,
    content: ' {cyan-fg}Press Q to quit{/cyan-fg} | {cyan-fg}Press R to refresh{/cyan-fg} | {cyan-fg}Next check in: calculating...{/cyan-fg}',
    tags: true,
    style: {
      bg: 'blue',
      fg: 'white',
    },
  });
  
  // Add elements to screen
  screen.append(bannerBox);
  screen.append(siteBox);
  screen.append(latencyTable);
  screen.append(statsBox);
  screen.append(alertsBox);
  screen.append(statusBar);
  
  // Quit on Q
  screen.key(['q', 'Q', 'C-c'], () => {
    return process.exit(0);
  });
  
  // Refresh on R
  screen.key(['r', 'R'], async () => {
    await updateDashboard();
  });
  
  // Update dashboard content
  const updateDashboard = async () => {
    // Update latency table
    if (monitoringData.results.length > 0) {
      const latestResult = monitoringData.results[monitoringData.results.length - 1];
      latencyTable.setContent(formatLatencyTable(latestResult));
      
      // Update stats
      statsBox.setContent(formatStats(latestResult));
    }
    
    // Update alerts
    if (monitoringData.alerts.length > 0) {
      alertsBox.setContent(formatAlerts(monitoringData.alerts));
    }
    
    screen.render();
  };
  
  // Countdown timer
  let secondsUntilNext = Math.floor(interval / 1000);
  const countdownTimer = setInterval(() => {
    secondsUntilNext--;
    if (secondsUntilNext <= 0) {
      secondsUntilNext = Math.floor(interval / 1000);
    }
    
    statusBar.setContent(` {cyan-fg}Press Q to quit{/cyan-fg} | {cyan-fg}Press R to refresh{/cyan-fg} | {cyan-fg}Next check in: ${secondsUntilNext}s{/cyan-fg}`);
    screen.render();
  }, 1000);
  
  // Run initial cycle
  await runCycle();
  await updateDashboard();
  
  // Set up monitoring interval
  const monitorInterval = setInterval(async () => {
    await runCycle();
    await updateDashboard();
    secondsUntilNext = Math.floor(interval / 1000);
  }, interval);
  
  // Cleanup on exit
  screen.on('destroy', () => {
    clearInterval(monitorInterval);
    clearInterval(countdownTimer);
  });
  
  screen.render();
}

// Format site info
function formatSiteInfo(site) {
  return `{bold}{cyan-fg}Site:{/cyan-fg}{/bold} ${site.name}  |  {bold}{cyan-fg}URL:{/cyan-fg}{/bold} ${site.url}  |  {bold}{cyan-fg}Status:{/cyan-fg}{/bold} {green-fg}${site.state}{/green-fg}`;
}

// Format latency table with sparklines
function formatLatencyTable(result) {
  let output = '{bold}Endpoint:{/bold} ' + result.endpoint + '\n\n';
  output += '{bold}Region                      Status  Latency    TTFB    Trend{/bold}\n';
  output += '─'.repeat(70) + '\n';
  
  for (const regionResult of result.results) {
    const statusColor = regionResult.success ? 'green' : 'red';
    const statusIcon = regionResult.success ? '✓' : '✗';
    
    let latencyColor = 'green';
    if (regionResult.latency > 300) latencyColor = 'red';
    else if (regionResult.latency > 100) latencyColor = 'yellow';
    
    const regionName = regionResult.regionName.padEnd(28);
    const status = `{${statusColor}-fg}${statusIcon}{/${statusColor}-fg}`;
    const latency = `{${latencyColor}-fg}${regionResult.latency}ms{/${latencyColor}-fg}`.padEnd(20);
    const ttfb = `${regionResult.ttfb}ms`.padEnd(10);
    
    // Add trend indicator
    const trend = result.baseline ? createTrendIndicator(regionResult.latency, result.baseline) : '→';
    
    output += `${regionName}${status}     ${latency}${ttfb}${trend}\n`;
  }
  
  return output;
}

// Format stats with sparklines
function formatStats(result) {
  const stats = result.stats;
  let output = '';
  
  output += '{bold}Average:{/bold}\n';
  output += `  ${stats.avgLatency}ms\n\n`;
  
  output += '{bold}Min / Max:{/bold}\n';
  output += `  ${stats.minLatency}ms / ${stats.maxLatency}ms\n\n`;
  
  output += '{bold}P95:{/bold}\n';
  output += `  ${stats.p95Latency}ms\n\n`;
  
  output += '{bold}Success Rate:{/bold}\n';
  output += `  {green-fg}${stats.successRate.toFixed(1)}%{/green-fg}\n\n`;
  
  if (result.baseline) {
    const deviationColor = result.isAnomalous ? 'red' : 'green';
    const deviationSign = result.deviation > 0 ? '+' : '';
    
    output += '{bold}Baseline:{/bold}\n';
    output += `  ${result.baseline}ms\n\n`;
    
    output += '{bold}Deviation:{/bold}\n';
    output += `  {${deviationColor}-fg}${deviationSign}${result.deviation}%{/${deviationColor}-fg}\n\n`;
  }
  
  // Add latency sparkline if we have historical data
  if (result.results && result.results.length > 0) {
    const latencies = result.results.map(r => r.latency);
    const sparkline = createSparkline(latencies, 20);
    output += '{bold}Trend:{/bold}\n';
    output += `  {cyan-fg}${sparkline}{/cyan-fg}\n`;
  }
  
  return output;
}

// Format alerts
function formatAlerts(alerts) {
  let output = '';
  
  const recentAlerts = alerts.slice(-5).reverse();
  
  for (const alert of recentAlerts) {
    const icon = alert.type === 'latency_spike' ? '🔴' : '🟡';
    const action = alert.type === 'latency_spike' ? 'increased' : 'decreased';
    
    output += `{red-fg}${icon} ${alert.endpoint}{/red-fg}\n`;
    output += `  Latency ${action} by {bold}${Math.abs(alert.deviation)}%{/bold}\n`;
    output += `  ${alert.baseline}ms → ${alert.current}ms\n`;
    output += `  {gray-fg}${new Date(alert.timestamp).toLocaleString()}{/gray-fg}\n\n`;
  }
  
  return output || '{yellow-fg}No alerts{/yellow-fg}';
}

