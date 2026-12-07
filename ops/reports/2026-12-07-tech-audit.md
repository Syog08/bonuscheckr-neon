# Tech SEO audit: bonuscheckr.com, 7 Dec 2026

Read-only audit. Sources: live production fetches through the Vercel tool (sitemap, robots, 11 pages, 7 /go/ links), Supabase `guides` and `casino_reviews`, repo code, and the Ahrefs Site Audit email. Nothing was changed.

Overall: the site is healthy. No broken links, no missing sitemap URLs, no invalid structured data, and every page I checked returns 200. Most of last week's fixes are live. What is left is small: long review titles, weak internal links into the new rakeback calculator, and some old items from last week.

## Priority table

| # | Page | Problem | Fix | Effort |
|---|------|---------|-----|--------|
| 1 | /tools/rakeback-calculator | Only 4 pages link to it: the bonus calculator, rakeback-vs-cashback, cashback-bonuses and the Wild.io review. It is not in the header nav and not on the home page. 5 reviews talk about rakeback but do not link to it: BC.Game (its title even says "+ Rakeback"), Stake, Shuffle, Duelbits, Cloudbet. 8 more guides mention rakeback without a link (for example sticky-vs-non-sticky, wagering requirements, reload-bonus, no-wagering). | Add a contextual link in the BC.Game, Stake and Shuffle reviews first, then in reload-bonus and casino-bonus-wagering-requirements. Add a "Tools" link (or a second calculator link) to the header nav. | S |
| 2 | 4 reviews: bcgame, stake, cloudbet, shuffle | DB meta titles are still 66 to 69 characters, so Google cuts them off. Seen live: BC.Game 69 ("...Rakeback \| BonusCheckr"), Stake 68. The descriptions are now fine (144 to 159). Only Wild.io has an override (61). | Shorten the titles in the DB to 60 or fewer. Dropping " \| BonusCheckr" is enough for all four. | S |
| 3 | Review H1s (BC.Game, Stake, others) | The H1 is still the verdict sentence, with no brand or keyword. BC.Game: "Good deal, high match percentages and real cash rewards, but the locked structure demands patience". Stake: "Good value, no welcome bonus, but the ongoing rewards...". Wild.io: "Big Game Library, Harsh Bonus Math". (Carried over from last week, item 7.) | Make the H1 "{Casino} Review 2026: {bonus}" and show the verdict as a subheading. | S |
| 4 | /casinos/bcgame-monthly-deposit-bonus, /casinos/stake-welcome-bonus (and duelbits, roobet, shuffle) | Shown as "Updated 25 Apr 2026" and dateModified 25 Apr. Over 7 months old for live bonus terms. This is a freshness and trust signal, not a code bug. | Re-check terms on the casino sites and refresh, the same way Wild.io was refreshed on 4 Dec. Start with BC.Game and Stake. | M |
| 5 | /sitemap.xml | /, /guides and /casinos still use `lastModified: new Date()`, so lastmod is always "now" (7 Dec 08:29 today). Carried over from last week, item 10. | In `app/sitemap.ts` use the newest `last_updated` from guides or reviews for the hubs, and a fixed date for home. | S |
| 6 | 7 pages (Ahrefs) | Ahrefs warning "Page has only one dofollow incoming internal link": 7 pages. The dashboard needs Sergey's login to see which. Likely the weakly linked guides from last week (best-slots-for-bonus-wagering, mastering EV guide, follow-the-crowd, best-crypto-sportsbooks). | Sergey: open the Ahrefs issue and paste the 7 URLs into the backlog. Then add 2 contextual links to each. | S |
| 7 | Review template | DB `noindex` is still ignored on review pages (only the sitemap honours it). Guide pages only emit robots for expired Gap issues. Latent: no row has noindex=true today. Carried over, item 9. | Emit `robots: {index:false, follow:true}` when `row.noindex` is true in both `generateMetadata`s. | S |
| 8 | /predictions | `BOOKS.rollbit` still points to plain https://rollbit.com with a TODO. Carried over, item 11. | Get an affiliate link or hide Rollbit CTAs. | S |
| 9 | Site wide | Ahrefs notice: 32 changed pages not submitted to IndexNow. Bing and Yandex only, not Google. | Optional: add an IndexNow ping on publish. Low value. | M |

