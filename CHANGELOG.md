# Changelog

All notable changes to Living Edge CLI.

## [1.1.0] - 2025-10-29

### ✨ Added - ASCII Art Features

#### New Module: `src/ui/img2ascii.js`
- **Image to ASCII Converter** - Convert any image to terminal ASCII art using Jimp
  - Supports PNG, JPEG, WEBP, BMP, TIFF, GIF
  - Configurable dimensions
  - Grayscale conversion with contrast adjustment
  - 10-character brightness ramp

- **Sparkline Charts** - Visualize data trends with Unicode blocks
  - 8 levels of detail (▁▂▃▄▅▆▇█)
  - Auto-scaling to data range
  - Configurable width

- **Trend Indicators** - Show performance direction
  - ↑ (increase), → (stable), ↓ (decrease)
  - 5% threshold for stability detection

- **Progress Bars** - Visual completion indicators
  - Configurable width
  - Percentage display

- **ASCII Banners & Logos**
  - Pre-made "LIVING EDGE" banner
  - Full ASCII art logo
  - Box-drawing characters

#### Dashboard Enhancements (`src/ui/dashboard.js`)
- **ASCII Art Banner** - Beautiful header at top of dashboard
- **Sparkline Trends** - Added to statistics panel showing latency trends
- **Trend Indicators** - Each region now shows trend vs baseline (↑→↓)
- **Enhanced Layout** - Adjusted spacing to accommodate banner

#### Dependencies
- Added **Jimp v0.22.10** for image processing

### 📚 Documentation
- `src/ui/README.md` - Complete UI module documentation
- `ASCII_ART_FEATURES.md` - Comprehensive ASCII art feature guide
- Updated main `README.md` with ASCII art features

### 🎨 Visual Improvements
- More professional dashboard appearance
- Better data visualization with sparklines
- Clearer performance trends at a glance

---

## [1.0.0] - 2025-10-29

### 🎉 Initial Release

#### Core Features
- **WorkOS SSO Authentication** - Complete OAuth 2.0 flow
- **Netlify API Integration** - Site and edge function discovery
- **Multi-Region Testing** - Test from 6 global locations in parallel
- **Raindrop MCP Integration** - SmartMemory, SmartBuckets, SmartSQL
- **Autonomous Monitoring** - Background daemon with PID management
- **Terminal Dashboard** - Beautiful Blessed.js TUI
- **Baseline Learning** - Automatic performance baseline establishment
- **Anomaly Detection** - Configurable threshold alerting (±20%)
- **Historical Queries** - SQL interface for metrics analysis

#### CLI Commands
- `login` - WorkOS SSO authentication
- `monitor` - Start monitoring (foreground or daemon)
- `status` - Check running monitors
- `stop` - Stop background monitor
- `query` - Query metrics with SmartSQL

#### Project Structure
- Complete modular architecture
- 7 core modules
- Configuration management
- Error handling throughout

#### Documentation
- `README.md` - Main documentation
- `QUICKSTART.md` - 5-minute setup guide
- `DEMO.md` - Hackathon demo script
- `ARCHITECTURE.md` - Technical deep dive
- `PROJECT_SUMMARY.md` - Implementation overview

#### Utilities
- `setup.js` - Interactive configuration wizard
- NPM scripts for common tasks

#### Regions Tested
- US East (N. Virginia)
- US West (Oregon)
- EU West (Ireland)
- EU Central (Frankfurt)
- Asia Pacific (Singapore)
- Asia Pacific (Tokyo)

---

## Version Format

`MAJOR.MINOR.PATCH`

- **MAJOR** - Breaking changes
- **MINOR** - New features (backward compatible)
- **PATCH** - Bug fixes (backward compatible)

