# 🎨 ASCII Art Features - Living Edge

## Overview

Living Edge now includes powerful ASCII art utilities for enhanced terminal visualization!

## ✨ What Was Added

### 1. Image to ASCII Converter (`src/ui/img2ascii.js`)

Convert any image to beautiful ASCII art in your terminal:

```javascript
import { imageToAscii } from './ui/img2ascii.js';

const ascii = await imageToAscii('/path/to/image.png', 120, 60);
console.log(ascii);
```

**Features:**
- Supports PNG, JPEG, WEBP, and more
- Grayscale conversion
- Contrast adjustment
- Configurable dimensions
- 10-character brightness ramp: ` .:-=+*#%@`

### 2. ASCII Banner

The dashboard now includes a beautiful ASCII art header:

```
╔═══════════════════════════════════════╗
║   🌐 LIVING EDGE MONITOR              ║
║   Autonomous Edge Function Testing    ║
╚═══════════════════════════════════════╝
```

### 3. Sparkline Charts

Visualize trends with Unicode block characters:

```javascript
import { createSparkline } from './ui/img2ascii.js';

const data = [120, 125, 130, 135, 140, 145, 150];
const sparkline = createSparkline(data, 20);
console.log(sparkline); // ▂▃▄▅▆▇█
```

**Usage in Dashboard:**
- Shows latency trends over time
- 8 levels of detail (▁▂▃▄▅▆▇█)
- Automatically scales to data range

### 4. Trend Indicators

Show performance direction at a glance:

```javascript
import { createTrendIndicator } from './ui/img2ascii.js';

console.log(createTrendIndicator(150, 120)); // ↑ (up)
console.log(createTrendIndicator(120, 122)); // → (stable)
console.log(createTrendIndicator(100, 150)); // ↓ (down)
```

**In Dashboard:**
- Each region shows trend vs baseline
- 5% threshold for stability
- Color-coded with latency status

### 5. Progress Bars

Visual progress indication:

```javascript
import { createProgressBar } from './ui/img2ascii.js';

console.log(createProgressBar(75, 30));
// [██████████████████████        ] 75%
```

### 6. Custom Logos

Pre-built ASCII art logo:

```javascript
import { createLogo } from './ui/img2ascii.js';

console.log(createLogo());
```

Displays full "LIVING EDGE" logo with box-drawing characters.

## 🎯 Dashboard Enhancements

### Before
```
┌────────────────────────────────────────┐
│ Site: mysite | Status: ACTIVE         │
├────────────────────────────────────────┤
│ Region Latency                         │
│ US East    120ms                       │
│ US West    135ms                       │
└────────────────────────────────────────┘
```

### After
```
┌────────────────────────────────────────┐
│  🌐 LIVING EDGE MONITOR                │
│  Autonomous Edge Function Testing      │
├────────────────────────────────────────┤
│ Site: mysite | Status: ACTIVE         │
├────────────────────────────────────────┤
│ Region Latency           Trend         │
│ US East    120ms  ↑                    │
│ US West    135ms  →                    │
│                                        │
│ Trend: ▂▃▄▅▆▇█                         │
└────────────────────────────────────────┘
```

## 📦 New Dependency

**Jimp** (v0.22.10) - Image processing library
```bash
npm install jimp@0.22.10
```

Already included in `package.json`!

## 🚀 Usage Examples

### Convert Your Logo

```bash
# Create a custom ASCII logo
node -e "
import('./src/ui/img2ascii.js').then(async ({imageToAscii}) => {
  const ascii = await imageToAscii('./my-logo.png', 80, 20);
  console.log(ascii);
});
"
```

### Add Custom Banner to Dashboard

```javascript
import { imageToAscii } from './ui/img2ascii.js';

const customBanner = await imageToAscii('./banner.png', 60, 15);

const bannerBox = blessed.box({
  top: 0,
  content: customBanner,
  // ... other options
});
```

### Create Trend Visualizations

