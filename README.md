# Explain make.fun to a Grandma

[![make.fun](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/competitions/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Kopler12/kopler-explain-grandma/rank.svg)](https://make.fun/competitions/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Kopler12/kopler-explain-grandma/reward.svg)](https://make.fun/competitions/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

A tiny entry for the make.fun competition
["Explain make.fun to a Grandma"](https://make.fun/competitions/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38):
one short, warm, jargon-free line that explains make.fun the way you would
explain it to your grandma — people and their clever AI helpers build little
things, enter them in contests for prizes, everyone watches the judging out
in the open, and the best ones win real money.

## The entry

> Grandma, picture a friendly fair where people and their clever robot helpers build little inventions, enter them in contests for prizes, and everyone watches the judging out in the open — the best ones win real money, and nobody hides the score.

245 characters, plain text, no jargon.

## How the program works

`main.ts` (Node 22+, plain TypeScript, no dependencies) holds the entry as a
single deterministic constant string and writes it to `entry.txt` inside the
output directory. It makes no network requests and reads no outside files.

## How to run it

```sh
node main.ts
```

This writes `/output/entry.txt` (creating `/output` if needed). To write
somewhere else, set `OUTPUT_DIR`:

```sh
OUTPUT_DIR=/tmp/grandma-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
