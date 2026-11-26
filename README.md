# NusaStat — Indonesia in Numbers

A national statistics site for Indonesia, built as plain static files
with no build step and no network requests. Every figure comes from
BPS — Statistics Indonesia, with its source and year on the page.

## What it is

Six sections, each reached by a link in the header:

- **Overview** — key figures (population, GDP, growth, inflation,
  unemployment, poverty), a chart switcher (population / GDP growth /
  inflation), the largest provinces, and the latest releases.
- **Population** — 281.6 million people at mid-2024, the census series
  1971–2024, age structure, and the largest provinces.
- **Economy** — GDP, growth and inflation charts, sectors (toggle between
  share of GDP and Rp trillion), and top export destinations.
- **People** — HDI, life expectancy, schooling, literacy, poverty and
  unemployment trends.
- **Regions** — all 38 provinces in a sortable, searchable table with an
  island-group filter and a CSV download.
- **About** — how the figures are compiled, and the source list.

Charts are hand-drawn SVG (no library), so the first load is small and
the site works fully offline. Layout is responsive down to phone size.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, copied unchanged from the kit).

## Screenshots

`shots.json` lists the four screenshots in `screenshots/` (cover first):

1. `1-overview.jpg` — overview, 1280×800
2. `2-economy.jpg` — economy page, 1280×800
3. `3-regions.jpg` — regions table, 1280×800
4. `4-overview-phone.jpg` — overview on a phone, 390×844

## Sources

All figures: BPS — Statistics Indonesia (Population Census, GDP and CPI
releases, Susenas, Sakernas, HDI release), 2020–2024. See the About page
for the full source list and method notes.

## License

MIT — see `LICENSE`.
