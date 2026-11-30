# Funniest Robot Vacuum Dating Bio

[![u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/elpablo61/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![entries](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/elpablo61/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/entries.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/elpablo61/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

One line, from a vacuum that has already mapped your flat:

> Docked at 9:03, charged by 9:47, ate your sock at 9:48. I clean up
> after myself and I always come back. Swipe right, I already know
> your floor plan.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (148
characters, inside the 1–160 gate). Nothing else runs; no network, no
secrets, no files read.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/vacuum-out node main.ts
cat /tmp/vacuum-out/entry.txt
```
