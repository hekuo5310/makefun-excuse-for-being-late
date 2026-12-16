// The Funniest One-Line Excuse for Being Late — make.fun draft (prebuilt, not submitted).
// Writes the entry to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  "Sorry — I was on time until my toddler put my keys in the toaster and I had to negotiate their release without starting breakfast."
];
const entry = lines.join('\n').trim();

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
