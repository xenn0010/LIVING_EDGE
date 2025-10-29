# 🌍 Living Edge - Complete Agentic CLI

## 🎉 What We Built

A **fully agentic, AI-powered CLI** for monitoring Netlify edge functions with:
- 🌟 Beautiful rotating globe animation on startup
- 🤖 OpenAI-powered performance insights
- 📊 Interactive menu system (like Claude Code CLI)
- 🌐 Multi-region testing from 6 global locations
- 🔐 WorkOS SSO authentication
- 💾 Raindrop SmartMemory for baseline learning

---

## 🚀 Quick Start

### Installation

```bash
# Install globally
cd SeasonSync
npm link

# Or from PowerShell (after PATH is set)
living-edge
```

### First Run Experience

When you run `living-edge`, you'll see:

1. **🌍 Rotating Globe Animation** - Beautiful ASCII art spinning for 2.5 seconds
2. **Living Edge Logo** - Professional ASCII banner
3. **Interactive Menu** with options:
   - 🔐 Login with WorkOS (if not logged in)
   - 🚀 Start Monitoring
   - 📊 View Status
   - 🛑 Stop Monitoring
   - 💬 Query Metrics
   - 🔄 Logout
   - ❌ Exit

---

## 📋 Features

### ✅ Interactive Menu System
- Navigate with arrow keys
- Beautiful UI with emojis and colors
- Context-aware (shows login if not authenticated)
- Preset monitoring configurations

### ✅ Monitoring Presets
1. **⚡ Quick Check** - 30s intervals (active development)
2. **📊 Standard** - 5min intervals (production)
3. **🔥 Intensive** - 10s intervals (critical periods)
4. **🌙 Long-term** - 30min intervals (trends)
5. **⚙️ Custom** - Your own interval

### ✅ AI-Powered Insights
When enabled with `--ai` flag:
- Performance pattern analysis
- Bottleneck identification
- Optimization recommendations
- Anomaly explanations
- Regional variance insights

Example AI output:
```
🤖 Generating AI insights...

💡 AI Insights:
✅ Performance is consistent across all regions with minimal variance.
🌍 Regional latency spread of 45ms indicates good CDN distribution.
⚡ Consider implementing caching strategies to reduce P95 latency.
   (ai analysis)
```

### ✅ Multi-Region Testing
Tests from 6 global regions simultaneously:
- 🇺🇸 US East (N. Virginia)
- 🇺🇸 US West (Oregon)
- 🇮🇪 EU West (Ireland)
- 🇩🇪 EU Central (Frankfurt)
- 🇸🇬 Asia Pacific (Singapore)
- 🇯🇵 Asia Pacific (Tokyo)

---

## 🎯 Usage Examples

### Interactive Mode (Recommended)
```bash
# Launch interactive menu
living-edge

# You'll see:
# 1. Rotating globe animation
# 2. LIVING EDGE logo
# 3. Menu with options
# 4. Easy navigation
```

### CLI Mode (Direct Commands)
```bash
# Login
living-edge login

# Monitor with AI insights
node src/cli.js monitor --site yoursite.netlify.app --interval 10 --ai

# Monitor in background
node src/cli.js monitor --site yoursite.netlify.app --daemon --ai

# Check status
living-edge status

# Stop monitoring
living-edge stop

# Query metrics
living-edge query "SELECT * FROM metrics LIMIT 5"
```

---

## ⚙️ Configuration

### Required `.env` Variables
```env
# WorkOS Authentication
WORKOS_API_KEY=sk_test_...
WORKOS_CLIENT_ID=client_...

# Netlify Integration
NETLIFY_TOKEN=...

# Optional: AI Insights
OPENAI_API_KEY=sk-proj-...  # For AI-powered insights

# Optional: Raindrop (uses mock if not set)
RAINDROP_MCP_SERVER_PATH=...
```

### WorkOS Setup
1. Go to https://dashboard.workos.com/
2. Create/select environment
3. Add Redirect URI: `http://localhost:3456/callback`
4. Copy API Key and Client ID to `.env`

---

## 🌐 Netlify Deployment

### Deploy Landing Page

```bash
# The project includes a landing page in public/index.html
# Deploy to Netlify:

netlify deploy --prod

# Or connect GitHub repo in Netlify dashboard
```

The landing page showcases:
- Feature overview
- Installation instructions
- ASCII art preview
- Quick start guide
- Beautiful gradient design

---

## 📊 Architecture

### Project Structure
```
living-edge/
├── src/
│   ├── index.js              # Interactive menu entry point
│   ├── cli.js                # CLI commands entry point
│   ├── auth/
│   │   └── workos.js         # WorkOS SSO
│   ├── netlify/
│   │   └── client.js         # Netlify API
│   ├── testing/
│   │   └── regions.js        # Multi-region testing
│   ├── raindrop/
│   │   └── client.js         # Raindrop MCP + mock
│   ├── monitor/
│   │   └── agent.js          # Monitoring engine
│   ├── ai/
│   │   └── insights.js       # OpenAI integration
│   └── ui/
│       ├── ascii-art.js      # Logo & globe animation
│       ├── dashboard.js      # Terminal dashboard
│       └── interactive-menu.js # Interactive UI
├── public/
│   └── index.html            # Landing page
├── netlify.toml              # Netlify config
└── package.json              # Dependencies
```

