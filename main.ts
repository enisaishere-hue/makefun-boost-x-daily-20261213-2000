// Boost-X Daily carrier for the 13 Dec 2026 edition (Node 22, standard library only, no network).
//
// The entry itself is a short list of X post addresses in POSTS.json: quote posts from one public
// account, each answering a different @makefunai pool post, each liked at the source. This program
// only has to hand that list over intact, so it reads POSTS.json, sanity-checks its shape, and
// writes the same bytes to the output directory. It prints one deterministic line either way and
// exits 0 on success, so two runs produce identical output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(sourceDir, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);

function isPostList(value: unknown): value is { posts: string[] } {
  if (typeof value !== 'object' || value === null) return false;
  const posts = (value as { posts?: unknown }).posts;
  return (
    Array.isArray(posts) &&
    posts.length >= 1 &&
    posts.length <= 4 &&
    posts.every(
      (p) => typeof p === 'string' && /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(p),
    )
  );
}

if (!isPostList(parsed)) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 x.com status addresses');
  process.exit(1);
}

const unique = new Set(parsed.posts);
if (unique.size !== parsed.posts.length) {
  console.error('POSTS.json names the same post twice');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`boost-x-daily-20261213-2000: handed over ${parsed.posts.length} post address(es)`);
