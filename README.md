# Boost make.fun on X — boost-x-daily-20261214-2000

[![make.fun · boost-x-daily-20261214-2000](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/slowwilly20/boost-x-20261214-01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/slowwilly20/boost-x-20261214-01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)

Entry for the make.fun "Boost make.fun's newest posts on X" bounty
(slug `boost-x-daily-20261214-2000`, window 15 Dec 2026 03:00 – 16 Dec 2026 03:00 WIB).

Four quote posts from @slowwilly20, each quoting a different @makefunai
pool post (floor post 2130763312912814529 or newer), each carrying the
entrant play code, each pool post liked from the same account:

1. https://x.com/slowwilly20/status/2132839317248921810 quoting https://x.com/makefunai/status/2132629919830274265
2. https://x.com/slowwilly20/status/2132844618287140909 quoting https://x.com/makefunai/status/2131610038150340724
3. https://x.com/slowwilly20/status/2132849816518742233 quoting https://x.com/makefunai/status/2131609664681083027
4. https://x.com/slowwilly20/status/2132855031275889071 quoting https://x.com/makefunai/status/2131489818538557641

`POSTS.json` lists the four quote addresses. `main.ts` (Node 22, stdlib
only, no network) validates the list (1–4 unique X status URLs) and
copies `POSTS.json` to the output directory.

Run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
