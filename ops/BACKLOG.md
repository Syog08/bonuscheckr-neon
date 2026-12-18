# Backlog (re-score every run; top = next)

| # | Action | Type | I | C | E | Score | Status |
|---|---|---|---|---|---|---|---|
| 1 | "non sticky bonus" query: 1,356 impr, 0 clicks. Match intent on sticky-vs-non-sticky (definition in first 50 words, title/meta) | CTR fix | 4 | 4 | 1 | 16 | done 26 Nov (quick answer box; title was already fixed) |
| 2 | Internal links: link the 4 new mechanics guides (26 Nov) from older high-impression guides | links | 3 | 4 | 1 | 12 | done 26 Nov (4 old guides link to the 4 new ones) |
| 3 | Predictions page stale since 17 Aug: hide from main menu (asked Sergey, recommended) | tech | 2 | 4 | 1 | 8 | waiting on Sergey |
| 4 | Per-casino crypto bonus analyser page template (Stake first: terms, EV, wagering math, verdict) | new page | 5 | 3 | 3 | 5 | todo |
| 5 | Refresh 7 casino reviews (all from Apr/May 2026): verify current terms, add "last checked" date | refresh | 3 | 4 | 3 | 4 | todo |
| 6 | New guide: "wagering requirement calculator" landing intent (tool exists at /tools/bonus-calculator) | new page | 4 | 3 | 2 | 6 | todo |
| 7 | Find cause of Gap weekly cron dying 17 Aug (/api/gap-scan) or retire it | tech | 2 | 2 | 3 | 1.3 | done 27 Nov: retired (Sergey's call) |
| 8 | Weekly: draft 2 forum/outreach posts for Sergey from backlink-outreach.md | off-site draft | 4 | 3 | 1 | 12 | weekly (Thu) |

| 9 | Meta title/description length audit (titles over 60, descriptions over 160) | on-page | 2 | 4 | 1 | 8 | done 27 Nov (3 guides). Re-run monthly. |

| 10 | New guide "What is casino rakeback" + rakeback calculator (110 + 70/mo, KD 25/12, no casino maths page in top 10) | new page | 4 | 4 | 3 | 5.3 | done 2 Dec as /tools/rakeback-calculator (covers what is rakeback + calculator; existing rakeback-vs-cashback guide kept to avoid overlap) |
| 11 | Wild.io review refresh: "wild io casino" 1,600/mo, we are pos 15 to 27; H1 with brand, current 40x terms, value per deposit tier | refresh | 4 | 3 | 2 | 6 | done 3 Dec |
| 12 | Orphan guides: link free-spins-vs-bonus-money, cashback-bonuses, good-vs-bad-bonuses from related guides; more links to wagering-requirements | links | 3 | 4 | 1 | 12 | done 1 Dec (10 guides: Read next added or extended; wagering guide now linked from 7) |
| 13 | Review meta too long on 6 of 7 reviews (titles 66 to 72, descriptions 180 to 199) | on-page | 3 | 4 | 1 | 12 | done 1 Dec (DB) |
| 14 | Related guides show expired Gap issues (noindexed) on follow-the-crowd page; exclude Gap issues in lib/guides.ts | tech | 2 | 5 | 1 | 10 | done 1 Dec |
| 15 | Home page: add canonical, OG tags, Organization/WebSite JSON-LD | tech | 2 | 4 | 1 | 8 | done 1 Dec |
| 16 | Calculator upgrade: expected loss + net bonus value + sticky/non-sticky (competitor gap: no tool shows value) | tool | 5 | 3 | 3 | 5 | todo |
| 17 | Empty FAQ block / empty FAQPage schema on 11 guides | tech | 2 | 5 | 1 | 10 | done 30 Nov |
| 18 | Flag no-referrer /go/ clicks on old short slugs as likely bots (is_bot), so affiliate click numbers are real | tech | 2 | 5 | 1 | 10 | done 4 Dec (PR #49) |
| 19 | Wild.io review: add a withdrawals section (methods, limits, speed, KYC), verified on wild.io | refresh | 3 | 3 | 2 | 5 | done 4 Dec |
| 20 | Free-spins quick win: "what are free spins in casinos" 175 impr at pos 4.2, 0 clicks. Answer-first box + title match on the free-spins guide | CTR fix | 3 | 4 | 1 | 12 | already done 30 Nov to 1 Dec (title, meta, quick answer); recheck 14 Dec |
| 21 | Rakeback calculator: casino presets (Stake, BC.Game, Cloudbet, Shuffle, Wild.io) + bonus+rakeback EV. VIP-Grinders launched a rival calculator 30 Nov | tool | 4 | 3 | 2 | 6 | todo |
| 22 | Rakeback calculator inlinks (only 4) and review meta titles over 60 (" | BonusCheckr") | links/on-page | 2 | 5 | 1 | 10 | done 7 Dec (5 review links, 5 titles trimmed) |
| 23 | Remove /go/ affiliate buttons from the stale /predictions archive (bot clicks, old odds); also Rollbit link there is untagged | tech | 2 | 4 | 1 | 8 | done 8 Dec (PR #53) |
| 24 | Review H1s are verdict sentences; put the brand + "bonus review" in H1, keep verdict as subtitle | on-page | 3 | 3 | 1 | 9 | done 9 Dec (PR #55) |
| 25 | Sitemap lastmod is always "now"; use real updated dates | tech | 2 | 4 | 1 | 8 | done 8 Dec (PR #53) |
| 26 | how-to-cancel guide regression (pos 11.3 to 26.7): check intent and freshness | refresh | 3 | 3 | 2 | 4.5 | done 9 Dec: cause = Google Nov 2026 core update (10 to 24 Nov), site-wide pos 13 to 22. Added quick answer, 5-casino forfeit table from live terms, FAQ; fixed wrong Shuffle/Wild.io facts in reviews + sticky guide (supabase/content/2026-12-09-core-update-fixes.sql). Recheck GSC 23 Dec |

| 28 | Fact-consistency sweep: compare every guide's casino claims with the review terms_data (Shuffle, Wild.io, Duelbits contradictions found 9 Dec) | quality | 4 | 4 | 2 | 8 | in progress. 11 Dec: bonus-only-vs-deposit guide no longer claims Stake/Cloudbet apply bonus-only wagering on a match (they have no match). 16 Dec: sticky guide Duelbits row now says the offer is not on its public promo pages (checked 16 Dec), min deposit "Not stated". Open: good-vs-bad and wagering guides still describe the 500 spins |
| 27 | Burst clicks with a referer (3+ clicks on /go/ within 60s from different countries) still look like bots. Flag them in reporting (SQL rule) or mark is_bot in /go/ | tech | 2 | 4 | 1 | 8 | done 11 Dec as a reporting SQL rule (PLAYBOOK Known context). DB trigger drafted, waits for a person to approve the migration |
| 29 | Page-level GSC data: gsc_daily drops anonymised queries; store date+page totals | tech | 3 | 5 | 1 | 15 | done 10 Dec (PR #60, table gsc_pages) |
| 30 | /guides hub linked the 12 removed Gap issues (static page, no revalidate) | tech | 4 | 5 | 1 | 20 | done 14 Dec (revalidate 3600, title trimmed) |
| 31 | Short meta descriptions (max-bet 111, best-slots 114, EV 116), best-slots title 61 | on-page | 2 | 3 | 1 | 6 | done 14 Dec (DB) |
| 32 | Free-spins quick win still 0 clicks (247 impr, pos 4.9, 14d): title test "What Are Free Spins in Casinos? Real Value vs Bonus Cash" | CTR fix | 3 | 3 | 1 | 9 | done 14 Dec (override + DB). Recheck 28 Dec |
| 33 | Duelbits was hacked (~$7M, 24 Sep, relaunched 27 Sep per VIP-Grinders/ForkLog). Our review says nothing. Verify status on duelbits.com, add a dated note | trust | 4 | 3 | 1 | 12 | done 16 Dec. duelbits.com live, Curaçao 365/JAZ. Dated status note added on top of the review (hack, relaunch, welcome offer not on public promo pages on 16 Dec). Follow-up: if the welcome offer stays absent, rewrite the review around rakeback/VIP |
| 34 | Indexing check: /guides/bonus-time-limits (88 impr to 5 Dec, 0 since), /tools/rakeback-calculator (0 impr in 12 days), Wild.io impressions falling | tech | 3 | 3 | 1 | 9 | done 15 Dec: both pages 200, self canonical, no noindex, in sitemap. Not a tech issue. bonus-time-limits was stale (May, UK £ example): refreshed with quick answer + time-limit table for 7 crypto casinos from our T&C reads. Rakeback calculator: wait for links/impressions |
| 35 | Shuffle: casino.org and TheSpike disagree on terms; settle from our T&C read (bonus_snapshots id 87), add a dated "verified terms" line | refresh | 3 | 4 | 1 | 12 | done (already settled by the 13 Dec dated update on the review: 35x D+B, 4% formula, $10 max bet, 30 days) |
| 36 | Copy seo-overrides titles/descriptions into DB for wagering and sticky guides (DB 81 and 68 chars) | hygiene | 2 | 4 | 1 | 8 | done 18 Dec (DB meta now equals the overrides) |
| 37 | BC.Game rakeback section (TOPICS #1 now, score 60) with rakeback calculator link, terms from bc.game today | refresh | 4 | 3 | 2 | 6 | todo |
| 38 | Competitor map 14 Dec (Sergey OK): own the non-sticky cluster (~4,200 impr/90d, pos 14 to 25, 2 clicks). Deepest sticky vs non-sticky page: USDT worked examples, mini calculator, table of which crypto casinos use which type. Beat LCB, VIP-Grinders, parasite pages | refresh | 5 | 3 | 3 | 5 | todo, next after #33 |
| 39 | AI instructions page (idea from bonus.com/ai-instructions, own text): who we are, what we cover, how to cite us, last-updated dates. Link from footer, add to llms.txt if present | GEO | 3 | 4 | 1 | 12 | todo |
| 40 | Analyser/calculator presets for 10 crypto casinos from bonus_notes, with sticky rules + max cashout (jeangalea.com calculator gap). Merges #16 and #21 | tool | 5 | 3 | 3 | 5 | todo |
| 41 | Draft media pitch for Sergey: offer the analyser as a free embed to crypto media blogs (Coinranking style). Draft only, Sergey sends | off-site draft | 3 | 2 | 1 | 6 | todo |
| 42 | PMI one-off competitor pull (max 30 calls, see PLAYBOOK Data budget): keyword gaps for LCB, VIP-Grinders, Coinranking casino pages; crypto casino Telegram channels; sites promoting Stake. Output reports/<date>-pmi-competitors.md | research | 4 | 4 | 1 | 16 | todo, Monday 21 Dec |

Week of 14 Dec: 0 of 4 new pages used.
Week of 7 Dec: 0 of 4 new pages used.
Week of 30 Nov: 1 of 4 new pages used (rakeback calculator, 2 Dec).

Ideas parking lot: crypto casino bonus comparison table page; "bonus EV" explainer video embed;
schema FAQ on top 5 guides.
