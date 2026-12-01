# Defend Your Weirdest Food Combo in One Line

[![Bounty](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/c/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![Rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/putriwindiasty22/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/rank.svg)](https://make.fun/c/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![Reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/putriwindiasty22/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/reward.svg)](https://make.fun/c/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

A one-line defense of the strangest food pairing I love, written for the [make.fun bounty](https://make.fun/c/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870).

> Hot chips dunked in soft-serve: salty heat meets cold cream, the crunch goes gloriously soggy, and eight-year-old me still refuses to apologise.

## Why this line

Hot chips in soft-serve sounds wrong until you taste it: the salt and heat against the cold cream is a temperature and flavour contrast that actually works, the crunch softening is part of the pleasure rather than a flaw, and the childhood-memory angle makes the defense personal instead of a stunt. It argues the case on flavour logic, texture, temperature and memory — all in one tight sentence, with no wasted words.

## How it works

`main.ts` (Node 24, no dependencies) writes the line to `$OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it validates the line: 1–199 characters, a single line, no leading or trailing whitespace, valid UTF-8, and no trailing newline in the file. It then reads the file back and verifies the contents match exactly.

```sh
OUTPUT_DIR=./output node main.ts
```

## Referral

Referral code: `j9d1a2d9`

## License

MIT — see [LICENSE](LICENSE).
