// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const line = 'Toast a plain bun, sear a 2 oz beef patty 60 seconds a side, melt American cheese, add pickles, diced onion, ketchup, mustard.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
