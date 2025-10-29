import axios from 'axios';
import chalk from 'chalk';

const NETLIFY_API_BASE = 'https://api.netlify.com/api/v1';

// Create Netlify API client
function createNetlifyClient() {
  const token = process.env.NETLIFY_TOKEN;
  
  if (!token) {
    throw new Error('NETLIFY_TOKEN environment variable is required');
  }
  
  return axios.create({
    baseURL: NETLIFY_API_BASE,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
}

// Get site information
export async function getSiteInfo(siteNameOrId) {
  const client = createNetlifyClient();

  try {
    // Clean up the input - remove https://, http://, trailing slashes
    let cleanName = siteNameOrId.trim();
    cleanName = cleanName.replace(/^https?:\/\//, ''); // Remove protocol
    cleanName = cleanName.replace(/\/$/, ''); // Remove trailing slash

    // Extract just the subdomain if it's a netlify.app URL
    if (cleanName.includes('.netlify.app')) {
      cleanName = cleanName.split('.netlify.app')[0];
    }

    // Try fetching by site ID first, then by name
    let site;
    
    try {
      const response = await client.get(`/sites/${cleanName}`);
      site = response.data;
    } catch (error) {
      // If not found by ID, search by name
      const sitesResponse = await client.get('/sites', {
        params: { name: cleanName },
      });

      const sites = sitesResponse.data;
      site = sites.find(s =>
        s.name === cleanName ||
        s.custom_domain === cleanName ||
        s.ssl_url?.includes(cleanName) ||
        s.url?.includes(cleanName)
      );

      if (!site) {
        throw new Error(`Site not found: ${siteNameOrId}. Try using just the site name (e.g., 'taupe-bunny-c70fb5')`);
      }
    }
    
    return {
      id: site.id,
      name: site.name,
      url: site.url,
      customDomain: site.custom_domain,
      state: site.state,
      createdAt: site.created_at,
      updatedAt: site.updated_at,
    };
  } catch (error) {
    throw new Error(`Failed to fetch site info: ${error.message}`);
  }
}

// Discover edge functions from a site
export async function discoverEdgeFunctions(siteId) {
  const client = createNetlifyClient();
  
  try {
    // Get the latest deploy
    const deploysResponse = await client.get(`/sites/${siteId}/deploys`, {
      params: { per_page: 1, state: 'ready' },
    });
    
    const deploys = deploysResponse.data;
    if (deploys.length === 0) {
      return [];
    }
    
    const latestDeploy = deploys[0];
    
    // Get edge functions from the deploy
    // Note: Edge functions are typically in the deploy manifest
    // For demo purposes, we'll construct common edge function endpoints
    const siteUrl = latestDeploy.ssl_url || latestDeploy.url;
    
    // Check for common edge function patterns
    const commonEdgeFunctions = [
      '/.netlify/functions/hello',
      '/.netlify/edge-functions/hello',
      '/api/health',
      '/api/status',
    ];
    
    // Test which endpoints exist
    const edgeFunctions = [];
    
    for (const path of commonEdgeFunctions) {
      const testUrl = `${siteUrl}${path}`;
      try {
        // Quick HEAD request to check if endpoint exists
        await axios.head(testUrl, { timeout: 2000 });
        edgeFunctions.push({
          name: path.split('/').pop(),
          path: path,
          url: testUrl,
        });
      } catch (error) {
        // Endpoint doesn't exist or isn't accessible
      }
    }
    
    // If no edge functions found, create a mock one for demo
    if (edgeFunctions.length === 0) {
      console.log(chalk.yellow('⚠️  No edge functions detected. Using site URL for monitoring.'));
      edgeFunctions.push({
        name: 'site',
        path: '/',
        url: siteUrl,
      });
    }
    
    return edgeFunctions;
  } catch (error) {
    throw new Error(`Failed to discover edge functions: ${error.message}`);
  }
}

// Test an edge function endpoint
export async function testEndpoint(url, timeout = 10000) {
  const startTime = Date.now();
  
  try {
    const response = await axios.get(url, {
      timeout,
      validateStatus: () => true, // Accept any status code
    });
    
    const endTime = Date.now();
    const latency = endTime - startTime;
    
    return {
      success: response.status >= 200 && response.status < 500,
      status: response.status,
      latency,
      timestamp: new Date().toISOString(),
      size: JSON.stringify(response.data).length,
    };
  } catch (error) {
    const endTime = Date.now();
    const latency = endTime - startTime;
    
    return {
      success: false,
      status: 0,
      latency,
      timestamp: new Date().toISOString(),
      error: error.message,
    };
  }
}

