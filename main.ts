// Entry program for the make.fun bounty "Get the most reposts and likes on
// make.fun's newest X posts" (makefun-x-reposts-02), Node 22, standard
// library only. Its whole job is to copy POSTS.json from the repository
// root to the output directory, where the grader reads it. The entry itself
// is the posts: twelve quote posts by @Grevellia1 on X, each quoting a
// different @makefunai pool post, each carrying make.fun and the play code
// makefun-crab-rose-pennant in its own words. The house reads the posts'
// likes, reposts and quotes from X; nothing this program writes about them
// is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  console.log(`POSTS.json copied from ${BOT_DIR} to ${OUTPUT_DIR}`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
