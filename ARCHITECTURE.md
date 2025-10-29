# 🏗️ Living Edge - Architecture Documentation

## System Overview

Living Edge is a Node.js CLI application that monitors Netlify edge functions through autonomous, multi-region testing with intelligent anomaly detection.

```
┌─────────────┐
│   User CLI  │
└──────┬──────┘
       │
       ├─────────────────┐
       │                 │
┌──────▼────────┐  ┌────▼─────────┐
│  WorkOS Auth  │  │  Commander   │
└──────┬────────┘  └────┬─────────┘
       │                │
       │    ┌───────────▼──────────┐
       │    │  Monitor Agent       │
       │    └───────────┬──────────┘
       │                │
       │    ┌───────────┴──────────┐
       │    │                      │
       │ ┌──▼──────────┐  ┌────────▼────────┐
       │ │  Netlify    │  │  Region Testing │
       │ │  API Client │  │  Engine         │
       │ └──┬──────────┘  └────────┬────────┘
       │    │                      │
       │    └──────────┬───────────┘
       │               │
       │    ┌──────────▼──────────┐
       │    │  Raindrop MCP       │
       │    ├─────────────────────┤
       │    │  • SmartMemory      │
       │    │  • SmartBuckets     │
       │    │  • SmartSQL         │
       │    └──────────┬──────────┘
       │               │
       └───────────────┼─────────────┐
                       │             │
              ┌────────▼────────┐ ┌──▼────────┐
              │  Dashboard UI   │ │  Alerts   │
              └─────────────────┘ └───────────┘
```

## Component Architecture

### 1. CLI Layer (`src/cli.js`)

**Responsibilities:**
- Command parsing with Commander.js
- Environment configuration
- User authentication verification
- Command routing

**Key Functions:**
- `requireAuth()` - Validates user session
- `getConfigDir()` - Manages app configuration directory

**Commands:**
```
login     → auth/workos.js
monitor   → monitor/agent.js
status    → monitor/agent.js
stop      → monitor/agent.js
query     → raindrop/client.js
```

### 2. Authentication Layer (`src/auth/workos.js`)

**Flow:**
```
CLI              Local Server         WorkOS          Browser
 │                    │                  │               │
 │─────login()───────▶│                  │               │
 │                    │                  │               │
 │                    │──getAuthURL()───▶│               │
 │                    │                  │               │
 │                    │◀─────URL─────────│               │
 │                    │                  │               │
 │                    │──────open()──────────────────────▶│
 │                    │                  │               │
 │                    │                  │◀──consent─────│
 │                    │                  │               │
 │                    │◀──redirect(code)─┤               │
 │                    │                  │               │
 │                    │──exchangeCode()──▶│               │
 │                    │                  │               │
 │                    │◀──userProfile────│               │
 │                    │                  │               │
 │◀──session──────────│                  │               │
```

**Key Features:**
- Lazy initialization (only when needed)
- Local callback server on port 3456
- Session persistence in `~/.living-edge/session.json`
- Beautiful OAuth success page

### 3. Netlify Integration (`src/netlify/client.js`)

**Responsibilities:**
- Site discovery by name or ID
- Edge function detection
- Endpoint testing

**API Calls:**
```
GET /sites/{site_id}
GET /sites/{site_id}/deploys
```

**Edge Function Discovery Strategy:**
1. Fetch latest successful deploy
2. Check common edge function patterns
3. Test endpoint availability
4. Fallback to site URL if no functions found

### 4. Multi-Region Testing Engine (`src/testing/regions.js`)

**Architecture:**
```javascript
testFromAllRegions(url)
  │
  ├─ Promise.all([
  │    testFromRegion(url, 'us-east-1'),
  │    testFromRegion(url, 'us-west-2'),
  │    testFromRegion(url, 'eu-west-1'),
  │    testFromRegion(url, 'eu-central-1'),
  │    testFromRegion(url, 'ap-southeast-1'),
  │    testFromRegion(url, 'ap-northeast-1'),
  │  ])
  │
  └─ calculateStats(results)
```

**Region Simulation:**
- Sets `X-Forwarded-For` header with region-specific IP
- Sets `Cf-IPCountry` header
- Sets `X-Region` identifier
- Measures precise timing with `performance.now()`

**Metrics Captured:**
- Latency (total response time)
- TTFB (Time To First Byte - estimated)
- Status code
- Response size
- Success/failure

### 5. Raindrop MCP Integration (`src/raindrop/client.js`)

