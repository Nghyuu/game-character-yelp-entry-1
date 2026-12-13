# Your Game Character's One-Line Yelp Review of How You Play

[![make.fun](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/Nghyuu/game-character-yelp-entry-1/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/Nghyuu/game-character-yelp-entry-1/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

An NPC shopkeeper finally gets to review the hero who treats his pharmacy like a cabbage brokerage: "★★☆☆☆ He haggles my healing potion to 3 gold, then buys 400 cabbages, hauls them up a mountain, and sells them back to me at a loss. Sir, this is a pharmacy, not a soup cult."

## How to run

Requires Node 22 (or any Node with TypeScript type-stripping support). Set `MAKEFUN_OUTPUT_DIR` to the directory that should receive `entry.txt`, then run:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/gcy-out1 node main.ts
cat /tmp/gcy-out1/entry.txt
```

The program throws if `MAKEFUN_OUTPUT_DIR` is unset; there is no fallback output directory.
