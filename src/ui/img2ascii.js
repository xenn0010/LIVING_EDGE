/**
 * Image to ASCII converter
 * Converts images to ASCII art for terminal display
 * 
 * Usage: 
 *   const ascii = await imageToAscii(imagePath, width, height);
 *   console.log(ascii);
 */

import Jimp from 'jimp';

// ASCII ramp from darkest to lightest
const RAMP = " .:-=+*#%@".split("");

/**
 * Convert pixel brightness value to ASCII character
 * @param {number} v - Pixel value (0-255)
 * @returns {string} ASCII character
 */
function pixelToChar(v) {
  const idx = Math.min(
    RAMP.length - 1,
    Math.max(0, Math.floor((v / 255) * (RAMP.length - 1)))
  );
  return RAMP[idx];
}

/**
 * Convert image to ASCII art
 * @param {string} imagePath - Path to image file
 * @param {number} width - Output width in characters
 * @param {number} height - Output height in characters
 * @returns {Promise<string>} ASCII art string
 */
export async function imageToAscii(imagePath, width = 120, height = 60) {
  try {
    const img = await Jimp.read(imagePath);
    img.grayscale().contrast(0.2).resize(width, height, Jimp.RESIZE_BILINEAR);

    let output = "";
    for (let y = 0; y < height; y++) {
      let row = "";
      for (let x = 0; x < width; x++) {
        const { r } = Jimp.intToRGBA(img.getPixelColor(x, y));
        row += pixelToChar(r);
      }
      output += row + "\n";
    }
    
    return output;
  } catch (error) {
    console.error('Failed to convert image to ASCII:', error.message);
    return "";
  }
}

/**
 * Create a simple ASCII logo
 * @returns {string} ASCII logo
 */
export function createLogo() {
  return `
   ██╗     ██╗██╗   ██╗██╗███╗   ██╗ ██████╗ 
   ██║     ██║██║   ██║██║████╗  ██║██╔════╝ 
   ██║     ██║██║   ██║██║██╔██╗ ██║██║  ███╗
   ██║     ██║╚██╗ ██╔╝██║██║╚██╗██║██║   ██║
   ███████╗██║ ╚████╔╝ ██║██║ ╚████║╚██████╔╝
   ╚══════╝╚═╝  ╚═══╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝ 
   ███████╗██████╗  ██████╗ ███████╗          
   ██╔════╝██╔══██╗██╔════╝ ██╔════╝          
   █████╗  ██║  ██║██║  ███╗█████╗            
   ██╔══╝  ██║  ██║██║   ██║██╔══╝            
   ███████╗██████╔╝╚██████╔╝███████╗          
   ╚══════╝╚═════╝  ╚═════╝ ╚══════╝          
  `;
}

/**
 * Create a compact ASCII banner
 * @returns {string} ASCII banner
 */
export function createBanner() {
  return `╔═══════════════════════════════════════╗
║   🌐 LIVING EDGE MONITOR              ║
║   Autonomous Edge Function Testing    ║
╚═══════════════════════════════════════╝`;
}

/**
 * Create ASCII sparkline from data
 * @param {number[]} data - Array of numbers
 * @param {number} width - Width of sparkline
 * @returns {string} ASCII sparkline
 */
export function createSparkline(data, width = 50) {
  if (!data || data.length === 0) return "";
  
  const blocks = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;
  
  if (range === 0) return blocks[0].repeat(Math.min(data.length, width));
  
  let sparkline = "";
  const step = Math.max(1, Math.floor(data.length / width));
  
  for (let i = 0; i < data.length; i += step) {
    const value = data[i];
    const normalized = (value - min) / range;
    const blockIndex = Math.min(blocks.length - 1, Math.floor(normalized * blocks.length));
    sparkline += blocks[blockIndex];
  }
  
  return sparkline;
}

/**
 * Create ASCII trend indicator
 * @param {number} current - Current value
 * @param {number} previous - Previous value
 * @returns {string} Trend indicator (↑, →, ↓)
 */
export function createTrendIndicator(current, previous) {
  const diff = current - previous;
  const threshold = 0.05 * previous; // 5% threshold
  
  if (Math.abs(diff) < threshold) return '→';
  return diff > 0 ? '↑' : '↓';
}

/**
 * Create ASCII progress bar
 * @param {number} percent - Progress percentage (0-100)
 * @param {number} width - Width of progress bar
 * @returns {string} ASCII progress bar
 */
export function createProgressBar(percent, width = 30) {
  const filled = Math.floor((percent / 100) * width);
  const empty = width - filled;
  
  return `[${'█'.repeat(filled)}${' '.repeat(empty)}] ${percent.toFixed(0)}%`;
}