**MCP Client Initialization:**
```javascript
StdioClientTransport → MCP Client → Raindrop Server
```

**Data Structures:**

**SmartMemory (Baselines):**
```javascript
{
  key: "baseline:https://site.com/api/hello",
  value: {
    avgLatency: 120,
    updatedAt: "2025-10-29T..."
  }
}
```

**SmartBuckets (Metrics):**
```javascript
{
  bucket: "metrics",
  data: {
    endpoint: "hello",
    url: "https://...",
    timestamp: "2025-10-29T...",
    stats: { avgLatency, minLatency, ... },
    results: [...],
    baseline: 120,
    isAnomalous: false,
    deviation: 2
  }
}
```

**SmartBuckets (Alerts):**
```javascript
{
  bucket: "alerts",
  data: {
    endpoint: "hello",
    type: "latency_spike",
    baseline: 120,
    current: 174,
    deviation: 45,
    timestamp: "2025-10-29T..."
  }
}
```

**Fallback Strategy:**
- Primary: Connect to MCP server via stdio
- Fallback: Use in-memory mock storage
- Graceful degradation ensures demo works regardless

### 6. Monitoring Agent (`src/monitor/agent.js`)

**State Machine:**
```
IDLE → DISCOVERING → TESTING → ANALYZING → STORING → (repeat)
```

**Process Lifecycle:**

**Foreground Mode:**
```
User CLI → monitorLoop() → Dashboard UI
                ↓
           setInterval(runCycle, interval)
```

**Background Mode:**
```
User CLI → fork() → daemon process
             ↓
        detached: true
        stdio: 'ignore'
             ↓
        PID → ~/.living-edge/monitor.pid
```

**Monitoring Cycle:**
```javascript
1. Discover edge functions
2. For each endpoint:
   a. Test from all regions (parallel)
   b. Calculate statistics
   c. Get baseline from SmartMemory
   d. Compare (deviation > threshold?)
   e. Store metric in SmartBuckets
   f. If anomalous, create alert
3. Update dashboard
4. Wait for interval
5. Repeat
```

**Anomaly Detection Algorithm:**
```javascript
deviation = (current - baseline) / baseline

if (abs(deviation) > ALERT_THRESHOLD) {
  trigger_alert({
    type: deviation > 0 ? 'spike' : 'drop',
    deviation: deviation * 100,
    ...
  })
}
```

**Process Management:**
- PID stored in `~/.living-edge/monitor.pid`
- State stored in `~/.living-edge/monitor-state.json`
- Logs in `~/.living-edge/logs/`
- Signal handling for graceful shutdown

### 7. Terminal Dashboard (`src/ui/dashboard.js`)

**Layout (Blessed.js):**
```
┌────────────────────────────────────────────────────────┐
│ Site: mysite | URL: https://... | Status: ACTIVE      │
├──────────────────────────────────────┬─────────────────┤
│                                      │                 │
│  Region Latency Table                │  Statistics     │
│  ─────────────────────────           │  ───────────    │
│  US East        ✓  120ms   85ms      │  Average: 125ms │
│  US West        ✓  135ms   95ms      │  Min: 115ms     │
│  EU West        ✓  145ms  102ms      │  Max: 165ms     │
│  EU Central     ✓  150ms  105ms      │  P95: 160ms     │
│  AP Singapore   ✓  165ms  115ms      │                 │
│  AP Tokyo       ✓  158ms  110ms      │  Baseline:120ms │
│                                      │  Deviation: +4% │
├──────────────────────────────────────┴─────────────────┤
│  Recent Alerts                                         │
│  ────────────────────────────────────                  │
│  🔴 hello - Latency increased by 45%                   │
│     120ms → 174ms                                      │
│     2025-10-29 10:32:15                                │
├────────────────────────────────────────────────────────┤
│ Press Q to quit | Press R to refresh | Next: 10s      │
└────────────────────────────────────────────────────────┘
```

**Update Strategy:**
- Push-based updates after each monitoring cycle
- Countdown timer for next check (1s ticks)
- Color coding:
  - Green: < 100ms
  - Yellow: 100-300ms
  - Red: > 300ms or anomalous

**Keyboard Controls:**
- `Q` / `Ctrl+C` - Quit
- `R` - Force refresh cycle

## Data Flow

### Monitoring Cycle Data Flow

