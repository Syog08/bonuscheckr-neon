# Casino logos

Rules (head-of-design skill, Sergey OK 14 Dec 2026): official files only, from the casino's own website or an affiliate/press kit. Never from competitors or logo sites. Never recolour or redraw. Logos only for casinos we review. No file yet = initials tile (same size, see components/CasinoLogo.tsx).

| Casino | File | Source | Date |
|---|---|---|---|
| Stake | public/logos/stake.svg | stake.com header (stake-full svg asset) | 14 Dec 2026 |
| Shuffle | public/logos/shuffle.svg | shuffle.com/icons/logo.svg | 14 Dec 2026 |
| Duelbits | public/logos/duelbits.svg | duelbits.com header wordmark svg | 14 Dec 2026 |
| Cloudbet | public/logos/cloudbet.svg | cloudbet.com header mark svg (brand purple) | 14 Dec 2026 |
| BC.Game | none yet | site shows a Christmas logo (PNG). Retry after 10 Jan 2027 | |
| Wild.io | none yet | site shows a Christmas logo. Retry after 10 Jan 2027 | |

How to collect: open the casino home page in Chrome, read the header logo element (svg or img src) with the browser tool, save as SVG. Offer lines for lists live in lib/casino-brand.ts: update them when a review's terms change.

## Promo page screenshots (public/evidence)
- Taken 14 Dec 2026 in Chrome from each casino's own promotions page, cropped to remove account header and cookie banners, webp 1000px wide. Map lives in components/PromoEvidence.tsx.
- Refresh when a review's terms are re-checked; update the date in the map.
