#!/usr/bin/env node

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';
import dotenv from 'dotenv';
import { showInteractiveMenu } from './ui/interactive-menu.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '..', '.env') });

// Launch interactive menu
showInteractiveMenu().catch((error) => {
  console.error('Error:', error.message);
  process.exit(1);
});
