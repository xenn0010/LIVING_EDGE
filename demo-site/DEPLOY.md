# 🚀 Deploy Your Living Edge Demo Site

## Quick Deploy (2 minutes)

### Step 1: Login to Netlify
```bash
cd demo-site
netlify login
```
This will open your browser to authenticate with Netlify.

### Step 2: Initialize the Site
```bash
netlify init
```

Follow the prompts:
- **Create & configure a new site**
- Choose your team
- Site name: `living-edge-demo` (or whatever you want)
- Build command: (leave empty, press Enter)
- Directory to deploy: `.` (current directory)

### Step 3: Deploy!
```bash
netlify deploy --prod
```

This will deploy your site and give you a URL like:
`https://living-edge-demo.netlify.app`

---

## Alternative: Manual Deploy via Netlify Dashboard

1. Go to https://app.netlify.com/
2. Click "Add new site" → "Deploy manually"
3. Drag the `demo-site` folder into the upload area
4. Wait for deployment
5. Get your site URL

---

## After Deployment

### Test Your Site
Visit: `https://your-site.netlify.app`
- Should see the demo page
- Click "Test Edge Function" button
- Should get a response with timestamp

### Test the Edge Function Directly
Visit: `https://your-site.netlify.app/hello`
- Should return JSON with message and timestamp

### Now Use It with Living Edge!
```bash
cd ..
npm start

# In the menu:
# 1. Select "Start Monitoring"
# 2. Enter: your-site.netlify.app
# 3. Choose Quick Check preset
# 4. Enable AI insights
# 5. Watch the magic!
```

---

## What's in This Demo Site?

### Files Created:
- **index.html** - Simple landing page with test button
- **netlify/functions/hello.js** - Edge function that:
  - Returns JSON response
  - Simulates 50-150ms processing time
  - Shows region info
  - Perfect for monitoring demo

### Edge Function Endpoint:
- URL: `/hello`
- Method: GET
- Response: JSON with message, timestamp, region
- Processing time: 50-150ms (random, for demo variability)

---

## Troubleshooting

### Edge Function Not Working?
Netlify edge functions might take a few minutes to activate after first deploy.
Wait 2-3 minutes and try again.

### Can't Find netlify Command?
```bash
npm install -g netlify-cli
```

### Need Different Site Name?
Edit `netlify.toml` or rename during `netlify init`

---

## 🎉 You're Ready!

Once deployed, you'll have:
- ✅ Live Netlify site with edge function
- ✅ Perfect demo endpoint for Living Edge
- ✅ Real-world testing scenario

**Site URL Pattern:**
`https://[your-site-name].netlify.app`

**Use this in your Living Edge demo!** 🚀
