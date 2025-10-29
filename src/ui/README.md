# UI Module - Dashboard & ASCII Art

## Overview

The UI module provides a beautiful terminal-based dashboard with ASCII art enhancements for the Living Edge CLI.

## Components

### `dashboard.js`

Main terminal dashboard using Blessed.js with the following features:

- **ASCII Art Banner** - Stylized "LIVING EDGE" header
- **Site Information Panel** - Shows site name, URL, and status
- **Region Latency Table** - Real-time latency from 6 global regions with trend indicators
- **Statistics Panel** - Average, min, max, P95 metrics with sparkline trends
- **Alerts Feed** - Recent performance anomalies
- **Status Bar** - Interactive controls and countdown timer

**Keyboard Controls:**
- `Q` or `Ctrl+C` - Quit
- `R` - Force refresh cycle

### `img2ascii.js`

ASCII art utilities for enhanced terminal visualization:

#### Image to ASCII Conversion

```javascript
import { imageToAscii } from './img2ascii.js';

// Convert image to ASCII art
const ascii = await imageToAscii('/path/to/image.png', 120, 60);
console.log(ascii);
```

**Parameters:**
- `imagePath` - Path to image file (supports PNG, JPEG, WEBP, etc.)
- `width` - Output width in characters (default: 120)
- `height` - Output height in characters (default: 60)

#### ASCII Utilities

**Banner Creation:**
```javascript
import { createBanner } from './img2ascii.js';

console.log(createBanner());
// ╔═══════════════════════════════════════╗
// ║   🌐 LIVING EDGE MONITOR              ║
// ║   Autonomous Edge Function Testing    ║
// ╚═══════════════════════════════════════╝
```

**Logo Creation:**
```javascript
import { createLogo } from './img2ascii.js';

console.log(createLogo());
// Displays full ASCII art logo
```

**Sparkline Charts:**
```javascript
import { createSparkline } from './img2ascii.js';

const data = [120, 125, 130, 128, 135, 140, 145, 150];
const sparkline = createSparkline(data, 50);
console.log(sparkline); // ▂▃▄▄▅▆▇█
```

**Trend Indicators:**
```javascript
import { createTrendIndicator } from './img2ascii.js';

const trend = createTrendIndicator(150, 120); // ↑ (increase)
const stable = createTrendIndicator(120, 122); // → (stable)
const down = createTrendIndicator(100, 150); // ↓ (decrease)
```

**Progress Bars:**
```javascript
import { createProgressBar } from './img2ascii.js';

console.log(createProgressBar(75, 30));
// [██████████████████████        ] 75%
```

## Dashboard Layout

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│   ╔═══════════════════════════════════════╗                 │
│   ║   🌐 LIVING EDGE MONITOR              ║                 │
│   ║   Autonomous Edge Function Testing    ║                 │
│   ╚═══════════════════════════════════════╝                 │
│                                                               │
├───────────────────────────────────────────────────────────────┤
│ Site: mysite | URL: https://... | Status: ACTIVE            │
├──────────────────────────────────────┬────────────────────────┤
│                                      │                        │
│  Region Latency Table                │  Statistics            │
│  ─────────────────────               │  ───────────           │
│  US East (N. Virginia)    ✓  120ms   │  Average: 125ms        │
│  US West (Oregon)         ✓  135ms   │  Min: 115ms            │
│  EU West (Ireland)        ✓  145ms   │  Max: 165ms            │
│  EU Central (Frankfurt)   ✓  150ms   │  P95: 160ms            │
│  AP Singapore             ✓  165ms   │                        │
│  AP Tokyo                 ✓  158ms   │  Baseline: 120ms       │
│                                      │  Deviation: +4%        │
│                                      │                        │
│                                      │  Trend:                │
│                                      │  ▂▃▄▅▅▆▇█             │
├──────────────────────────────────────┴────────────────────────┤
│  Recent Alerts                                                │
│  ────────────────────────────────────                         │
│  🔴 hello - Latency increased by 45%                          │
│     120ms → 174ms                                             │
│     2025-10-29 10:32:15                                       │
├───────────────────────────────────────────────────────────────┤
│ Press Q to quit | Press R to refresh | Next: 10s             │
└───────────────────────────────────────────────────────────────┘
```

## Color Coding

### Latency Colors
- 🟢 **Green** - < 100ms (Excellent)
- 🟡 **Yellow** - 100-300ms (Good)
- 🔴 **Red** - > 300ms (Slow)

### Status Colors
- 🟢 **Green** ✓ - Success (2xx-4xx)
- 🔴 **Red** ✗ - Failure (5xx, timeout)

### Deviation Colors
- 🟢 **Green** - Within threshold (< ±20%)
- 🔴 **Red** - Anomalous (≥ ±20%)

## ASCII Ramp

The image converter uses this brightness-to-character mapping:

```javascript
const RAMP = " .:-=+*#%@";
```

- **Darkest**: ` ` (space)
- **Lightest**: `@`

## Examples

### Custom Image Integration

```javascript
import { imageToAscii } from './ui/img2ascii.js';
import blessed from 'blessed';

// Load and display custom logo
const logoAscii = await imageToAscii('./logo.png', 60, 20);

const logoBox = blessed.box({
  top: 0,
  left: 0,
  width: '100%',
  height: 22,
  content: logoAscii,
  border: { type: 'line' },
});

screen.append(logoBox);
```

### Custom Sparklines

```javascript
import { createSparkline } from './ui/img2ascii.js';

// Show historical latency trend
const latencyHistory = [120, 122, 125, 123, 130, 135, 140, 138, 142, 145];
const sparkline = createSparkline(latencyHistory, 30);

console.log(`Latency trend: ${sparkline}`);
// Latency trend: ▁▁▂▂▃▄▅▅▆▇
```

## Technical Details

### Image Processing

The `imageToAscii` function:
1. Loads image with Jimp
2. Converts to grayscale
3. Adjusts contrast (0.2)
4. Resizes to target dimensions
5. Maps pixel brightness to ASCII characters

### Performance

- Image loading: ~50ms for small images
- ASCII conversion: O(width × height)
- Real-time updates: Non-blocking with async/await
- Memory usage: ~2MB for typical dashboard

### Dependencies

- **Jimp** (v0.22.10) - Image processing
- **Blessed** (v0.1.81) - Terminal UI framework

## Future Enhancements

### Planned Features
- [ ] Animated ASCII logos
- [ ] Color ASCII art (using terminal RGB)
- [ ] Custom image themes
- [ ] Dynamic sparkline updates
- [ ] 3D ASCII charts
- [ ] QR code generation for sharing

### Contribution Ideas
- Add more ASCII art templates
- Implement color gradients
- Create animation system
- Build chart library

## Troubleshooting

### Image Not Loading
```javascript
// Check file path
const fs = require('fs');
if (!fs.existsSync(imagePath)) {
  console.error('Image not found:', imagePath);
}
```

### Terminal Too Small
The dashboard requires minimum terminal size:
- **Width**: 80 characters
- **Height**: 24 lines

Recommended size:
- **Width**: 120+ characters
- **Height**: 40+ lines

### Unicode Characters Not Displaying
Ensure your terminal supports UTF-8:
```bash
export LANG=en_US.UTF-8
export LC_ALL=en_US.UTF-8
```

## Credits

Based on the image-to-ASCII algorithm:
- **Character ramp**: Classic ASCII art tradition
- **Grayscale mapping**: Standard brightness-to-density conversion
- **Sparklines**: Inspired by Edward Tufte's work on data visualization

---

**Built for beautiful terminal experiences** ✨

