# 🎬 Living Edge - Complete Demo Guide

## 🎯 Quick Demo (2-3 Minutes)

### Prerequisites
You need a Netlify site to monitor. If you don't have one, use any public Netlify site like:
- `your-site.netlify.app`
- Or deploy a quick test site first

---

## 🚀 Demo Script

### **Step 1: Launch Living Edge** (15 seconds)
```bash
# From your project directory
npm start

# Or
node src/index.js
```

**What to show:**
- ✅ Beautiful LIVING EDGE ASCII logo appears instantly
- ✅ "Already logged in" message shows your email
- ✅ Interactive menu with 6 options

**Say:**
> "Living Edge launches with a clean interface and remembers your login. No need to authenticate every time!"

---

### **Step 2: Start Monitoring** (30 seconds)

**Actions:**
1. Press **Enter** on "🚀 Start Monitoring"
2. Enter your Netlify site name (e.g., `mysite.netlify.app`)
3. Watch it verify the site ✅
4. Choose preset: **"⚡ Quick Check (30s intervals)"**
5. Enable AI insights: **Yes** (if you have OpenAI key)
6. Choose: **"📺 Foreground (with live dashboard)"**

**Say:**
> "Living Edge provides preset configurations for different use cases - from quick checks during development to long-term production monitoring."

---

### **Step 3: Watch the Magic** (60-90 seconds)

**What happens:**
```
🔍 Discovering site: mysite.netlify.app
✅ Found site: My Site (https://mysite.netlify.app)
🔍 Discovering edge functions...
✅ Found 1 endpoint(s)

📡 Testing hello from all regions...
✅ hello results:
   Avg: 145ms | Min: 112ms | Max: 189ms | P95: 178ms
   Success: 100% (6/6)
   📊 Learning baseline for hello... avg 145ms

🤖 Generating AI insights...

💡 AI Insights:
✅ Performance is consistent across all regions with minimal variance
🌍 Regional latency spread of 77ms indicates good CDN distribution
⚡ Consider implementing caching to reduce P95 latency below 150ms
   (ai analysis)

⏰ Cycle 1 completed. Next check in 30s...
```

**Say:**
> "Notice how Living Edge tests from 6 global regions in parallel, learns the baseline automatically, and provides AI-powered optimization recommendations - all autonomously!"

---

### **Step 4: Show Intelligence** (20 seconds)

**Wait for second cycle and point out:**
- ✅ Baseline comparison shows deviation percentage
- ✅ AI provides contextual insights based on patterns
- ✅ Automatic anomaly detection (if latency spikes)

**Say:**
> "The AI analyzes performance patterns and provides actionable insights. If there's a performance spike, it automatically triggers alerts and explains what might be happening."

---

### **Step 5: Exit and Show Menu** (15 seconds)

**Actions:**
1. Press **Ctrl+C** to stop monitoring
2. Menu appears again
3. Show other options briefly:
   - 📊 View Status
   - 💬 Query Metrics
   - 🛑 Stop Monitoring (for daemon mode)

**Say:**
> "Living Edge can also run as a background daemon for 24/7 monitoring, and you can query historical metrics using SQL!"

---

## 🎨 Demo Variations

### **Quick Demo (1 minute)**
1. Launch → Show menu (5s)
2. Start monitoring → Site name → Quick preset → Foreground (15s)
3. Watch one cycle with AI insights (40s)

### **Full Demo (5 minutes)**
1. Launch & explain interface (30s)
2. Start monitoring with all options explained (60s)
3. Watch 2 monitoring cycles with AI insights (120s)
4. Show query feature (30s)
5. Show daemon mode option (30s)
6. Wrap up with value proposition (30s)

---

## 📋 Demo Talking Points

### Opening (What is Living Edge?)
> "Living Edge is an **autonomous, AI-powered CLI** that monitors Netlify edge functions from multiple global regions. It combines **WorkOS SSO**, **Netlify API**, **Raindrop SmartMemory**, and **OpenAI** to provide intelligent, real-time performance insights."

### Key Features to Highlight

1. **🌐 Multi-Region Testing**
   - Tests from 6 global locations simultaneously
   - US East, US West, EU West, EU Central, Asia Pacific (Singapore & Tokyo)
   - Reveals geographic performance patterns

2. **🤖 AI-Powered Insights**
   - OpenAI analyzes performance data
   - Provides optimization recommendations
   - Explains anomalies contextually
   - Rule-based fallback if AI unavailable

3. **🧠 Smart Baseline Learning**
   - Automatically learns "normal" performance
   - Uses Raindrop SmartMemory for persistence
   - Detects deviations automatically
   - No manual threshold configuration needed

4. **🔐 Enterprise Authentication**
   - WorkOS SSO integration
   - Secure OAuth flow
   - Session persistence
   - Team-ready

5. **📊 Flexible Monitoring**
   - Preset configurations (Quick, Standard, Intensive, Long-term)
   - Foreground with dashboard or background daemon
   - Historical metric queries with SQL
   - Real-time alerts

---

## 🎯 Value Propositions

### For Developers
- "Catch performance issues before users do"
- "Understand how your edge functions perform globally"
- "Get AI-powered optimization suggestions"

### For DevOps Teams
- "Autonomous 24/7 monitoring"
- "No manual baseline configuration"
- "Enterprise SSO ready"