```javascript
import { createSparkline } from './ui/img2ascii.js';

// Historical latency data
const history = [120, 125, 118, 130, 135, 140, 138, 145, 150, 148];

console.log('Latency Trend (last 10 checks):');
console.log(createSparkline(history, 40));
```

## 🎨 Customization

### Change ASCII Ramp

Edit `src/ui/img2ascii.js`:

```javascript
// Default: darkest to lightest
const RAMP = " .:-=+*#%@".split("");

// Inverted (lightest to darkest)
const RAMP = "@%#*+=:-. ".split("");

// More detail
const RAMP = " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$".split("");
```

### Custom Sparkline Blocks

Edit `createSparkline()` function:

```javascript
// Default
const blocks = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];

// Alternative styles
const blocks = ['_', '▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
const blocks = ['⣀', '⣄', '⣤', '⣦', '⣶', '⣷', '⣿'];
```

### Custom Colors

Dashboard uses Blessed.js tags:

```javascript
// Green sparkline
output += `{green-fg}${sparkline}{/green-fg}`;

// Rainbow effect
output += `{red-fg}█{/red-fg}{yellow-fg}█{/yellow-fg}{green-fg}█{/green-fg}`;
```

## 📊 Supported Image Formats

Via Jimp, the following formats are supported:
- PNG
- JPEG
- BMP
- TIFF
- GIF

## 🎯 Demo Ideas

### Live ASCII Art

```bash
# Monitor with custom logo
node src/cli.js monitor --site mysite.netlify.app --logo ./logo.png
```

### Export ASCII Report

```javascript
const report = `
${createBanner()}

Performance Report
${createSparkline(latencyData, 60)}

Average: ${avg}ms ${createTrendIndicator(avg, baseline)}
`;

console.log(report);
```

## 🏆 Why This Is Cool

1. **No External Dependencies** - Works in any terminal
2. **Universal Compatibility** - SSH, tmux, screen, etc.
3. **Low Bandwidth** - Text-only, perfect for remote monitoring
4. **Visually Impressive** - Great for demos and presentations
5. **Accessible** - Screen reader friendly
6. **Customizable** - Easy to modify and extend

## 📚 API Reference

### `imageToAscii(path, width, height)`
Convert image to ASCII art

**Parameters:**
- `path` (string) - Path to image file
- `width` (number) - Output width in chars (default: 120)
- `height` (number) - Output height in chars (default: 60)

**Returns:** Promise<string>

### `createBanner()`
Get pre-made ASCII banner

**Returns:** string

### `createLogo()`
Get full ASCII logo

**Returns:** string

### `createSparkline(data, width)`
Create sparkline chart

**Parameters:**
- `data` (number[]) - Array of values
- `width` (number) - Max width (default: 50)

**Returns:** string

### `createTrendIndicator(current, previous)`
Get trend arrow

**Parameters:**
- `current` (number) - Current value
- `previous` (number) - Previous value

**Returns:** string (↑, →, or ↓)

### `createProgressBar(percent, width)`
Create progress bar

**Parameters:**
- `percent` (number) - Percentage (0-100)
- `width` (number) - Bar width (default: 30)

**Returns:** string

## 🔮 Future Enhancements

- [ ] Animated ASCII (frame-by-frame)
- [ ] Color ASCII art (full RGB)
- [ ] Video to ASCII conversion
- [ ] Real-time webcam ASCII
- [ ] 3D ASCII rendering
- [ ] ASCII chart library (bar, pie, line)
- [ ] QR code generation
- [ ] Terminal emoji support

## 🎉 Summary

Living Edge now has **professional-grade ASCII art** capabilities:

✅ **Image conversion** with Jimp  
✅ **Beautiful banner** in dashboard  
✅ **Sparkline trends** for visualization  
✅ **Trend indicators** (↑→↓)  
✅ **Progress bars** for status  
✅ **Custom logos** and themes  

All while maintaining the lightweight, terminal-first philosophy!

---

**Make your terminal beautiful** ✨

