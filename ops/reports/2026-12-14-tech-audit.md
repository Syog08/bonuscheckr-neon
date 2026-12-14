# Tech SEO audit: bonuscheckr.com, 14 Dec 2026

Read-only audit. Focus: what changed since the full audit of 13 Dec and PR #78 (noindex keeps pages live) and PR #79 (predictions and World Cup pages removed with redirects). Sources: live fetches through the Vercel tool, Supabase `guides` and `casino_reviews`, repo code, and the Ahrefs Site Audit email of 8 Dec. Nothing was changed.

Overall: PR #78 and #79 work as planned. Sitemap is clean, redirects land on the right pages, Roobet is noindex,follow. One real regression: the /guides hub is a stale static page and still links to the 12 removed Gap issues.

## Summary table (live, 14 Dec)

| Page | HTTP | Canonical | Robots | Title | Desc | H1 |
|------|------|-----------|--------|-------|------|----|
| / | 200 | self | none | 59 | 131 | 1 |
| /casinos | 200 | self | none | 62 | 123 | 1 |
| /guides | 200 | self | none | 63 | 128 | 1 |
| /bonus-changes | 200 | self | none | 61 | **164** | 1 |
| /guides/casino-bonus-wagering-requirements | 200 | self | none | 60 | 150 | 1 |
| /guides/sticky-vs-non-sticky-bonuses | 200 | self | none | 55 | 160 | 1 |
| /guides/good-vs-bad-bonuses | 200 | self | none | 54 | 148 | 1 |
| /guides/max-bet-restrictions | 200 | self | none | 50 | **111** | 1 |
| /guides/bonus-only-vs-deposit-bonus-wagering | 200 | self | none | 48 | 132 | 1 |
| /casinos/shuffle-welcome-bonus | 200 | self | none | 60 | 159 | 1 |
| /casinos/stake-welcome-bonus | 200 | self | none | 53 | 153 | 1 |
| /casinos/roobet-drops-wins-bonus | 200 | self | noindex, follow (expected) | 56 | 144 | 1 |

All JSON-LD present: guides have Article + Breadcrumb (+ FAQPage where they have FAQs), reviews have Review + Breadcrumb + FAQPage.

### Removed URLs (PR #79)

| Old URL | Lands on | Verdict |
|---------|----------|---------|
| /predictions | / (200) | OK |
| /guides/the-gap-issue-1 | /guides (200) | OK |
| /guides/best-crypto-sportsbooks-world-cup-2026 | /casinos/cloudbet-welcome-package (200) | OK, sensible |
| /guides/follow-the-crowd-or-beat-the-book | /casinos/cloudbet-welcome-package (200) | OK, sensible |

The Vercel tool follows same-origin redirects, so it shows the landing page, not the code. `next.config.js` uses `permanent: true`, which Next.js serves as **308**, not 301. Google treats 308 the same as 301, so no action needed.

### Sitemap

41 URLs: 11 static, 23 guides, 6 reviews. This matches the DB exactly (23 published guides, 6 published reviews with noindex=false). No noindex URL, no redirected URL, no /predictions, no Gap issues. Roobet is correctly left out. Hub lastmod now uses the newest content date (13 Dec), so last week's "lastmod is always now" item is fixed.

## Issues

