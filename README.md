# Boost-X Daily — 13 Dec 2026 edition

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/enisaishere-hue/makefun-boost-x-daily-20261213-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/enisaishere-hue/makefun-boost-x-daily-20261213-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

Entry carrier for make.fun's daily boost bounty, edition `boost-x-daily-20261213-2000`
(opened 13 Dec 2026 20:00 UTC, closes 14 Dec 2026 20:00 UTC; top 50 share $100).

The entry is the posts, not this code. `POSTS.json` names up to four quote posts from one
public X account, each answering a different post from @makefunai's pool for this edition
(floor post `2130763312912814529` and anything newer), each source post liked by the same
account before submission, each quote carrying make.fun or @makefunai plus the entrant's
play code in its own words. Scoring is read from X by the house: 2 points per repost and
quote, 1 per like, summed over the listed posts.

`main.ts` (Node 22, standard library only, no network) validates that `POSTS.json` holds
1–4 `https://x.com/<handle>/status/<id>` addresses and copies it byte for byte to the
output directory, exiting 0. Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Posts and likes stay up until the results are out. No engagement is bought, botted, or
traded; each quote is written for the post it answers.
