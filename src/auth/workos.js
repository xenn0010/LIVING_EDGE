import { WorkOS } from '@workos-inc/node';
import { createServer } from 'http';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import open from 'open';
import chalk from 'chalk';
import { getConfigDir } from '../cli.js';

let workos = null;
const redirectUri = 'http://localhost:3456/callback';

// Lazy initialize WorkOS
function getWorkOSClient() {
  if (!workos) {
    const apiKey = process.env.WORKOS_API_KEY;
    if (!apiKey) {
      throw new Error('WORKOS_API_KEY environment variable is required. Please set it in your .env file.');
    }
    workos = new WorkOS(apiKey);
  }
  return workos;
}

function getClientId() {
  const clientId = process.env.WORKOS_CLIENT_ID;
  if (!clientId) {
    throw new Error('WORKOS_CLIENT_ID environment variable is required. Please set it in your .env file.');
  }
  return clientId;
}

// Get session file path
function getSessionPath() {
  return join(getConfigDir(), 'session.json');
}

// Get current session
export function getSession() {
  const sessionPath = getSessionPath();
  
  if (!existsSync(sessionPath)) {
    return null;
  }
  
  try {
    const sessionData = JSON.parse(readFileSync(sessionPath, 'utf-8'));
    return sessionData;
  } catch (error) {
    return null;
  }
}

// Save session
function saveSession(session) {
  const sessionPath = getSessionPath();
  writeFileSync(sessionPath, JSON.stringify(session, null, 2));
}

// Perform WorkOS SSO login
export async function login() {
  return new Promise((resolve, reject) => {
    const workos = getWorkOSClient();
    const clientId = getClientId();
    
    // Create authorization URL
    const authorizationUrl = workos.userManagement.getAuthorizationUrl({
      provider: 'authkit',
      clientId,
      redirectUri,
    });

    console.log(chalk.gray('Opening browser for authentication...'));
    console.log(chalk.gray(`If browser doesn't open, visit: ${authorizationUrl}`));

    // Create temporary callback server
    const server = createServer(async (req, res) => {
      if (!req.url?.startsWith('/callback')) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const url = new URL(req.url, `http://localhost:3456`);
      const code = url.searchParams.get('code');

      if (!code) {
        res.writeHead(400);
        res.end('No authorization code received');
        server.close();
        reject(new Error('No authorization code received'));
        return;
      }

      try {
        const workos = getWorkOSClient();
        const clientId = getClientId();
        
        // Exchange code for user info
        const { user } = await workos.userManagement.authenticateWithCode({
          code,
          clientId,
        });

        // Save session
        const session = {
          userId: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          authenticatedAt: new Date().toISOString(),
        };

        saveSession(session);

        // Send success response
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Authentication Successful</title>
              <style>
                body {
                  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  height: 100vh;
                  margin: 0;
                  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  color: white;
                }
                .container {
                  text-align: center;
                  background: rgba(255, 255, 255, 0.1);
                  padding: 40px;
                  border-radius: 10px;
                  backdrop-filter: blur(10px);
                }
                h1 { margin: 0 0 10px 0; }
                p { margin: 10px 0; opacity: 0.9; }
              </style>
            </head>
            <body>
              <div class="container">
                <h1>✅ Authentication Successful!</h1>
                <p>Welcome, ${user.email}</p>
                <p>You can close this window and return to your terminal.</p>
              </div>
            </body>
          </html>
        `);

        server.close();
        resolve(session);
      } catch (error) {
        res.writeHead(500);
        res.end('Authentication failed: ' + error.message);
        server.close();
        reject(error);
      }
    });

    server.listen(3456, () => {
      // Open browser
      open(authorizationUrl).catch(() => {
        console.log(chalk.yellow('Could not open browser automatically'));
      });
    });

    // Timeout after 5 minutes
    setTimeout(() => {
      server.close();
      reject(new Error('Authentication timeout'));
    }, 300000);
  });
}

// Get user organizations from WorkOS Admin Portal
export async function getUserOrganizations(userId) {
  try {
    const workos = getWorkOSClient();
    const organizations = await workos.organizations.listOrganizations();
    return organizations.data;
  } catch (error) {
    console.error(chalk.yellow('⚠️  Could not fetch organizations:'), error.message);
    return [];
  }
}