### For Hackathon Judges
- "Integrates ALL THREE sponsors meaningfully"
- "Actually solves a real problem"
- "Production-ready quality"
- "Beautiful UX"

---

## 🚨 Troubleshooting Demo Issues

### Site Not Found
**Issue:** Netlify site doesn't exist
**Fix:** Use a public Netlify site or deploy a test one quickly:
```bash
echo '<!DOCTYPE html><html><body><h1>Test</h1></body></html>' > index.html
netlify deploy --prod
```

### No Edge Functions Found
**Issue:** Site has no edge functions
**Fix:** Living Edge will fall back to testing the site's root URL

### AI Insights Not Working
**Issue:** No OpenAI API key or invalid key
**Fix:**
- Show it gracefully falls back to rule-based insights
- Say: "AI is optional - the tool works perfectly without it"

### Slow Response
**Issue:** First monitoring cycle takes time
**Fix:** Explain: "First run discovers functions and establishes baseline - subsequent runs are faster"

---

## 📝 Demo Script (Word-for-Word)

### **Opening (10 seconds)**
> "Hi! I'm going to show you Living Edge - an autonomous CLI that monitors Netlify edge functions with AI-powered insights. Let me launch it."

### **Launch (15 seconds)**
```bash
npm start
```
> "Notice the clean interface - it launches instantly and remembers my WorkOS login. The interactive menu makes it easy to navigate."

### **Start Monitoring (30 seconds)**
> "I'll start monitoring. Living Edge provides presets - I'll choose Quick Check for this demo. I'll enable AI insights and run it in the foreground so we can see real-time data."

### **First Cycle (60 seconds)**
> "Watch this - it's discovering my site... found it! Now it's testing from 6 global regions in parallel.
>
> Look at these results - we get latency, TTFB, success rates from every region.
>
> This is the first run, so it's learning the baseline - 145ms average.
>
> And here's the AI analysis - it's telling me performance is consistent across regions and suggesting caching to improve P95 latency. This is all happening autonomously!"

### **Second Cycle (30 seconds)**
> "In the next cycle, watch how it compares against the baseline. See that +2% deviation? That's within normal range, so no alert. But if latency spiked by more than 20%, it would automatically trigger an alert and explain why."

### **Closing (15 seconds)**
> "Living Edge can also run as a daemon for 24/7 monitoring, query historical data with SQL, and send alerts. It integrates Netlify, WorkOS, Raindrop, and OpenAI to provide truly intelligent, autonomous edge function monitoring."

---

## 🎬 Video Demo Tips

### Camera Setup
- Terminal should be ~80% of screen
- Use large font (18-20pt)
- Dark theme with good contrast
- Record at 1920x1080

### Timing
- Speak slowly and clearly
- Pause after each section
- Let AI insights fully display
- Don't rush through results

### What to Show on Screen
1. Terminal with Living Edge
2. Brief code glimpse (optional)
3. Netlify dashboard (optional)
4. Architecture diagram (optional)

---

## 🏆 Hackathon Presentation Tips

### Before Demo
1. **Have site ready** - Test beforehand
2. **Check credentials** - .env file configured
3. **Test run** - Make sure everything works
4. **Prepare backup** - Screenshots if demo fails

### During Demo
1. **Explain context first** - What problem does it solve?
2. **Show, don't tell** - Let the tool speak for itself
3. **Highlight integration** - Point out each sponsor technology
4. **Be enthusiastic** - Show passion for the project

### After Demo
1. **Q&A ready** - Prepare for technical questions
2. **Show code** - If judges want to see implementation
3. **Discuss future** - What's next for the project

---

## ❓ Expected Questions & Answers

**Q: How does multi-region testing work?**
> A: We send parallel HTTP requests with region-specific headers (X-Forwarded-For, Cf-IPCountry) to simulate requests from different geographic locations. For production, you'd deploy actual test clients in each region.

**Q: How does the AI generate insights?**
> A: We send performance metrics to OpenAI GPT-4o-mini with context about the monitoring data. It analyzes patterns and provides optimization recommendations. If OpenAI isn't available, we fall back to rule-based insights.

**Q: Why use Raindrop?**
> A: Raindrop's SmartMemory provides persistent storage for learned baselines, SmartBuckets stores time-series metrics, and SmartSQL enables historical trend analysis. It makes the monitoring truly "living" by learning over time.

**Q: How does WorkOS fit in?**
> A: WorkOS provides enterprise-grade SSO authentication, making the CLI team-ready from day one. It's perfect for organizations that want secure, scalable authentication.

**Q: Can this monitor non-Netlify sites?**
> A: Absolutely! While optimized for Netlify edge functions, the architecture is extensible to monitor any HTTP endpoint globally.

---

## 🎉 Demo Success Checklist

Before your demo, verify:
- [ ] `.env` file configured with all keys
- [ ] Logged in with WorkOS (`npm start` shows email)
- [ ] Netlify site accessible
- [ ] OpenAI API key working (optional)
- [ ] Terminal font large and readable
- [ ] Tested full flow once
- [ ] Have backup plan (screenshots/video)

---

## 🚀 **You're Ready to Wow the Judges!**

Your Living Edge CLI demonstrates:
- ✅ **All 3 sponsors** integrated meaningfully
- ✅ **Real utility** - solves actual problem
- ✅ **Production quality** - not a toy
- ✅ **Beautiful UX** - professional polish
- ✅ **Autonomous intelligence** - truly agentic

**Good luck! 🏆**
