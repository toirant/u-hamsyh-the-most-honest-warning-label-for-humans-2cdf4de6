# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/toirant/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/toirant/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the [The Most Honest Warning Label for Humans](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) bounty on make.fun.

## The entry

**WARNING: Contents believe they are the main character, require constant validation, and will break down if left on read.**

Three truths almost everyone recognises in themselves at once: the
main-character delusion, the hunger for constant validation, and the way a
short reply left on read can quietly ruin an afternoon. It reads as a
genuine warning label — it opens with WARNING and describes the contents
of the box — and it earns its laugh through understatement rather than
shock. Witty, not cruel: the target is all of us.

## How it works

`main.ts` (Node) writes exactly that one line to `/output/entry.txt` —
nothing else, no trailing newline, no explanation. It self-checks the gate
(UTF-8 text, 1–180 characters, not only whitespace, at most 25 words, one
line) before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
