# ⚡ Living Edge - 5-Minute Demo Setup

## 🎯 Goal
Get a Netlify site deployed with an edge function so you can demo Living Edge CLI.

---

## 🚀 Super Quick Setup (5 minutes)

### Option 1: Deploy via Netlify Dashboard (Easiest - 3 minutes)

1. **Go to Netlify Dashboard**
   - Visit: https://app.netlify.com/
   - Login with your account

2. **Deploy the Demo Site**
   - Click **"Add new site"** → **"Deploy manually"**
   - Drag the **`demo-site`** folder from `C:\Users\Xenn\Music\SeasonSync\demo-site`
   - Wait ~30 seconds for deployment
   - **Copy your site URL** (e.g., `random-name-123.netlify.app`)

3. **Test It Works**
   - Visit: `https://your-site.netlify.app/hello`
   - Should see JSON response ✅

4. **Demo Living Edge!**
   ```bash
   cd C:\Users\Xenn\Music\SeasonSync
   npm start

   # Select "Start Monitoring"
   # Enter: your-site.netlify.app
   ```

---

### Option 2: Deploy via CLI (Advanced - 5 minutes)

```bash
# 1. Go to demo site folder
cd C:\Users\Xenn\Music\SeasonSync\demo-site

# 2. Login to Netlify (opens browser)
netlify login

# 3. Initialize and deploy
netlify init

# 4. Deploy to production
netlify deploy --prod
```

---

## 🎬 Ready to Demo?

Once you have your site URL:

```bash
# Launch Living Edge
cd C:\Users\Xenn\Music\SeasonSync
npm start
```

**In the interactive menu:**
1. ✅ Already logged in (shows your email)
2. Select **"🚀 Start Monitoring"**
3. Enter site: **`your-site.netlify.app`**
4. Choose preset: **"⚡ Quick Check (30s intervals)"**
5. Enable AI: **Yes**
6. Mode: **"📺 Foreground (with live dashboard)"**

**Watch the magic:**
- 🔍 Discovers your site
- 🌍 Tests from 6 global regions
- 📊 Learns baseline automatically
- 🤖 Generates AI insights
- ⚡ Shows real-time performance

---

## 📋 What You're Demoing

**The Demo Site includes:**
- Simple HTML page
- Edge function at `/hello` endpoint
- Returns JSON with timestamp and region
- Simulates 50-150ms processing time
- Perfect for showing multi-region performance

**Living Edge will:**
- Test from US East, US West, EU West, EU Central, Asia Pacific (Singapore & Tokyo)
- Show latency from each region
- Learn the baseline (~100ms average)
- Generate AI insights about performance
- Detect if there are regional differences

---

## 🎯 Demo Script (30 seconds)

> "I have a Netlify site with an edge function. Let me show you Living Edge monitoring it.
>
> Watch - it's discovering the site... testing from 6 global regions in parallel...
>
> Look at these results - we can see latency from every region. It just learned the baseline at 115ms.
>
> And here's the AI analysis - it's telling me performance is consistent and suggesting optimizations.
>
> This all happened autonomously with zero configuration!"

---

## 🏆 You're Ready!

**Checklist:**
- [ ] Netlify site deployed ✅
- [ ] Edge function working (test `/hello`)
- [ ] Living Edge CLI ready (`npm start`)
- [ ] Credentials configured (already logged in)
- [ ] Read DEMO_GUIDE.md for full script

**Now go wow those judges! 🚀**
