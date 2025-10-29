# 🎬 Living Edge - Demo Guide

This guide will help you demo the Living Edge CLI for the hackathon judges, showcasing all three sponsor integrations.

## 🎯 Demo Flow (5 minutes)

### Setup (30 seconds)

1. **Show the project structure:**
```bash
ls -la
cat README.md | head -20
```

2. **Show configuration:**
```bash
cat .env.example
```

### Act 1: WorkOS Authentication (60 seconds)

**Narration:** "First, let's authenticate with WorkOS SSO to secure our CLI access."

```bash
node src/cli.js login
```

**What happens:**
- ✅ Opens browser with WorkOS AuthKit
- ✅ Beautiful OAuth flow
- ✅ Returns to terminal: "Successfully authenticated as user@example.com"
- ✅ Session stored in `~/.living-edge/session.json`

**Talking points:**
- Enterprise-grade SSO for CLI tools
- Perfect for team collaboration
- WorkOS Admin Portal integration ready

### Act 2: Discover & Monitor (90 seconds)

**Narration:** "Now let's monitor a Netlify site's edge functions from 6 global regions."

```bash
node src/cli.js monitor --site your-demo-site.netlify.app --interval 10
```

**What happens:**
- 🔍 Discovers site via Netlify API
- 🔍 Finds edge functions automatically
- 🌍 Tests from 6 regions simultaneously
- 📊 Beautiful live dashboard appears
- 🧠 Learns baseline on first run

**Dashboard sections to highlight:**
1. **Top bar** - Site info and status
2. **Main table** - Real-time latency from all regions
3. **Stats panel** - Avg, Min, Max, P95 metrics
4. **Baseline** - "Learning baseline... avg 120ms"

**Talking points:**
- Multi-region testing in parallel
- Real-time performance visibility
- Color-coded latency (green/yellow/red)

### Act 3: Raindrop SmartMemory (60 seconds)

**Narration:** "This is where it gets intelligent. Raindrop's SmartMemory learns what's normal."

**During second monitoring cycle:**
- ✅ Shows baseline comparison
- ✅ "Baseline: 120ms | Deviation: +2%"
- ✅ No alerts (normal performance)

**Simulate an anomaly** (optional):
- Add artificial delay to endpoint
- Watch dashboard turn RED
- Alert appears: "🚨 ALERT: latency increased by 45%"

**Talking points:**
- Autonomous learning of baselines
- No manual threshold configuration needed
- SmartBuckets store all metrics for historical analysis

### Act 4: SmartSQL Queries (60 seconds)

**Narration:** "Let's query the historical data using SmartSQL."

**Press Q to exit dashboard, then:**
```bash
node src/cli.js query "SELECT * FROM metrics ORDER BY timestamp DESC LIMIT 5"
```

**What happens:**
- 📊 Returns last 5 monitoring cycles
- Shows full metrics with timestamps
- Demonstrates time-series storage

**Alternative queries to showcase:**
```bash
# Show slowest endpoints
node src/cli.js query "SELECT endpoint, AVG(latency) FROM metrics GROUP BY endpoint"

# Recent alerts
node src/cli.js query "SELECT * FROM alerts"
```

**Talking points:**
- SQL interface for metrics exploration
- Historical trend analysis
- Perfect for debugging incidents

### Act 5: Background Monitoring (30 seconds)

**Narration:** "Finally, let's run it autonomously in the background."

```bash
# Start daemon
node src/cli.js monitor --site your-site.netlify.app --daemon

# Check status
node src/cli.js status

# Stop it
node src/cli.js stop
```

**Talking points:**
- True autonomous operation
- Runs 24/7, monitors continuously
- Perfect for production monitoring

## 🎨 Demo Variations

### Speed Demo (2 minutes)

Focus on the wow factor:
1. Login (15s)
2. Start monitor with short interval (60s)
3. Show dashboard live updates (45s)

### Deep Dive (10 minutes)

Add these sections:
1. Show code architecture (`src/` folder)
2. Explain region simulation strategy
3. Demonstrate WorkOS Admin Portal integration
4. Walk through Raindrop MCP integration
5. Live code the addition of a new region

## 🎯 Key Messages for Judges

### Netlify Integration
- ✅ Discovers edge functions automatically
- ✅ Tests deployment health
- ✅ Validates performance across regions
- ✅ Real utility for Netlify developers

### WorkOS Integration
- ✅ Production-ready SSO
- ✅ Beautiful OAuth flow
- ✅ Enterprise team collaboration ready
- ✅ Admin Portal for organization management

### Raindrop Integration
- ✅ **SmartMemory** - Learns baselines autonomously
- ✅ **SmartBuckets** - Time-series metric storage
- ✅ **SmartSQL** - Query historical trends
- ✅ True "living" intelligence

## 🚀 Setup Before Demo

### 1. Get API Keys

**WorkOS:**
- Visit https://dashboard.workos.com/
- Create test environment
- Get API key and Client ID

**Netlify:**
- Visit https://app.netlify.com/user/applications/personal
- Create personal access token

**Raindrop (Optional):**
- If available, configure MCP server
- If not, demo will use mock storage (still works!)

### 2. Deploy Test Site

**Quick Netlify Deploy:**
```bash
# Create simple edge function
mkdir -p netlify/edge-functions
cat > netlify/edge-functions/hello.js << EOF
export default async (request, context) => {
  return new Response("Hello from the edge!", {
    headers: { "content-type": "text/plain" },
  });
};
EOF

# Deploy
netlify deploy --prod
```

### 3. Configure Environment

```bash
# Copy example
cp .env.example .env

# Edit with your keys
nano .env
```

### 4. Test Run

```bash
# Install
npm install

# Test CLI
node src/cli.js --help

# Test login
node src/cli.js login

# Test monitoring (use your site)
node src/cli.js monitor --site your-site.netlify.app --interval 10
```

## 🎤 Talking Points Summary

1. **Problem:** Edge functions are black boxes after deployment
2. **Solution:** Living Edge monitors autonomously from multiple regions
3. **Innovation:** AI-powered baseline learning with Raindrop SmartMemory
4. **Integration:** Seamlessly uses all three sponsor technologies
5. **Impact:** Production-ready monitoring tool teams would actually use

## 🏆 Hackathon Scoring

### Technical Complexity ⭐⭐⭐⭐⭐
- Multi-region testing engine
- MCP integration with Raindrop
- Real-time terminal dashboard
- Background process management

### Sponsor Integration ⭐⭐⭐⭐⭐
- **Netlify:** Core functionality
- **WorkOS:** Authentication layer
- **Raindrop:** Intelligence layer
- All three used meaningfully

### Utility ⭐⭐⭐⭐⭐
- Solves real problem
- Production-ready
- Teams would actually use this
- Clear value proposition

### Polish ⭐⭐⭐⭐⭐
- Beautiful terminal UI
- Comprehensive docs
- Error handling
- Professional UX

## 📝 Backup Answers

**Q: Why not use existing monitoring tools?**
A: They don't learn baselines automatically and don't test from multiple regions in real-time.

**Q: How does multi-region testing work?**
A: We simulate requests from different regions using headers and parallel HTTP calls. For production, you'd deploy actual test clients.

**Q: What if Raindrop MCP isn't available?**
A: We built in mock storage that demonstrates the same functionality. The architecture supports hot-swapping.

**Q: Can this monitor non-Netlify endpoints?**
A: Yes! The architecture is extensible. Just point it at any URL.

**Q: How would teams use this?**
A: CI/CD integration, post-deploy validation, continuous monitoring, incident detection.

---

**Good luck with your demo! 🚀**

