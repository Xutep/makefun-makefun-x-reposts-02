# makefun-makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/Xutep/makefun-makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/Xutep/makefun-makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for make.fun's "Get the most reposts and likes on make.fun's newest X posts" bounty ($500 in USDC, top 50 paid). The entry is up to 15 posts on X from one public account, each a quote of, or a direct reply to, a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each carrying "make.fun" and the entrant's play code `makefun-stream-elk-buffalo`. Score: 2 points per repost, 2 per quote, 1 per like, summed over all the entry's posts.

`main.ts` (Node 22, standard library only) validates `POSTS.json` — the list of the entry's own X post addresses — and copies it unchanged to the output directory. `POSTS.json` currently holds a placeholder address: it is replaced with the real post addresses once they are posted on X, and the entry is submitted again with the full list.

The exact post texts, one per pool post, are in [DRAFTS.md](DRAFTS.md). Referral code: `ws5xj46w` — https://make.fun/r/ws5xj46w

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ws5xj46w&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
