// Send X to @hammsyyh_ — make.fun entry (Node 22, standard library only).
// The entry is the X post itself: a short video recommending people follow
// @hammsyyh_ for AI agents, Web3 and crypto insights. This program only copies
// POST.json from the repository root to the output directory, where the house
// gate reads the post's address. Nothing written here about the post is scored.

import { chmodSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
  chmodSync(join(OUTPUT_DIR, 'POST.json'), 0o644);
  // Fail loudly on a malformed POST.json instead of handing the gate a bad file.
  const post = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8'));
  if (typeof post.url !== 'string' || !post.url.startsWith('https://')) {
    throw new Error('POST.json has no https url field');
  }
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
