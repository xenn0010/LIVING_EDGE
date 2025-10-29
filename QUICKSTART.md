# ⚡ Living Edge - Quickstart Guide

Get up and running in 5 minutes!

## 🚀 Installation

```bash
# Install dependencies
npm install
```

## 🔧 Configuration

### Option 1: Interactive Setup (Recommended)

```bash
npm run setup
```

The wizard will guide you through configuring:
- WorkOS credentials
- Netlify token  
- Raindrop MCP (optional)
- Monitoring settings

### Option 2: Manual Setup

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` with your credentials:
```env
WORKOS_API_KEY=sk_test_your_key_here
WORKOS_CLIENT_ID=client_your_client_id_here
NETLIFY_TOKEN=your_netlify_token_here
```

## 🎯 Usage

### 1. Authenticate

```bash
npm run login
```

This will:
- Open your browser for WorkOS SSO
- Store your session locally
- Display: "✅ Successfully authenticated as user@example.com"

### 2. Monitor a Site

**Foreground (with dashboard):**
```bash
node src/cli.js monitor --site mysite.netlify.app --interval 10
```

**Background (daemon):**
```bash
node src/cli.js monitor --site mysite.netlify.app --daemon
```

### 3. Check Status

```bash
npm run status
```

### 4. Query Metrics

```bash
node src/cli.js query "SELECT * FROM metrics LIMIT 5"
```

### 5. Stop Monitoring

```bash
npm run stop
```

## 📊 What You'll See

### Dashboard View

```
┌────────────────────────────────────────────────────────┐
│ Site: mysite | URL: https://... | Status: ACTIVE      │
├──────────────────────────────────────┬─────────────────┤
│  Region Testing (Live)               │  Statistics     │
│  ─────────────────────               │                 │
│  🇺🇸 US East        ✓  120ms         │  Avg: 125ms     │
│  🇺🇸 US West        ✓  135ms         │  Min: 115ms     │
│  🇮🇪 EU West        ✓  145ms         │  Max: 165ms     │
│  🇩🇪 EU Central     ✓  150ms         │  P95: 160ms     │
│  🇸🇬 AP Singapore   ✓  165ms         │                 │
│  🇯🇵 AP Tokyo       ✓  158ms         │  Baseline: 120ms│
│                                      │  Deviation: +4% │
├──────────────────────────────────────┴─────────────────┤
│  Recent Alerts                                         │
│  No alerts yet ✅                                      │
└────────────────────────────────────────────────────────┘
 Press Q to quit | Press R to refresh | Next: 10s
```

## 🔑 Getting API Keys

### WorkOS
1. Visit https://dashboard.workos.com/
2. Sign up for free
3. Create a new project
4. Get your API key (starts with `sk_test_`)
5. Get your Client ID (starts with `client_`)

### Netlify
1. Visit https://app.netlify.com/user/applications/personal
2. Click "New access token"
3. Give it a name like "Living Edge Monitor"
4. Copy the token

### Raindrop (Optional)
- If you have Raindrop MCP configured, add the server path
- If not, leave blank - the tool will use mock storage
- **Everything works without Raindrop for demos!**

## 🎬 Demo Scenario

Perfect for showing off to judges or teammates:

```bash
# 1. Install & setup (1 min)
npm install
npm run setup

# 2. Login (30 sec)
npm run login

# 3. Start monitoring (instantly)
node src/cli.js monitor --site your-demo-site.netlify.app --interval 10

# Watch the magic happen! ✨
# - Live multi-region testing
# - Baseline learning
# - Beautiful real-time dashboard
```

## 🐛 Troubleshooting

### "No API key provided" Error
- Make sure you ran `npm run setup` or created `.env`
- Check that `.env` has valid values (not the example placeholders)

### "Site not found" Error
- Use your actual Netlify site name (e.g., `mysite.netlify.app`)
- Or use the site ID from Netlify dashboard
- Make sure you have access to the site with your Netlify token

### "Cannot connect to Raindrop MCP"
- This is fine! The tool will use mock storage
- Everything works the same for demos
- You'll see: "⚠️  RAINDROP_MCP_SERVER_PATH not set, using mock storage"

### Dashboard Not Showing
- Make sure your terminal supports colors
- Try a different terminal (Windows Terminal, iTerm2, etc.)
- Check that terminal window is large enough

### Authentication Failed
- Check WorkOS credentials in `.env`
- Make sure you're using test mode keys (`sk_test_`)
- Verify the redirect URI in WorkOS dashboard: `http://localhost:3456/callback`

## 📚 Next Steps

- **Read the demo guide**: `DEMO.md` - Perfect presentation flow
- **Understand the architecture**: `ARCHITECTURE.md` - Deep dive into how it works
- **Explore the code**: All source in `src/` folder

## 💡 Pro Tips

1. **Fast Demo Cycles**: Use `--interval 5` for quick testing (checks every 5 seconds)
2. **Background Monitoring**: Use `--daemon` to run overnight and collect real data
3. **Query Tricks**: SmartSQL lets you analyze trends: `"SELECT * FROM alerts"`
4. **Region Selection**: Edit `src/testing/regions.js` to add/remove regions

## 🎯 Common Commands

```bash
# Check version
node src/cli.js --version

# Get help
node src/cli.js --help
node src/cli.js monitor --help

# Quick monitor
node src/cli.js monitor --site mysite.netlify.app --interval 10

# Background mode
node src/cli.js monitor --site mysite.netlify.app --daemon
node src/cli.js status
node src/cli.js stop

# Query data
node src/cli.js query "SELECT * FROM metrics"
```

## 🏆 You're Ready!

Living Edge is now configured and ready to autonomously monitor your Netlify edge functions.

**Show it off to:**
- Hackathon judges
- Your team
- Open source community
- Production deployments

---

**Built with ❤️ using Netlify, WorkOS, and Raindrop**

