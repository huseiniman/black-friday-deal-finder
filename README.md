# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/huseiniman/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/huseiniman/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound: 49 verified Black Friday deals from 11 US stores. Every price was checked at the store, each deal carries a GENUINE / GOOD / WEAK verdict, and every "buy" button goes to the store's own product or search page — never a roundup. Search, filter by category, store and discount size, and sort, all in plain static files that work fully offline.

## Run it

```sh
# Preview the site (plain static files, no build step needed)
python3 -m http.server 8080 --directory app
# then open http://localhost:8080 — or just open app/index.html in any browser

# Build the submission output (app/ + screenshots/ + dossier.json)
MAKEFUN_OUTPUT_DIR=/tmp/bf-out node main.ts
```

## How it works

- `app/data.js` — the 49 deals: product, store, real store link, sale price, usual price, discount, verdict, check time, price source, and a short note on why the deal is real.
- `app/main.js` — search, category/store/discount filters, sorting, and the detail dialog. Vanilla JS, zero network requests.
- `app/style.css` — the DealHound look: warm paper background, charcoal header, amber accents.
- `app/index.html` — header, live stats, controls, deal grid, and a "How we check prices" section.
- `main.ts` — copies `app/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR` and writes `dossier.json` (schema `makefun/dossier/v1`) with the kit's `buildDossier`.

## Verification

Prices were gathered and verified on the morning of 28 Nov 2026, finalised at 08:00 WIB. Deals with inflated "was" prices or out-of-stock items were dropped (one LEGO set was removed for being out of stock). 23 of the 49 deals link straight to the store's product page; the other 26 link to the store's own search page for the product. Each card shows its own check time, and the detail view links the price source for that deal.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wcs2vgwa&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
