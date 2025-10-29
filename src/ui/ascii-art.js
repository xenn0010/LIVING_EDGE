import chalk from 'chalk';

// ASCII art logo for Living Edge
export const LOGO = `
╔════════════════════════════════════════════════════════════════════════════════╗
║                                                                                ║
║   ██╗     ██╗██╗   ██╗██╗███╗   ██╗ ██████╗     ███████╗██████╗  ██████╗ ███████╗║
║   ██║     ██║██║   ██║██║████╗  ██║██╔════╝     ██╔════╝██╔══██╗██╔════╝ ██╔════╝║
║   ██║     ██║██║   ██║██║██╔██╗ ██║██║  ███╗    █████╗  ██║  ██║██║  ███╗█████╗  ║
║   ██║     ██║╚██╗ ██╔╝██║██║╚██╗██║██║   ██║    ██╔══╝  ██║  ██║██║   ██║██╔══╝  ║
║   ███████╗██║ ╚████╔╝ ██║██║ ╚████║╚██████╔╝    ███████╗██████╔╝╚██████╔╝███████╗║
║   ╚══════╝╚═╝  ╚═══╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝     ╚══════╝╚═════╝  ╚═════╝ ╚══════╝║
║                                                                                ║
║                🌍 Autonomous Multi-Region Edge Function Monitor 🌍             ║
║                                                                                ║
╚════════════════════════════════════════════════════════════════════════════════╝
`;

// Rotating globe frames (8 frames for smooth animation)
export const GLOBE_FRAMES = [
  `
        _..._
      .'     '.
     /  ◢█◣    \\
    ;   N.AM    :
    ◐ ◢█EUROPE█◣ ◑
    ◐  AFRICA   ◑
     \\  ◥█◤  S.A/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     / ◢◣ ATL  \\
    ;  N.AM ◢█◣ :
    ◐  EUR ◢█◣  ◑
    ◐ AFR ◢█◣ AS◑
     \\ S.AM ◥█◤/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     / ATLAN   \\
    ;   TIC ◢◣  :
    ◐ EUROPE ◢█◑
    ◐ AFRICA █◣◑
     \\ S.AMER ◥/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     /   ◢◣    \\
    ; ATLAN ◢█◣:
    ◐ EUR  ASIA◑
    ◐ AFR ◢█◣ ◥◑
     \\ S.A █◣ I/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     /     ◢◣  \\
    ;  ◢◣  ASIA :
    ◐ EUR◢█◣IND◑
    ◐AFR ◢█◣ ◥◣◑
     \\ SA█◣ PAC/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     /  ◢◣ ASIA \\
    ;  EUR ◢█◣  :
    ◐ AFR◢█IND◣◑
    ◐  ◢█◣ ◥█◤ ◑
     \\ S █◣ PAC/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     / ◢█◣ASIA  \\
    ; ◢█◣ ◢█IND◣:
    ◐◢█◣ ◢█◣ ◥◣◑
    ◐ ◥█◤  PAC ◑
     \\   ◥█◤  S/
      '.___.‿'
  `,
  `
        _..._
      .'     '.
     / ◢█ASIA◣  \\
    ; ◢█IND◣ ◢█:
    ◐ ◢█◣ PAC █◑
    ◐   ◥█◤  ◥◣◑
     \\    S.AM /
      '.___.‿'
  `
];

// Animated rotating globe
export function showRotatingGlobe(duration = 3000) {
  return new Promise((resolve) => {
    let frameIndex = 0;
    const frameDelay = 150; // milliseconds per frame
    const totalFrames = Math.floor(duration / frameDelay);

    const interval = setInterval(() => {
      // Clear previous frame
      process.stdout.write('\x1Bc'); // Clear screen

      // Show logo
      console.log(chalk.cyan(LOGO));

      // Show rotating globe
      console.log(chalk.green(GLOBE_FRAMES[frameIndex % GLOBE_FRAMES.length]));

      // Show loading message
      const dots = '.'.repeat((frameIndex % 3) + 1);
      console.log(chalk.yellow(`    Initializing Living Edge${dots}\n`));

      frameIndex++;

      if (frameIndex >= totalFrames) {
        clearInterval(interval);
        resolve();
      }
    }, frameDelay);
  });
}

// Simple logo display (no animation)
export function showLogo() {
  console.log(chalk.cyan(LOGO));
}

// Welcome message with single globe frame
export function showWelcome() {
  console.log(chalk.cyan(LOGO));
  console.log(chalk.green(GLOBE_FRAMES[0]));
  console.log(chalk.yellow.bold('    🚀 Autonomous Edge Function Monitoring System'));
  console.log(chalk.gray('    Powered by AI • Multi-Region Testing • Real-Time Insights\n'));
}
