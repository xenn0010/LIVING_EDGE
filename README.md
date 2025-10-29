# 🌐 Living Edge

**Autonomous Netlify edge function monitoring CLI with multi-region testing**

Living Edge is a powerful CLI tool that autonomously monitors your Netlify edge functions, tests them from multiple global regions, learns performance baselines using AI-powered SmartMemory, and alerts you to anomalies in real-time.

## ✨ Features

- 🔐 **WorkOS SSO Authentication** - Secure authentication for team access
- 🌍 **Multi-Region Testing** - Test from 6+ global locations simultaneously
- 🧠 **Smart Baseline Learning** - AI-powered baseline detection with Raindrop SmartMemory
- 📊 **Real-Time Dashboard** - Beautiful terminal UI with live latency metrics
- 🚨 **Intelligent Alerts** - Automatic anomaly detection with configurable thresholds
- 💾 **Historical Analytics** - Query trends with SmartSQL
- 🤖 **Autonomous Operation** - Runs in background, monitoring 24/7

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file:

```bash
cp .env.example .env
```

Configure your credentials:

```env
# WorkOS Configuration
WORKOS_API_KEY=sk_test_your_key_here
WORKOS_CLIENT_ID=client_your_client_id_here

# Netlify Configuration
NETLIFY_TOKEN=your_netlify_token_here

# Optional: Monitoring Configuration
MONITOR_INTERVAL=300000  # 5 minutes in ms
ALERT_THRESHOLD=0.20     # 20% deviation threshold
```

### Usage

1. **Authenticate with WorkOS:**

```bash
node src/cli.js login
```

2. **Start monitoring (foreground with dashboard):**

```bash
node src/cli.js monitor --site mysite.netlify.app
```

3. **Start monitoring in background:**

```bash
node src/cli.js monitor --site mysite.netlify.app --daemon
```

4. **Check monitor status:**

```bash
node src/cli.js status
```

5. **Query metrics:**

```bash
node src/cli.js query "SELECT * FROM metrics"
```

6. **Stop monitoring:**

```bash
node src/cli.js stop
```

## 📊 Dashboard

The live dashboard displays:

- **ASCII Art Banner** - Stylized "LIVING EDGE" header
- **Site Information** - Name, URL, and deployment status
- **Region Latency Table** - Real-time latency from 6 global regions with trend indicators (↑→↓)
- **Statistics Panel** - Average, min, max, P95 latencies with sparkline trends
- **Alerts Feed** - Recent performance anomalies
- **Baseline Comparison** - Deviation from learned baselines

### ASCII Art Features

- **Image to ASCII** - Convert any image to terminal-friendly ASCII art
- **Sparkline Charts** - Visualize trends with Unicode blocks (▁▂▃▄▅▆▇█)
- **Trend Indicators** - Show performance changes (↑ up, → stable, ↓ down)
- **Progress Bars** - Display completion percentages
- **Custom Banners** - Beautiful headers and logos

### Regions Tested

- 🇺🇸 US East (N. Virginia)
- 🇺🇸 US West (Oregon)
- 🇮🇪 EU West (Ireland)
- 🇩🇪 EU Central (Frankfurt)
- 🇸🇬 Asia Pacific (Singapore)
- 🇯🇵 Asia Pacific (Tokyo)

## 🧠 How It Works

### Baseline Learning

Living Edge uses Raindrop SmartMemory to learn normal performance patterns:

1. First run establishes baseline metrics
2. Subsequent runs compare against baseline
3. Deviations > 20% trigger alerts
4. Baselines auto-update over time

### Multi-Region Testing

Each monitoring cycle:

1. Discovers edge functions from Netlify deployment
2. Tests each endpoint from all 6 regions in parallel
3. Measures latency, TTFB, status codes
4. Stores results in SmartBuckets
5. Updates dashboard in real-time

### Anomaly Detection

Alerts are triggered when:

- Latency increases/decreases by > 20% from baseline
- Status codes indicate failures
- Region-specific outages detected

## 🎯 Hackathon Integration

### Netlify
- Discovers edge functions automatically
- Tests deployment health across regions
- Validates edge function performance

### WorkOS
- SSO authentication for CLI access
- Admin Portal integration for organization management
- Secure session management

### Raindrop MCP
- **SmartMemory** - Learns and stores performance baselines
- **SmartBuckets** - Time-series metric storage
- **SmartSQL** - Query historical trends and analytics

## 🛠️ Development

### Project Structure

```
living-edge/
├── src/
│   ├── cli.js              # Main CLI entry point
│   ├── auth/
│   │   └── workos.js       # WorkOS authentication
│   ├── netlify/
│   │   └── client.js       # Netlify API integration
│   ├── testing/
│   │   └── regions.js      # Multi-region testing engine
│   ├── raindrop/
│   │   └── client.js       # Raindrop MCP client
│   ├── monitor/
│   │   └── agent.js        # Autonomous monitoring agent
│   └── ui/
│       └── dashboard.js    # Terminal dashboard UI
└── bin/
    └── living-edge         # Executable symlink
```

### Adding New Regions

Edit `src/testing/regions.js`:

```javascript
export const REGIONS = [
  // Add new region
  { id: 'sa-east-1', name: 'South America (São Paulo)', country: 'BR', timezone: 'America/Sao_Paulo' },
];
```

### Custom Alert Thresholds

Set in `.env`:

```env
ALERT_THRESHOLD=0.30  # 30% deviation
```

## 📈 Demo Scenarios

### Scenario 1: Baseline Learning

```bash
node src/cli.js monitor --site mysite.netlify.app
# First run: "📊 Learning baseline for hello... avg 120ms"
```

### Scenario 2: Performance Spike

```bash
# Monitor detects spike
# Dashboard shows: "🚨 ALERT: hello latency increased by 45%"
# "Baseline: 120ms → Current: 174ms"
```

### Scenario 3: Query Analytics

```bash
node src/cli.js query "SELECT * FROM metrics ORDER BY timestamp DESC LIMIT 10"
# Returns: Last 10 monitoring cycles with full metrics
```

## 🎨 Color Coding

- 🟢 **Green** - Latency < 100ms (Excellent)
- 🟡 **Yellow** - Latency 100-300ms (Good)
- 🔴 **Red** - Latency > 300ms (Slow) or anomalous

## 🔒 Security

- WorkOS handles all authentication securely
- Tokens stored in `~/.living-edge/session.json`
- No credentials in repository
- Local callback server for OAuth

## 📝 License

MIT

## 🙏 Acknowledgments

Built with:
- [Netlify](https://netlify.com) - Edge functions and deployment platform
- [WorkOS](https://workos.com) - Enterprise-grade SSO
- [Raindrop](https://raindrop.ai) - MCP-powered intelligent storage

---

**Perfect for hackathons** 🏆 | **Production-ready monitoring** 🚀 | **Autonomous & intelligent** 🤖

