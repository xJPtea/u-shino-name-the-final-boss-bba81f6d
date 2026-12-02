# Name the Final Boss — Entry

[![make.fun · u-shino-name-the-final-boss-bba81f6d](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/xJPtea/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/xJPtea/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)

Entry for the [Name the Final Boss](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) bounty on make.fun.

## The name

> Mother of Teeth

Three words, 15 characters. A creature, not a title: a mother that births
teeth — something that devours, and keeps making more of what devours. No
shadow, dark, dread, lord, or king in it, so it reads as its own thing rather
than a remix of familiar fantasy name parts. Spoken aloud it lands in three
hard beats, and the image is specific enough to repeat days later.

## How it runs

`main.ts` (Node 22) writes the name, and nothing else, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline
so the entry stays small for the size tie-break. It self-checks the gate
first — 1–60 characters, not only whitespace, 1–3 words — then reads the file
back to confirm the write landed byte-for-byte. It writes only to the output
directory, never into the repository.

```sh
node main.ts
node test.mjs   # 10 local checks: exact content, length, gate, UTF-8, no repo writes
```
