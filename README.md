# One Day in the News — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/hong1231239/makefun-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/hong1231239/makefun-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A newspaper front page summing up the world news of Friday 4 December 2026,
drawn programmatically and shipped as a single image. `main.ts` copies
`entry.png` to `/output/entry.png`.

**Stories on the page** (all reported on 4 December 2026):

1. **Strait of Hormuz (lead)** — Iran's Revolutionary Guards say three oil
   tankers caught fire after striking naval mines overnight; two more tankers
   turned back, and US forces destroyed an Iranian sea drone laying mines.
   (Reuters, AP)
2. **Sarov, Russia** — an explosion and fire at the Federal Nuclear Centre,
   Russia's main nuclear arms research centre, killed five staff; officials
   say radiation levels are normal. (AP, Reuters)
3. **Europe** — London and Paris denounce a Kremlin-circulated transcript of
   a purported call between Britain's PM and France's president as fake.
   (AP, Reuters)
4. **Tech & trade** — TSMC pledges another $100bn for US chips, taking its
   planned US investment to $365bn. (Reuters)
5. **Asia** — Kim Jong Un wraps his first state visit to China, travelling
   by armoured train for three days of pomp in Beijing. (Reuters)
6. **United States** — the economy shed 6,000 jobs in November while
   unemployment eased to 4.0%. (BLS / Reuters)
7. **Also:** Edmundo González returns to Venezuela after exile; Papua unrest
   death toll rises to 62; Houthi strike on a Saudi base kills Syria's navy
   chief.

Built with the make.fun news-image kit. Entry image: 1024×1024 PNG,
124,676 bytes. The drawing script (`draw.py`, kept beside the repo) renders
it deterministically with Pillow from the DejaVu fonts.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs write byte-identical files.

## Verification

The entry was checked by running it twice into separate output folders and
comparing the two outputs byte for byte; they matched. The picture is a
single square PNG, well inside the size cap, and the page was eyeballed for
overflowing or overlapping text before submitting.
