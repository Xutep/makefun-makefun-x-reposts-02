// SPDX-License-Identifier: MIT
// makefun-x-reposts-02 entry program.
//
// The entry is a list of X posts, kept in POSTS.json at the repository root.
// This program's only job is to copy that list, unchanged, into the output
// directory the grader gives it, so the house can read the posts from there.
// It runs on Node 22, uses the standard library only, and needs no network.
//
// Usage:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader sets MAKEFUN_OUTPUT_DIR itself; locally it defaults to /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const SOURCE_NAME = "POSTS.json";
const MAX_POSTS = 15;

// An X status address, as X shows it: https://x.com/<handle>/status/<id>
// (twitter.com, www./mobile. prefixes and /i/web/status/<id> are read the
// same way by the house, but this entry writes the plain x.com form.)
const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/\s]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Validate the raw POSTS.json text and return its post list.
function validatePosts(raw: string): string[] {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    fail(`${SOURCE_NAME} is not valid JSON`);
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail(`${SOURCE_NAME} must be an object of the form {"posts": [...]}`);
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`${SOURCE_NAME} must hold a "posts" array`);
  }
  if (posts.length < 1 || posts.length > MAX_POSTS) {
    fail(`"posts" must name 1 to ${MAX_POSTS} posts, got ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || !STATUS_URL.test(post)) {
      fail(`not an X status address: ${JSON.stringify(post)}`);
    }
    if (seen.has(post)) {
      fail(`post named twice: ${post}`);
    }
    seen.add(post);
  }
  return posts as string[];
}

// Write the raw source text to the output directory and read it back to
// confirm the copy is byte for byte identical to the source. Returns the
// path that was written.
function writeOutput(raw: string, outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, SOURCE_NAME);
  writeFileSync(outPath, raw, "utf8");
  // Read back what was written and confirm it matches the source byte for byte.
  if (readFileSync(outPath, "utf8") !== raw) {
    fail(`output at ${outPath} does not match ${SOURCE_NAME}`);
  }
  return outPath;
}

function main(): void {
  const sourcePath = join(REPO_ROOT, SOURCE_NAME);
  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch {
    fail(`cannot read ${SOURCE_NAME} at ${sourcePath}`);
  }

  const posts = validatePosts(raw);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = writeOutput(raw, outDir);
  console.log(`main.ts: copied ${SOURCE_NAME} (${posts.length} post(s)) to ${outPath}`);
}

main();
