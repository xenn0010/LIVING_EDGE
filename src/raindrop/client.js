import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { spawn } from 'child_process';
import chalk from 'chalk';

let mcpClient = null;
let isConnected = false;

// Initialize MCP client connection to Raindrop
export async function initRaindropClient() {
  if (isConnected && mcpClient) {
    return mcpClient;
  }
  
  try {
    // For demo purposes, we'll create a mock client if MCP server is not available
    // In production, this would connect to actual Raindrop MCP server
    
    const serverPath = process.env.RAINDROP_MCP_SERVER_PATH;
    
    if (!serverPath) {
      console.log(chalk.yellow('⚠️  RAINDROP_MCP_SERVER_PATH not set, using mock storage'));
      return getMockClient();
    }
    
    // Initialize stdio transport
    const transport = new StdioClientTransport({
      command: serverPath,
      args: [],
    });
    
    mcpClient = new Client({
      name: 'living-edge-cli',
      version: '1.0.0',
    }, {
      capabilities: {},
    });
    
    await mcpClient.connect(transport);
    isConnected = true;
    
    return mcpClient;
  } catch (error) {
    console.log(chalk.yellow('⚠️  Could not connect to Raindrop MCP, using mock storage'));
    return getMockClient();
  }
}

// Mock client for demo purposes
function getMockClient() {
  const mockStorage = {
    memory: new Map(),
    buckets: new Map(),
  };
  
  return {
    isMock: true,
    storage: mockStorage,
    
    async callTool(name, args) {
      switch (name) {
        case 'smart_memory_store':
          mockStorage.memory.set(args.key, args.value);
          return { success: true };
          
        case 'smart_memory_get':
          return { value: mockStorage.memory.get(args.key) || null };
          
        case 'smart_bucket_store':
          if (!mockStorage.buckets.has(args.bucket)) {
            mockStorage.buckets.set(args.bucket, []);
          }
          mockStorage.buckets.get(args.bucket).push({
            ...args.data,
            timestamp: new Date().toISOString(),
          });
          return { success: true };
          
        case 'smart_sql_query':
          // Mock SQL query results
          const bucket = mockStorage.buckets.get('metrics') || [];
          return { results: bucket.slice(-10) }; // Return last 10 entries
          
        default:
          return { error: 'Unknown tool' };
      }
    },
  };
}

// SmartMemory: Store baseline latency
export async function storeBaseline(endpoint, avgLatency) {
  try {
    const client = await initRaindropClient();
    
    const key = `baseline:${endpoint}`;
    const value = {
      avgLatency,
      updatedAt: new Date().toISOString(),
    };
    
    if (client.isMock) {
      await client.callTool('smart_memory_store', { key, value });
    } else {
      await client.callTool('smart_memory_store', { key, value: JSON.stringify(value) });
    }
    
    return true;
  } catch (error) {
    console.error(chalk.red('Failed to store baseline:'), error.message);
    return false;
  }
}

// SmartMemory: Get baseline latency
export async function getBaseline(endpoint) {
  try {
    const client = await initRaindropClient();
    
    const key = `baseline:${endpoint}`;
    const result = await client.callTool('smart_memory_get', { key });
    
    if (!result || !result.value) {
      return null;
    }
    
    if (client.isMock) {
      return result.value;
    }
    
    return JSON.parse(result.value);
  } catch (error) {
    console.error(chalk.red('Failed to get baseline:'), error.message);
    return null;
  }
}

// SmartBuckets: Store metric
export async function storeMetric(metricData) {
  try {
    const client = await initRaindropClient();
    
    await client.callTool('smart_bucket_store', {
      bucket: 'metrics',
      data: metricData,
    });
    
    return true;
  } catch (error) {
    console.error(chalk.red('Failed to store metric:'), error.message);
    return false;
  }
}

// SmartSQL: Query metrics
export async function queryMetrics(sql) {
  try {
    const client = await initRaindropClient();
    
    const result = await client.callTool('smart_sql_query', { query: sql });
    
    if (client.isMock) {
      // Return mock data for demo
      return result.results || [];
    }
    
    return result.results || [];
  } catch (error) {
    console.error(chalk.red('Failed to query metrics:'), error.message);
    return [];
  }
}

// Store alert
export async function storeAlert(alert) {
  try {
    const client = await initRaindropClient();
    
    await client.callTool('smart_bucket_store', {
      bucket: 'alerts',
      data: alert,
    });
    
    return true;
  } catch (error) {
    console.error(chalk.red('Failed to store alert:'), error.message);
    return false;
  }
}

// Get recent alerts
export async function getRecentAlerts(limit = 10) {
  try {
    const client = await initRaindropClient();
    
    if (client.isMock) {
      const alerts = client.storage.buckets.get('alerts') || [];
      return alerts.slice(-limit).reverse();
    }
    
    const result = await client.callTool('smart_sql_query', {
      query: `SELECT * FROM alerts ORDER BY timestamp DESC LIMIT ${limit}`,
    });
    
    return result.results || [];
  } catch (error) {
    console.error(chalk.red('Failed to get alerts:'), error.message);
    return [];
  }
}