```
1. User triggers monitor
   ↓
2. Authenticate → WorkOS
   ↓
3. Get site info → Netlify API
   ↓
4. Discover functions → Netlify API
   ↓
5. For each function:
   ├─ Test from 6 regions (parallel)
   │  ├─ us-east-1 → axios.get()
   │  ├─ us-west-2 → axios.get()
   │  ├─ eu-west-1 → axios.get()
   │  ├─ eu-central-1 → axios.get()
   │  ├─ ap-southeast-1 → axios.get()
   │  └─ ap-northeast-1 → axios.get()
   │
   ├─ Calculate stats → aggregation
   │
   ├─ Get baseline → Raindrop SmartMemory
   │
   ├─ Detect anomaly → comparison
   │
   ├─ Store metric → Raindrop SmartBuckets
   │
   └─ If anomalous → Store alert → Raindrop SmartBuckets
   ↓
6. Update dashboard → Blessed UI
   ↓
7. Wait interval
   ↓
8. Repeat from step 5
```

## Configuration Management

### Environment Variables

```
WORKOS_API_KEY        Required for login
WORKOS_CLIENT_ID      Required for login
NETLIFY_TOKEN         Required for monitoring
RAINDROP_MCP_SERVER   Optional (uses mock if missing)
MONITOR_INTERVAL      Optional (default: 5min)
ALERT_THRESHOLD       Optional (default: 0.20)
```

### User Configuration Directory

```
~/.living-edge/
├── session.json        # WorkOS session
├── monitor-state.json  # Current monitoring state
├── monitor.pid         # Background process PID
└── logs/               # Monitoring logs
    └── monitor.log
```

## Error Handling Strategy

### Graceful Degradation

1. **WorkOS unavailable** → Clear error message, request credentials
2. **Netlify API fails** → Retry with exponential backoff
3. **Region test fails** → Mark as failed, continue with others
4. **Raindrop MCP unavailable** → Fall back to mock storage
5. **Dashboard crash** → Save state, allow resume

### Validation Layers

```
CLI Input
  → Commander validation
    → Environment check
      → API authentication
        → API calls with try/catch
          → Graceful error messages
```

## Performance Considerations

### Parallelization

- All region tests run simultaneously
- 6 concurrent HTTP requests per endpoint
- Non-blocking dashboard updates

### Memory Management

- Metrics stored remotely (Raindrop)
- Local cache limited to current cycle
- No memory leaks in monitoring loop

### Network Optimization

- Reuse HTTP connections
- Configurable timeouts (10s default)
- Abort on process termination

## Extensibility Points

### Adding New Regions

```javascript
// src/testing/regions.js
export const REGIONS = [
  // Add new region
  { id: 'new-region', name: 'New Region', country: 'XX', timezone: 'Zone' },
];
```

### Adding New Metrics

```javascript
// Capture in testFromRegion()
return {
  // ... existing
  customMetric: calculateCustom(),
};
```

### Custom Alert Conditions

```javascript
// src/monitor/agent.js
if (customCondition(stats)) {
  await storeAlert({
    type: 'custom_alert',
    // ...
  });
}
```

### Alternative Storage Backends

```javascript
// Implement same interface as raindrop/client.js
export async function storeMetric(data) { ... }
export async function getBaseline(key) { ... }
```

## Security Considerations

### Authentication
- OAuth tokens never logged
- Session files with restrictive permissions
- HTTPS for all API calls

### API Keys
- Environment variables only
- Never committed to repo
- Clear error if missing

### Process Isolation
- Background processes detached
- PID files for clean shutdown
- No privileged operations

## Testing Strategy

### Manual Testing Points

1. **CLI Commands**
   - All commands with --help
   - Invalid arguments
   - Missing credentials

2. **Authentication Flow**
   - Successful login
   - Failed login
   - Expired session

3. **Monitoring**
   - Single endpoint
   - Multiple endpoints
   - Network failures
   - Slow responses

4. **Dashboard**
   - UI rendering
   - Real-time updates
   - Keyboard shortcuts

### Demo Test Cases

1. Fresh install → login → monitor
2. Background mode → status → stop
3. Query with no data
4. Query with historical data
5. Simulated performance degradation

## Deployment

### NPM Package (Future)

```json
{
  "name": "living-edge",
  "bin": {
    "living-edge": "./bin/living-edge"
  }
}
```

### Usage After Publishing

```bash
npx living-edge login
npx living-edge monitor --site mysite.netlify.app
```

---

**Built for hackathons. Designed for production.** 🚀

