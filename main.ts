// The funniest one-line excuse for being late: toaster negotiations.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  'Sorry — I was on time until my toddler put my keys in the toaster',
  'and I had to negotiate their release without starting breakfast.',
];
const entry = parts.join(' ').trim();

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');
