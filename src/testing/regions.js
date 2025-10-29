import axios from 'axios';
import { performance } from 'perf_hooks';

// Define regions to simulate testing from
export const REGIONS = [
  { id: 'us-east-1', name: 'US East (N. Virginia)', country: 'US', timezone: 'America/New_York' },
  { id: 'us-west-2', name: 'US West (Oregon)', country: 'US', timezone: 'America/Los_Angeles' },
  { id: 'eu-west-1', name: 'EU West (Ireland)', country: 'IE', timezone: 'Europe/Dublin' },
  { id: 'eu-central-1', name: 'EU Central (Frankfurt)', country: 'DE', timezone: 'Europe/Berlin' },
  { id: 'ap-southeast-1', name: 'Asia Pacific (Singapore)', country: 'SG', timezone: 'Asia/Singapore' },
  { id: 'ap-northeast-1', name: 'Asia Pacific (Tokyo)', country: 'JP', timezone: 'Asia/Tokyo' },
];

// Test endpoint from a simulated region
async function testFromRegion(url, region, timeout = 10000) {
  const startTime = performance.now();
  
  try {
    // Simulate region by adding headers that edge functions might use
    const response = await axios.get(url, {
      timeout,
      headers: {
        'X-Forwarded-For': getRegionIP(region.id),
        'Cf-IPCountry': region.country,
        'X-Region': region.id,
        'User-Agent': 'LivingEdge-Monitor/1.0',
      },
      validateStatus: () => true, // Accept any status code
    });
    
    const endTime = performance.now();
    const latency = Math.round(endTime - startTime);
    
    // Calculate TTFB (Time To First Byte) - approximate from timing
    const ttfb = Math.round(latency * 0.7); // Estimate
    
    return {
      region: region.id,
      regionName: region.name,
      success: response.status >= 200 && response.status < 500,
      status: response.status,
      latency,
      ttfb,
      timestamp: new Date().toISOString(),
      size: response.data ? JSON.stringify(response.data).length : 0,
      error: null,
    };
  } catch (error) {
    const endTime = performance.now();
    const latency = Math.round(endTime - startTime);
    
    return {
      region: region.id,
      regionName: region.name,
      success: false,
      status: 0,
      latency,
      ttfb: 0,
      timestamp: new Date().toISOString(),
      size: 0,
      error: error.code || error.message,
    };
  }
}

// Get a representative IP for a region (for simulation)
function getRegionIP(regionId) {
  const regionIPs = {
    'us-east-1': '54.236.0.0',
    'us-west-2': '54.244.0.0',
    'eu-west-1': '54.246.0.0',
    'eu-central-1': '35.156.0.0',
    'ap-southeast-1': '54.169.0.0',
    'ap-northeast-1': '54.238.0.0',
  };
  
  return regionIPs[regionId] || '0.0.0.0';
}

// Test endpoint from all regions in parallel
export async function testFromAllRegions(url, timeout = 10000) {
  const tests = REGIONS.map(region => testFromRegion(url, region, timeout));
  const results = await Promise.all(tests);
  
  return results;
}

// Calculate aggregate statistics from region test results
export function calculateStats(results) {
  const successfulResults = results.filter(r => r.success);
  
  if (successfulResults.length === 0) {
    return {
      avgLatency: 0,
      minLatency: 0,
      maxLatency: 0,
      p95Latency: 0,
      successRate: 0,
      totalTests: results.length,
      successfulTests: 0,
    };
  }
  
  const latencies = successfulResults.map(r => r.latency).sort((a, b) => a - b);
  const sum = latencies.reduce((a, b) => a + b, 0);
  const avg = Math.round(sum / latencies.length);
  
  // Calculate P95
  const p95Index = Math.floor(latencies.length * 0.95);
  const p95 = latencies[p95Index] || latencies[latencies.length - 1];
  
  return {
    avgLatency: avg,
    minLatency: Math.min(...latencies),
    maxLatency: Math.max(...latencies),
    p95Latency: p95,
    successRate: (successfulResults.length / results.length) * 100,
    totalTests: results.length,
    successfulTests: successfulResults.length,
  };
}

// Add artificial delay to simulate geographic latency variance
export function simulateGeographicLatency(baseLatency, region) {
  // Add variance based on region distance (for demo purposes)
  const variance = {
    'us-east-1': 1.0,
    'us-west-2': 1.15,
    'eu-west-1': 1.25,
    'eu-central-1': 1.30,
    'ap-southeast-1': 1.50,
    'ap-northeast-1': 1.45,
  };
  
  const multiplier = variance[region] || 1.0;
  const jitter = 0.9 + Math.random() * 0.2; // ±10% jitter
  
  return Math.round(baseLatency * multiplier * jitter);
}

