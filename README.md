# The Alarm Clock's Funniest Excuse

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![prize $2 winner-takes-all](https://img.shields.io/badge/prize-%242%20winner--takes--all-green)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![deadline 3 Dec 2026 19:50 WIB](https://img.shields.io/badge/deadline-3%20Dec%202026%2019%3A50%20WIB-orange)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [make.fun bounty "The Alarm Clock's Funniest Excuse"](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3): one line, spoken by the alarm clock itself — its excuse for letting its owner sleep in.

## The entry

> I went on strike — 6 a.m. is inhumane, and frankly, so are you.

63 characters, one line. The joke is a labour dispute, not another snooze-button gag: the clock went on strike, and the punch turns on the owner too.

## How it works

`main.ts` writes that single constant string to `/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR` when set), creating the output directory if needed. No network, no input, no randomness — two runs produce byte-identical output.

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"  # or /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
