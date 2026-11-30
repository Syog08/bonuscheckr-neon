# Tech SEO audit: bonuscheckr.com, 30 Nov 2026

Read-only audit. Sources: live production fetches (sitemap, robots, 8 pages), Supabase `guides` / `casino_reviews`, repo code. Nothing changed.

## Top issues (priority order)

| # | Page(s) | Problem | Suggested fix | Effort |
|---|---------|---------|---------------|--------|
| 1 | /guides/follow-the-crowd-or-beat-the-book | "Related guides" shows 4 expired, **noindexed** Gap issues (#9 to #12). The primary_topic query (`lib/guides.ts` ~L102) filters `noindex=false`, but Gap expiry is computed in code, not stored, so the DB flag is still false. Link equity goes to pages we tell Google not to index. | Add `.not("slug","like","the-gap-issue-%")` to the primary_topic query too (the fallback query already has it), or filter rows with `isExpiredGapIssue`. | S |
| 2 | 11 guides incl. /guides/free-spins-vs-bonus-money | `<FAQBlock>` renders unconditionally: an empty "FAQ" H2 plus `{"@type":"FAQPage","mainEntity":[]}`. Invalid structured data (Search Console flags it) and a visible empty section. Affected: free-spins-vs-bonus-money, cashback-bonuses, good-vs-bad-bonuses, best-slots-for-bonus-wagering, how-to-cancel-casino-bonus, non-sticky-withdrawal-guide, bonus-time-limits, game-contribution-wagering, max-bet-restrictions, best-crypto-sportsbooks-world-cup-2026, follow-the-crowd-or-beat-the-book. | In `app/guides/[slug]/page.tsx` render `{guide.faq.length > 0 && <FAQBlock …/>}`. Then add `## FAQ` with `###` questions to the top-traffic ones (how-to-cancel, free-spins). | S (code), M (content) |
| 3 | All guides | Related-guides is not topical. 16 of 25 guides have a unique `primary_topic`, so the fallback (4 newest) runs: almost every guide links to the same 4 (deposit-match, rakeback-vs-cashback, real-money-vs-bonus-money-order, reload-bonus). Those 4 soak up site-wide links. Guides with GSC demand get none. | Normalise `primary_topic` into about 5 clusters (wagering, bonus types, terms/traps, withdrawals, predictions), or pick related guides by shared target keywords. | M |
| 4 | Orphan guides (no in-content link from any guide or review) | best-crypto-sportsbooks-world-cup-2026, cashback-bonuses, follow-the-crowd-or-beat-the-book, **free-spins-vs-bonus-money** (pos 6.2, has a CTR override), good-vs-bad-bonuses. Weakly linked (1 in-content link): casino-bonus-wagering-requirements (a money page), mastering-casino-bonus-expected-value-guide, best-slots-for-bonus-wagering. | Add 2 or 3 contextual links to each from relevant guides (e.g. free-spins from no-wagering, deposit-match, game-contribution; cashback from rakeback-vs-cashback). Fix #3 as well. | M |
| 5 | 6 of 7 review pages (all but wildio, which has an override) | DB meta titles are 66 to 72 chars and descriptions 180 to 199 chars, so Google truncates both. Seen live on /casinos/bcgame-monthly-deposit-bonus: title 69, description 180. | Rewrite in the DB: titles 60 or fewer (drop " \| BonusCheckr"), descriptions 150 to 158. Or add entries to `CASINO_SEO_OVERRIDES` and copy the winners back. | S |
| 6 | Home `/` | No canonical, no OG/Twitter tags, no JSON-LD. It is the only audited page without them. | Add `alternates.canonical: "/"` and openGraph in `app/page.tsx` metadata, plus `WebSite` + `Organization` JSON-LD. | S |
| 7 | Review H1s | The H1 is the verdict headline, without the brand or keyword. Wild.io: "Big Game Library, Harsh Bonus Math". BC.Game: "Good deal — high match percentages and real cash rewards, but the locked structu…" (a long sentence). Wild.io has 1,603 impressions at pos 21.6 for "wild.io casino review". | Make the H1 "{Casino} Review 2026: {bonus}" and move the verdict into a styled subheading. | S |
| 8 | Review pages to guides | Only 2 of 7 reviews link to any guide in their content (bonus-only-vs-deposit, no-kyc). Reviews are the pages with authority and links. | Add a "Terms explained" block per review linking to the matching guides (wagering, sticky, max bet, cashout cap). | M |
| 9 | Guide/review templates | DB `noindex` is honoured only by the sitemap. The guide page emits `robots` only for expired Gap issues, and the review page never does. Today no rows have noindex=true, so this is latent. If someone sets it later, the page stays indexable. | Emit `robots: {index:false, follow:true}` when `row.noindex` is true, in both `generateMetadata`s. | S |
| 10 | /sitemap.xml | Static hub URLs (/, /guides, /casinos) use `lastModified: new Date()`, so lastmod is always "now". Google learns to ignore lastmod across the whole sitemap. | Use the max `last_updated` of guides/reviews for the hubs, and a fixed date for the home page. | S |
| 11 | /predictions links | `BOOKS.rollbit` points to plain https://rollbit.com (TODO in `lib/predictions.ts`). /go/rollbit would send traffic without an affiliate tag. | Source an affiliate link or hide Rollbit CTAs. | S |

## 1. Sitemap vs DB
- Sitemap: 41 URLs (9 static, 25 guides, 7 reviews). HTTP 200, `application/xml`, production host.
- DB published + noindex=false: 37 guides (25 evergreen + 12 Gap issues) and 7 reviews.
- **Missing:** none. All 12 Gap issues are excluded on purpose (published 7 Jun to 17 Aug, older than the 14-day `GAP_ISSUE_INDEX_DAYS`), and their pages emit `noindex, follow`.
- **Extra:** none. All 7 reviews match.
- /predictions is not in the sitemap and serves `noindex, follow`. Consistent, so no action. /embed/bonus-calculator is not in the sitemap (correct).

## 2. robots.txt
`Allow: /`, `Disallow: /api/`, `Disallow: /go/`, sitemap declared. Sane. The `Host:` line is a non-standard Yandex directive that Google ignores. It is harmless and can be removed (`host` in `app/robots.ts`).

## 3. Page checks (live, 30 Nov)
| Page | HTTP | Title len | Desc len | Canonical | Robots | H1 | JSON-LD | Internal links (unique) |
|------|------|-----------|----------|-----------|--------|----|---------|-------------------------|
| / | 200 | 59 | 131 | **missing** | none (indexable) | 1 | **none** | 15 (12) |
| /guides/sticky-vs-non-sticky-bonuses | 200 | 55 (override) | 160 | self | none | 1 | Article, BreadcrumbList, FAQPage (5 Q) | 29 (19) |
| /guides/free-spins-vs-bonus-money | 200 | 56 (override) | 138 | self | none | 1 | Article, BreadcrumbList, **FAQPage (empty)** | 21 (16) |
| /guides/casino-bonus-wagering-requirements | 200 | 60 (override) | 150 | self | none | 1 | Article, BreadcrumbList, FAQPage (5 Q) | 33 (24) |
| /casinos/wildio-welcome-package | 200 | 61 (override) | 146 | self | none | 1 | Review+Rating, BreadcrumbList, FAQPage (5 Q) | 23 (17) + 2 /go/ |
| /casinos/bcgame-monthly-deposit-bonus | 200 | **69** | **180** | self | none | 1 | Review+Rating, BreadcrumbList, FAQPage (5 Q) | 20 (15) + 2 /go/ |
| /tools/bonus-calculator | 200 | 63 | 175 | self | none | 1 | WebApplication, BreadcrumbList, FAQPage (4 Q) | 19 (15) |

Overrides in `lib/seo-overrides.ts` are live on all 4 overridden pages. Minor: the calculator title (63) and description (175) are slightly long. No page has og:image.

## 4. Duplicate titles/descriptions (guides)
- No exact duplicate meta_title, meta_description or H1 among the published guides.
- All 12 Gap issues share the same title pattern and the same opening 60 characters of the description. This is acceptable because they are noindexed.
- No null or empty meta fields.
- Title length: sticky (68) and casino-bonus-wagering (81) are long in the DB but masked by overrides. Copy the override winners back into the DB.

## 5. Orphans
See issue #4. Method: searched published guide and review `content` for the string `/guides/<slug>`. Template links (home cards, calculator list, related module) are not counted. The home page links sticky, wagering, red-flags and EV. The calculator links 6 more guides.

## 6. /go/ links
- All 7 published reviews have an `affiliate_url`, so `/go/<slug>` resolves for every one.
- Live review pages each have 2 CTAs pointing at `/go/<own-slug>` with `rel="sponsored nofollow noopener"`. Correct.
- No `/go/` or raw casino URLs inside review content.
- `/go/` is disallowed in robots, and the route skips logging for prefetch requests.
- /predictions uses `/go/cloudbet`, `/go/stake` and `/go/bcgame`. All are valid BOOKS keys. Rollbit is the exception (see #11).
