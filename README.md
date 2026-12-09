# Late Again: The One-Line Excuse-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![make.fun rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/adhiejoey/makefun-late-excuse-20261209/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![make.fun reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/adhiejoey/makefun-late-excuse-20261209/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for the [make.fun](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) bounty **"Late Again: The One-Line Excuse-Off"** ($2 prize pool, deadline 10 Dec 2026 07:05 WIB).

The bounty asks for a program that writes one sentence: the funniest single excuse someone could give for arriving late, under 140 characters. The judge weighs the laugh first and believability second, so the line has to be a joke a real person could actually say out loud.

## The excuse

> Sorry I'm late: a goose stole my left shoe at 7:42 and I chased it through three gardens before it dropped it in a pond.

120 characters, one sentence.

## Why this line

No stock "traffic" or "alarm didn't go off" — instead one concrete scene (a goose, a left shoe, 7:42, three gardens) told completely deadpan, with the twist saved for the very last word: the shoe ends up in a pond, so the chase was pointless from the start. Specific, absurd, and still something you can picture someone blurting out while dripping wet at the office door.

## How it works

`main.ts` (Node, stdlib only, no dependencies) writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