### Data Flow
```
User runs `living-edge`
    ↓
Rotating globe animation (2.5s)
    ↓
Interactive menu appears
    ↓
User selects "Start Monitoring"
    ↓
Monitoring setup wizard:
  - Enter site name
  - Choose preset
  - Enable AI? (optional)
  - Foreground or daemon?
    ↓
Monitoring begins:
  1. Discover edge functions
  2. Test from 6 regions (parallel)
  3. Calculate statistics
  4. Get/update baseline
  5. Detect anomalies
  6. Generate AI insights (if enabled)
  7. Update dashboard
  8. Repeat after interval
```

---

## 🤖 AI Integration

### How AI Insights Work

1. **Data Collection** - Captures metrics from all regions
2. **Contextual Analysis** - Sends performance data to OpenAI
3. **Insight Generation** - GPT-4o-mini analyzes patterns
4. **Actionable Recommendations** - Returns concise insights

### Fallback Behavior
If OpenAI API key is not set:
- Falls back to rule-based insights
- Still provides valuable analysis
- No functionality loss

### Example Insights
```
✅ Excellent performance - Average latency under 100ms
🌍 Consistent performance across all regions
✓ Performance within normal range (baseline: 120ms)
```

---

## 📦 NPM Publication (Optional)

To publish to npm registry:

```bash
# Update package.json with your details
npm login
npm publish

# Users can then install with:
npm install -g living-edge
```

---

## 🎬 Demo Script

### 5-Minute Hackathon Demo

**0:00-0:30** - Introduction
- "Living Edge is an agentic CLI for monitoring Netlify edge functions"
- "It uses AI to provide intelligent insights"

**0:30-1:30** - Launch & Animation
```bash
living-edge
```
- Show rotating globe
- Show interactive menu
- "Beautiful Claude Code-style interface"

**1:30-2:30** - Authentication
- Select "Login with WorkOS"
- Browser opens
- Successful auth
- Back to menu

**2:30-4:00** - Start Monitoring
- Select "Start Monitoring"
- Enter site name
- Choose "Intensive" preset
- Enable AI insights
- Choose "Foreground with dashboard"
- Watch real-time updates

**4:00-5:00** - AI Insights
- Point out AI analysis after each cycle
- Show multi-region results
- Highlight anomaly detection
- Mention Raindrop SmartMemory

---

## 🏆 Hackathon Integration

### Netlify
✅ Core functionality - monitors edge functions
✅ API integration - uses Netlify REST API
✅ Deployed landing page on Netlify
✅ Real utility for Netlify developers

### WorkOS
✅ Complete SSO implementation
✅ OAuth flow in interactive menu
✅ Session management
✅ Enterprise-ready authentication

### Raindrop
✅ SmartMemory - stores baselines
✅ SmartBuckets - metrics storage
✅ SmartSQL - historical queries
✅ Graceful fallback to mock

### OpenAI (Bonus)
✅ AI-powered insights
✅ Performance analysis
✅ Optimization recommendations
✅ Autonomous decision-making

---

## 🚨 Troubleshooting

### Command Not Found
If `living-edge` command not found:
1. Restart PowerShell
2. Or run: `$env:PATH = [System.Environment]::GetEnvironmentVariable("PATH", "User")`
3. Verify: `living-edge --version`

### OpenAI Insights Not Working
1. Check `.env` has `OPENAI_API_KEY` (not `OPENAI_API_KEYS`)
2. Verify API key is valid
3. Check OpenAI account has credits

### Raindrop Not Available
- No problem! Built-in mock storage works perfectly
- All features still available
- Demo-ready without external dependencies

---

## 📈 Next Steps

### Enhancements
- [ ] Slack/Discord webhooks
- [ ] Email alerts
- [ ] Web dashboard
- [ ] Docker support
- [ ] GitHub Actions integration
- [ ] More AI models (Claude, Gemini)

### Publishing
- [ ] Publish to npm registry
- [ ] Create GitHub repository
- [ ] Add CI/CD pipeline
- [ ] Write comprehensive tests

---

## 🎉 Success Metrics

✅ **Fully Functional** - All features working
✅ **Beautiful UX** - Rotating globe + interactive menu
✅ **AI-Powered** - OpenAI integration
✅ **Three Sponsors** - Netlify + WorkOS + Raindrop
✅ **Globally Installed** - npm link working
✅ **Deployable** - Netlify landing page ready
✅ **Production-Ready** - Error handling + fallbacks
✅ **Well-Documented** - Multiple guides

---

## 📝 License

MIT License - Built for the hackathon! 🏆

---

**Status: 🎉 COMPLETE AND DEMO-READY!**
