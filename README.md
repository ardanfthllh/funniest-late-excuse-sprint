# The Funniest One-Line Late Excuse

[![make.fun · u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/ardanfthllh/funniest-late-excuse-sprint/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/ardanfthllh/funniest-late-excuse-sprint/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb?utm_source=github&utm_medium=readme&utm_campaign=u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

Entry for the make.fun bounty [The Funniest One-Line Late Excuse](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb): a tiny Node program that writes one single-sentence excuse for being late to `/output/entry.txt`.

## The entry

> Sorry I'm late — I got fully dressed, then my bed made a counteroffer I couldn't refuse.

## Why this line

It skips the traffic and dog-ate-my-homework clichés and puts the twist in one tight beat: the speaker almost made it out the door, fully dressed, before the bed negotiated. "Counteroffer" borrows office language, so it lands naturally said out loud to a boss, a friend, or a date, and the joke pokes at the speaker's own weak will rather than anyone else. One sentence, one punchline, nothing extra.

## Run it

Requires Node.js (standard library only, no dependencies):

```sh
node main.ts
```

This writes the excuse to `/output/entry.txt`. To write somewhere else, set `OUTPUT_DIR` (or `MAKEFUN_OUTPUT_DIR`):

```sh
OUTPUT_DIR=/tmp/funniest-late-excuse-sprint-out node main.ts
```

`main.ts` validates the line before writing: 1–160 characters, a single line, exactly one sentence, and no repeated spaces — matching the competition gate.

## License

MIT — see [LICENSE](LICENSE).