| # | Severity | Page | Problem | Fix |
|---|----------|------|---------|-----|
| 1 | **High** | /guides | The hub still lists 12 links to /guides/the-gap-issue-1 to 12. Those now redirect back to /guides, so crawlers loop and Ahrefs will flag 12 redirected internal links. Cause: `app/guides/page.tsx` has no `revalidate`, so it is a static page built at deploy time (cache age about 22 h) and it does not see that the rows were deleted from the DB afterwards. | Redeploy now (quick fix). Then add `export const revalidate = 3600` to `app/guides/page.tsx` so future DB changes flow through. |
| 2 | Medium | 3 guides | Live meta descriptions too short: max-bet-restrictions 111, best-slots-for-bonus-wagering 114 (title 61), mastering-casino-bonus-expected-value-guide 116. | Rewrite to 140 to 155 in the DB; trim best-slots title to 60. |
| 3 | Medium (latent) | 2 guides | DB meta titles too long: casino-bonus-wagering-requirements 81, sticky-vs-non-sticky-bonuses 68. Live is fine only because `lib/seo-overrides.ts` overrides them. If an override is removed, the long title goes live. | Copy the override titles and descriptions into the DB (the file says to do this for winners). |
| 4 | Low | /bonus-changes, /casinos, /guides | Desc 164 on /bonus-changes (cut off). Titles 62 and 63 on /casinos and /guides. | Trim the /bonus-changes description to 155. Hub titles: drop " \| BonusCheckr" or leave. |
| 5 | Low | Ahrefs (8 Dec crawl) | New: "Article page missing Article schema" 8 URLs, "Article page missing machine-readable dates" 1 URL. Likely the reviews (they use Review schema, not Article) and one hub. Email does not list the URLs. | Sergey: open the two issues in Ahrefs and paste the URLs. If they are reviews, no action needed. |
| 6 | Low | Ahrefs | "Page has only one dofollow incoming internal link": 9 (+2 since last week). Carried over. | Same as last week: get the URL list from the dashboard, add 2 contextual links each. |
| 7 | Info | /guides/sticky-vs-non-sticky-bonuses | Links to the Roobet review, which is noindex,follow. Not harmful. | Leave until Roobet is refreshed or decided. |

Fixed since last week: review H1s are now "{Casino} Bonus Review" (no more verdict sentence); BC.Game and Stake titles are 54 and 53; DB noindex is honoured on reviews (Roobet); the Rollbit item on /predictions is gone with the page.

## DB checks (Supabase, published rows)

- Meta title over 60: guides casino-bonus-wagering-requirements 81, sticky-vs-non-sticky-bonuses 68 (both overridden live), best-slots-for-bonus-wagering 61. All reviews 60 or less.
- Meta description outside 120 to 160: max-bet-restrictions 111, best-slots-for-bonus-wagering 114, mastering-casino-bonus-expected-value-guide 116. All reviews in range.
- Reviews with last_updated older than 90 days: only roobet-drops-wins-bonus (25 Apr), which is noindex as planned. All other reviews were updated 7 to 13 Dec.

## Ahrefs Site Audit email

One email, 8 Dec 2026 (crawl of 8 Dec, before the 13 Dec changes). 58 internal URLs.
- Health Score **100** (+2). Errors **0** (down 2). Warnings 16 (down 38). Notices 43 (down 10).
- New: Article page missing Article schema 8, Article page missing machine-readable dates 1. Meta description changed 13 (from our edits). Only one dofollow incoming internal link 9 (+2).
- Next week's crawl will show the 13 Dec changes: expect "3XX redirect" and "Indexable page became non-indexable" (Roobet) items. The redirects are expected; the 12 Gap links on /guides will show as "internal links to redirect" until item 1 is fixed.

## Recommended backlog rows (score = I x C / E)

| Action | Type | I | C | E | Score |
|---|---|---|---|---|---|
| Redeploy and add `revalidate = 3600` to app/guides/page.tsx so /guides stops linking to the 12 removed Gap issues | Tech fix | 4 | 5 | 1 | 20 |
| Rewrite short meta descriptions (max-bet 111, best-slots 114, mastering-EV 116) and trim best-slots title to 60 | On-page | 2 | 3 | 1 | 6 |
| Copy seo-overrides titles and descriptions into the DB for wagering-requirements and sticky guides (DB titles 81 and 68) | Hygiene | 2 | 4 | 1 | 8 |
| Trim /bonus-changes meta description to 155 | On-page | 1 | 3 | 1 | 3 |
| Sergey: paste the Ahrefs URL lists for "missing Article schema" (8) and "one dofollow incoming link" (9) | Data | 2 | 3 | 1 | 6 |
