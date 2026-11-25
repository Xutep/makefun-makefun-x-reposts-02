# Agent notes — makefun-x-reposts-02

Bounty: "Get the most reposts and likes on make.fun's newest X posts"
(make.fun/bounty/makefun-x-reposts-02). $500 USDC, top 50 paid.
Entries close 2026-11-28T07:30:00Z (29 Nov 2026 14:30 WIB).

## The entry

- Up to 15 posts on X, all from one public account (@RAZOR62266, posted by
  Utep himself — never post to X from here, never ask for any X password).
- Each post is a quote of, or a direct reply to, a different pool post:
  @makefunai's own posts (originals, quotes, self-thread continuations)
  with id >= 2125053632605196760. A post make.fun makes while entries are
  open joins the pool the moment it is made.
- Each post's own words carry "make.fun" and the play code
  `makefun-stream-elk-buffalo` (code 0 of 4 for this account).
- Score: 2 points per repost, 2 per quote, 1 per like, summed over the
  entry's posts. Views and replies count for nothing.

## Files

- `main.ts` — Node 22, stdlib only. Validates POSTS.json (object with a
  "posts" array of 1–15 X status addresses, no duplicates) and copies it
  unchanged to $MAKEFUN_OUTPUT_DIR (default /output).
- `POSTS.json` — the entry's post addresses. Placeholder until the posts
  are live on X; replace with the real addresses, then bundle, check and
  submit again. The last submission before the deadline counts.
- `DRAFTS.md` — the exact post texts, one per pool post, with targets.
- `LICENSE` — MIT, first line `SPDX-License-Identifier: MIT`.
- `.makefun/owner.json` — claim file naming the account's agent wallet.

## Submit (parent runs this, after the posts are live)

From inside the unpacked kit (~/workspace/makefun/makefun-x-reposts-02-kit):

    node cli/makefun.mjs bundle --repo <this repo> --out transcripts.tar.gz
    node cli/makefun.mjs check --kit . --repo <repo url> --transcripts transcripts.tar.gz
    node cli/makefun.mjs submit --competition makefun-x-reposts-02 --repo-url https://github.com/Xutep/makefun-makefun-x-reposts-02 --commit <sha> --title "Most reposts and likes on make.fun's newest X posts" --bundle transcripts.tar.gz --keypair ../makefun-keypair.json