## 1. Sitemap vs DB
- Sitemap: 42 URLs (10 static incl. both tools, 25 guides, 7 reviews). HTTP 200, `application/xml`.
- DB published and noindex=false: 37 guides (25 evergreen plus 12 Gap issues) and 7 reviews.
- Missing: none. The 12 Gap issues are left out on purpose (expired, served noindex,follow).
- Extra: none.
- /tools/rakeback-calculator is in the sitemap (lastmod 2 Dec). Good.
- Wild.io lastmod is 4 Dec, matching the refresh. Good.

## 2. robots.txt
Unchanged and fine: `Allow: /`, `Disallow: /api/`, `Disallow: /go/`, sitemap declared. The `Host:` line is harmless and can be removed.

## 3. Page checks (live, 7 Dec)

| Page | HTTP | Title | Desc | Canonical | JSON-LD |
|------|------|-------|------|-----------|---------|
| / | 200 | 59 | 131 | self | Organization, WebSite |
| /guides/sticky-vs-non-sticky-bonuses | 200 | 55 | 160 | self | Article, Breadcrumb, FAQPage (5 Q) |
| /guides/free-spins-vs-bonus-money | 200 | 59 | 149 | self | Article, Breadcrumb (no FAQ, correct) |
| /guides/rakeback-vs-cashback | 200 | 55 | 143 | self | Article, Breadcrumb, FAQPage (4 Q) |
| /guides/cashback-bonuses | 200 | 47 | 126 | self | Article, Breadcrumb (no FAQ, correct) |
| /guides/how-to-cancel-casino-bonus | 200 | 60 | 157 | self | Article, Breadcrumb (no FAQ, correct) |
| /casinos/wildio-welcome-package | 200 | 61 | 146 | self | Review (6.4), Breadcrumb, FAQPage (6 Q) |
| /casinos/bcgame-monthly-deposit-bonus | 200 | **69** | 156 | self | Review (7.8), Breadcrumb, FAQPage (5 Q) |
| /casinos/stake-welcome-bonus | 200 | **68** | 153 | self | Review (7.9), Breadcrumb, FAQPage (5 Q) |
| /tools/bonus-calculator | 200 | 63 | 143 | self | WebApplication, Breadcrumb, FAQPage (4 Q) |
| /tools/rakeback-calculator | 200 | 58 | 151 | self | WebApplication, Breadcrumb, FAQPage (6 Q) |

- All JSON-LD blocks parse. No empty FAQPage anywhere (last week's fix is live).
- Every page has one H1, og:image and no robots meta (indexable).
- Minor: the sticky guide description is 160 and the bonus calculator title is 63. Fine to leave.
- Wild.io shows "Updated 4 Dec 2026" live, so the hourly revalidate (PR #47) works. Pages with little traffic are served STALE on the first hit and then rebuilt. That is normal ISR.

## 4. Internal links
- I found no broken internal links. Every link on the 11 pages goes to a URL in the sitemap, to a hub, or to /go/.
- No related-guides links go to noindexed Gap issues any more (last week's fix is live).
- Links into /tools/rakeback-calculator: see item 1.

## 5. /go/ links
All 7 published reviews return **302** to their affiliate host, with `cache-control: no-store` and `x-robots-tag: noindex, nofollow`. Each one was fetched once (these clicks will show as is_bot, as expected). On review pages, the CTAs use `rel="sponsored nofollow noopener"`. This is expected.

## 6. Expected and fine
- 13 noindex,follow pages (12 expired Gap issues plus /predictions). Ahrefs counts exactly 13.
- 7 reviews with nofollow internal /go/ links. Ahrefs counts exactly 7.

## Ahrefs Site Audit email
One email, 1 Dec 2026 (crawl of 1 Dec, before the rakeback calculator went live). 58 internal URLs crawled.
- Health Score **98** (+1). Errors **2**, Warnings 54 (+5), Notices 53 (+26).
- New items: Noindex page 13 and Noindex follow 13 (expected). "Indexable page became non-indexable" 13 (the same Gap issues and /predictions, expected). Changed pages not submitted to IndexNow 32 (notice). Title changed 9, meta description changed 8, H1 changed 2, word count changed 3 (all from last week's fixes). Only one dofollow incoming internal link: 7 (see item 6). Nofollow outgoing internal links: 7 (expected).
- The email does not name the 2 errors. Sergey needs to check them in the Ahrefs dashboard.
