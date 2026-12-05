# One Egg, One Legendary Breakfast

[![make.fun · u-mfnakmal-one-egg-one-legendary-breakfast-92906f22](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/ichwann12/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/ichwann12/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

One egg, stretched by plain kitchen ingredients into a legendary breakfast:
a single egg poached in a tomato-and-pepper shakshuka in a small cast-iron
skillet, with crumbled feta, fresh herbs, a drizzle of olive oil and crusty
bread for dipping — photographed from above in warm morning light, steam
still rising.

## How it works

`main.ts` (Node 22, standard library only) decodes the finished breakfast
photograph shipped in this repository (`breakfast.png.b64`, 800x800 PNG),
validates it against the gate (whole PNG, at most 1 MiB, at most
1024x1024), and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png`. The output
is deterministic: both grader runs produce byte-identical files.

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
