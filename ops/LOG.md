# Daily log (newest at bottom)

## Baseline, 26 Nov 2026
- GSC 90d: 100 clicks, 17.1K impr, CTR 0.6%, pos 13.2. 28d: 25 clicks.
- 37 guides + 7 casino reviews published. 4 mechanics guides went live 26 Nov.
- Affiliate clicks (click_events, excl. test ids 1 to 4): 0.
- Engine set up today. Approvals automatic (merges + DB inserts/updates).

## Day 1, 26 Nov 2026 (manual first run)
- Did: added a "Quick answer" definition box at the top of sticky-vs-non-sticky-bonuses (target query "non sticky bonus", 1,356 impr, 0 clicks). Title/meta override was already live.
- Did: "Read next" links from cashback-bonuses, casino-bonus-wagering-requirements, sticky-vs-non-sticky-bonuses, good-vs-bad-bonuses to the 4 new mechanics guides.
- Check tomorrow: the live sticky page shows "Quick answer" (ISR cache was still old at 22:45 UTC).
- Learned: cloud proxy blocks curl to bonuscheckr.com; use Vercel web_fetch_vercel_url.
- Next: backlog #6 (wagering calculator landing) or #4 (Stake analyser page template).

## Day 2, Fri 27 Nov 2026
- Data: affiliate clicks 0 (1d and 7d). Prod deploy READY (#27). Sticky page now shows "Quick answer" and "Read next" (checked live).
- Did: fixed meta titles cut off in Google on game-contribution-wagering (66 to 52 chars), good-vs-bad-bonuses (68 to 54, description 105 to 148), free-spins-vs-bonus-money DB title (code override already wins).
- No new page: weekly cap of 4 already used (26 Nov).
- Learned: curl to casino sites is blocked too; fact checks need the web-fetch agent or WebSearch.
- Next: Mon 30 Nov weekly run (audit, competitors, keywords, GSC snapshot), then backlog #4 Stake analyser page.

## Day 3, Mon 30 Nov 2026 (weekly run)
- Data: GSC 7d 4 clicks / 996 impr (prev 7d 1 click); 28d 22 clicks / 4,446 impr. Newest GSC date 28 Nov.
- Data: first real affiliate click: 29 Nov 14:44 UTC, Stake (stake-welcome-bonus), Portugal. Stake referred users 0.
- GSC review: regressions = sticky-vs-non-sticky (420 impr, pos 26.4 to 28.0; "non sticky bonus" 24.9 to 27.6), wagering-requirements (pos 26.5 to 36.2), bcgame (12.0 to 17.8). Quick win = free-spins-vs-bonus-money (99 impr, pos 5.2, 0 clicks). New query cluster: wild.io (94 impr, pos 22.5).
- AI visibility (proxy): web 0/10. Perplexity skipped (needs a signed-in account). Most cited: intercom.help (casino help centres), bonus.com, casinos.com.
- Did: sticky-vs-non-sticky rewrite. New maths section separates stickiness from wagering base, shows sticky EV −$40 vs non-sticky never negative, table. Applied fact-check: Shuffle wagering is on deposit + bonus (was understated by half), Cloudbet wording, Duelbits tiers, Stake prize figures hedged, JackBit marked "as of May 2026" (now redirects to Jack.com). Date refreshed.
- Did: free-spins-vs-bonus-money: answer-first "Quick answer" box + new title/description (PR).
- Did: FAQBlock renders nothing when a guide has no FAQ (was empty FAQPage schema on 11 guides).
- Team reports: ops/reports/2026-11-30-tech-audit.md, -keywords.md, -competitors.md. TOPICS.md refreshed (225 signals triaged: 64 queued, 45 covered, 116 skipped; Semrush 150 units, balance 3,790).
- Next: rakeback guide + calculator (score 60), Wild.io review refresh (60), orphan-guide links, review meta lengths.
- Update 30 Nov (later): Sergey signed in to Perplexity. Ran the Perplexity check: 0/10 cite bonuscheckr. Cited instead: clearcasinos.com and igaming-times.com (2 each), casino review sites. Saved in ai_visibility (method perplexity).

## Day 4, Tue 1 Dec 2026
- Data: GSC newest 29 Nov. Affiliate clicks 30 Nov: 2 real (Stake, BR + AR, both from home page) + 3 bots. 7d real: 3, all Stake.
- Did: internal links (backlog #12). Added "Read next" to 6 guides that had none and extended 4. Orphans fixed: free-spins-vs-bonus-money, cashback-bonuses, good-vs-bad-bonuses now linked; wagering-requirements guide linked from 7 guides.
- Outreach: Quora answer 2 (no link) on "What is a sticky bonus in online casinos?" (was unanswered). Quora warm-up done.
- Next: review meta lengths (#13), Gap issues in related guides (#14), rakeback guide build.
- Update 1 Dec (Ahrefs audit email, health 98, 2 errors): 13 noindex pages are intended (12 expired Gap issues + /predictions). 7 "nofollow internal links" = affiliate /go/ buttons on the 7 reviews, intended. 2 errors not listed in email (dashboard needs Sergey login); our sweep found no 4xx/5xx; likely cause is Cloudflare email obfuscation on /contact (/cdn-cgi/l/email-protection link). Fixed: email now built in the browser. Also: home canonical, Gap issues excluded from same-topic related guides, Roobet + Wild.io reviews linked from guides, IndexNow daily cron added, weekly Ahrefs email read added to Tech SEO auditor.
- Update 1 Dec (Ahrefs dashboard, Sergey signed in): the 2 errors confirmed = one broken link /contact -> /cdn-cgi/l/email-protection (404), already fixed in PR #41. Fixed now: og:image + X card image on all pages (new public/og-default.png, lib/og.ts), OG on home/trust/hub pages, Organization + WebSite JSON-LD on home, 2 review titles under 60, 12 meta descriptions trimmed to 125-160 (6 reviews + WC guide in DB, trust pages + calculator in code), contact description lengthened. Left as is: 13 noindex (intended), 7 nofollow /go/ (intended), http://www redirect chain (0 inlinks), "changed pages not in IndexNow" (cron starts 2 Dec).

## Day 5, Wed 2 Dec 2026
- Data: prod READY (#42). GSC newest 29 Nov (7d 3 clicks / 1,072 impr; 28d 19 / 4,446). Affiliate clicks: no new real clicks since 30 Nov. The 4 "real" clicks on 1 Dec 09:45 UTC (ids 11 to 14, US, no referrer, 2s apart) were our own link sweep, not users. Real 7d = 3 (all Stake, 29 to 30 Nov).
- GSC review: no new data since Monday (newest 29 Nov), so regressions / quick wins unchanged from 30 Nov.
- Did: new page /tools/rakeback-calculator (PR #43, topics #2 + #7). Calculator (house-edge vs flat model, wagering on rakeback), answer-first formula, model table, VIP tier maths, FAQ schema. No casino-specific terms. Linked from bonus calculator page, rakeback-vs-cashback and cashback-bonuses (Read next). Checked on preview: 200, numbers render, FAQPage + og:image present. QA gate: answer first yes, maths recomputed yes, competitor gap (no casino rakeback calculator in top 10) yes, title 58 chars, description 151.
- Outreach skipped: Sergey's Chrome is logged out of Bitcointalk ("Welcome, Guest"). Per rules, no retry; told Sergey. Good thread for when it is back: topic=5600912 "What your rakeback really tells you" (86 replies).
- Next: Wild.io review refresh (#11), calculator upgrade (#16).
- Update 2 Dec 13:10 UTC: Sergey logged back in to Bitcointalk. Posted warm-up reply 2 of 3 (no link) in topic 5600912 "What your rakeback really tells you": rate-of-what table, VIP tier trap, wagering on rakeback.

## Day 6, Thu 3 Dec 2026
- Data: GSC newest 30 Nov. 7d 4 clicks / 1,128 impr (prev 7d 780 impr, +45%); 28d 19 clicks. Affiliate clicks 7d: 17 logged, only 3 with a referrer. The no-referrer clicks hit old short slugs (bcgame, stake, cloudbet) and look like bots. Added backlog #18 to flag them.
- Did: Wild.io review refresh (backlog #11, topic #3). All facts checked today on wild.io (welcome package, bonus terms, help centre, VIP club). Changes: Anjouan licence (ALSI-202504044-FI2, Stack Gaming Ltd), tiered first deposit 100/110/120%, 40x bonus only with deposit locked, 7 days, max bet 5 USDT, free spins 2 days + 40x in 7 days, table/live 0%, sportsbook blocked while bonus active, VIP rakeback 1 to 10% and cashback 5 to 20%. New "What Each First-Deposit Tier Is Worth" table ($50 to $1,000), new FAQ on owner/licence, link to rakeback calculator, terms/pros/cons/FAQ fields rebuilt, last reviewed 3 Dec. Live page still on the cached version at 09:15 UTC (ISR, refreshes within 1h).
- Outreach: Casinomeister shows a Cloudflare "verify you are human" check. Per rules, did not click it. Fell back to Quora (2nd this week): answer 3 on "How does instant rakeback work in online casinos?" with one link to the rakeback calculator (first linked post).
- Next: Fri Bitcointalk 3/3 (no link). Mon weekly run. Backlog: #16 calculator upgrade, #4 Stake analyser page, Wild.io withdrawal section (#19).

## Day 7, Fri 4 Dec 2026
- Data: heartbeat 3 Dec ok. GSC newest 1 Dec (no new full day since Thursday's review; free-spins quick win at pos 4.8, 138 impr, 0 clicks: title change of 30 Nov too fresh to judge). Clicks last 24h: 5 logged, 1 real (Stake, from the Stake review, SG). The other 4 (3x Wild.io, 1x Roobet) had no referer.
- Did: backlog #18 (PR #49). /go/ clicks with no referer are now saved as is_bot (our CTA links never use noreferrer, so real clicks always carry a bonuscheckr.com referer). Tested on preview: test hit id 40 saved as is_bot = true and still redirected to Stake. Playbook "Known context" has the reporting rule for older rows. Confirmed on 3 Dec by Sergey's Stake dashboard: 2 campaign hits = our 2 clicks with a referer.
- Did: backlog #19. Wild.io review got a "Withdrawals: Speed, Limits and Fees" section (coins, under 10 min processing, total times, minimums, network fees, $100k per 7 days / $200k per 30 days, cancel, the 4 hold reasons, USDT TRC-20 tip). Source: help.wild.io articles 10406629, 6537715, 6537541, 6537721, 6537753, 6537738, 6537705, read today.
- Outreach: Casinomeister warm-up 1 of 3, no link: intro thread in New Members with disclosure. The bonus forum only had old threads (latest Mar 2026), so an intro was the natural first post. https://www.casinomeister.com/forums/threads/hello-from-a-bonus-terms-nerd-bonuscheckr.109542/
- Next: Mon 7 Dec weekly run (audit, competitors, keywords, AI visibility, Stake referrals). Backlog: #16 calculator upgrade, #4 Stake analyser page. Bitcointalk 3/3 on Wed 9 Dec.
- Update 4 Dec 11:25 UTC: Casinomeister mods sent a DM: username and intro post count as self-promotion (corporate affiliate forum), asked for a neutral username. Sergey asked me to decide. Replied politely: rename to TermsReader, they may edit or remove the post, no promotion. Decision: Casinomeister dropped from the schedule; Thursday slot goes back to Quora.

## Day 8, Mon 7 Dec 2026 (weekly run)
- Data: heartbeat 4 Dec ok. Prod READY (#51). GSC newest 5 Dec: 7d 3 clicks / 1,392 impr (prev 7d 996, +40%); 28d 16 clicks (prev 28d 35), avg position 13.4 to 19.7, mostly hidden queries. Affiliate clicks 7d: 69 logged, 11 with a referer, about 5 plausible real (Stake x2 30 Nov, Shuffle 2 Dec, Stake 3 Dec, BC.Game 4 Dec). 6 referer clicks from /predictions on 5 Dec (4x Cloudbet within 1 minute, PL/AR/US/PL) look like bots.
- Stake referrals (campaign J7JXsz6z): 0 referred users, 0 FTD.
- AI visibility (proxy): web 0/10, Perplexity 0/10 (same as 30 Nov).
- Team reports: ops/reports/2026-12-07-tech-audit.md, -competitors.md, -keywords.md. TOPICS.md refreshed (14 rows, 12 new signals triaged; Semrush not used this week).
- Key findings: site healthy (all 200/302, sitemap complete). VIP-Grinders launched a casino rakeback calculator on 30 Nov (our gap is closing). Rakeback calculator had only 4 inlinks. 4 review titles were 66 to 69 chars because of " | BonusCheckr". Quick win: "what are free spins in casinos" (175 impr, pos 4.2). Regression: how-to-cancel pos 11.3 to 26.7.
- Did: review meta titles trimmed in DB (removed " | BonusCheckr", dash to colon) on BC.Game, Cloudbet, Shuffle, Stake, Wild.io. All now 49 to 55 chars.
- Did: rakeback calculator linked from 5 reviews (BC.Game, Cloudbet, Duelbits, Shuffle, Stake), one natural sentence next to the existing rakeback text, no new casino facts. Calculator inlinks 4 to 9.
- Next: Wed 9 Dec Bitcointalk 3/3 (no link). Thu Quora. Backlog: #16 calculator upgrade (now urgent vs VIP-Grinders), #20 free-spins quick win, #4 Stake page.

## Day 9, Tue 8 Dec 2026
- Data: heartbeat 7 Dec ok. GSC newest 5 Dec (no new days since Monday). Clicks last 24h: 14 logged, 1 real (Shuffle, from home page, BR).
- GSC review: unchanged from Monday. Free-spins quick win (what are free spins in casinos, pos 4.1, 175 impr, 0 clicks): title, meta and quick answer were already done 30 Nov to 1 Dec, so no new edit; recheck 14 Dec with fresh data.
- Did: backlog #23 and #25 (PR #53). /predictions archive no longer has /go/ affiliate buttons (they used noreferrer and drew bot clicks), now plain text. Sitemap: home, /guides and /casinos lastmod = newest content date instead of "now". Checked on preview: sitemap shows 7 Dec for hubs, /predictions 200 with 0 /go/ links.
- Did: set last_updated 7 Dec on the 5 reviews edited yesterday (rakeback links), so IndexNow picks them up.
- Outreach: Quora answer 4 (no link) on an unanswered question about wagering on welcome packages, free spins and cashback.
- Next: Wed Bitcointalk 3/3 (no link). Backlog: #21 calculator presets, #24 review H1s, #26 how-to-cancel.

## Day 10, Wed 9 Dec 2026
- Data: heartbeat 8 Dec ok. GSC newest 6 Dec: 7d 3 clicks / 1,373 impr; 28d 15. Clicks last 24h: 11 logged, 7 with a referer, all from the home page. Suspicious: 3x Stake from BR, HK, GH within 1 minute (17:41 UTC) and 2x Duelbits from FI and PT 26s apart (04:54 UTC). Same burst pattern as the /predictions bots on 5 Dec, so a referer alone is not proof of a real user. Added backlog #27.
- GSC review (A = 30 Nov to 6 Dec vs B): no regressions by the rule (bonus-abuse-voided-winnings pos 25.3 to 40.9 but only 27 impr). Improving: sticky-vs-non-sticky 28.9 to 23.5, BC.Game 17.8 to 10.1, how-to-cancel 30.2 to 25.1, wagering guide 36.7 to 27.3. Quick win still free-spins (pos 5.6, 170 impr, 0 clicks), recheck 14 Dec.
- Did: backlog #24 (PR #55). Review H1 is now "{Casino} Bonus Review" (old name line, same look); the verdict sentence is a styled paragraph. Checked on preview: Stake review 200, one H1 "Stake Bonus Review".
- Outreach skipped: Sergey's Chrome is logged out of Bitcointalk again ("Welcome, Guest"). Per rules, no retry; told Sergey.
- Next: Thu Quora. Bitcointalk 3/3 when Sergey logs in (Fri slot). Backlog: #21 calculator presets, #27 burst-click filter, #26 how-to-cancel.
- Update 9 Dec 10:30 UTC: Sergey logged back in to Bitcointalk. Posted warm-up 3 of 3 (no link) in topic 5601983 "What's the meta behind no house edge?": zero edge = 100% rakeback, where the casino earns instead, variance maths, 3 checks. Bitcointalk warm-up done. Friday Bitcointalk slot stays (max 2 per week).
- Update 9 Dec 15:55 UTC: Sergey asked that ranking and traffic diagnosis be part of the daily job. Added "Traffic trend check" to the playbook (step 2a: site-level clicks and weighted position every run, alarms, top 5 losing pages and queries, diagnosis order, same-day action). First reading: 28d clicks 15 vs 34 before (down 56%), weighted position 13.4 to 20.0, impressions 4,475 vs 5,480. Alarm fires. The root cause is being investigated in the "Get website visitor numbers, last 3 months" thread today; tomorrow's run picks up its findings and acts.

## Day 11, Thu 10 Dec 2026
- Traffic trend check (new step 2a). GSC newest 7 Dec. 7d: 3 clicks / 1,339 impr / pos 23.2 (prev 7d 4 / 1,128 / 21.7). 28d: 15 clicks / 4,455 impr / pos 20.4 (prev 28d 33 / 5,468 / 13.5). By month: Oct 42 clicks pos 12.9, Nov 23 pos 17.1, Dec 1 to 7: 3 pos 23.2. ALARM: 28d clicks down 55%, position worse by 6.9.
- Cause (found 9 Dec in the "Fix Google ranking drop since October" thread): Google November 2026 core update (10 to 24 Nov), no site changes then. Fixes already live in PR #59 (wrong Shuffle/Wild.io facts, cancel-bonus guide with forfeit table). Recheck 23 Dec.
- Losing pages by position, 28d vs prev (gsc_daily): Shuffle review 13.3 to 48.6, how-to-cancel 11.3 to 27.4 (fixed 9 Dec), Stake review 15.2 to 29.3, Duelbits review 10.1 to 20.7, sticky guide 20.2 to 25.1. Winner: free-spins guide 8.2 to 5.4 (401 impr).
- Found a gap in the check: gsc_daily (query+page) drops anonymised queries, so only 2 of the 15 clicks show per page. Did: new table gsc_pages + /api/gsc-sync now stores date+page totals, 90-day backfill on the next cron (PR #60). Playbook points the losing-pages check at gsc_pages.
- Affiliate clicks 7d: 86 logged, 24 with a referer, only 9 not in a burst (another click within 90s). Real clicks are likely under 10.
- Outreach: Quora answer 5 (no link) on "Can online casinos cancel winnings if a player accidentally violates bonus terms?" (has 1 competitor answer).
- Next: Fri Bitcointalk. #28 fact-consistency sweep (Stake and Duelbits reviews lost the most position), #27 burst-click filter, #21 calculator presets.

## Day 12, Fri 11 Dec 2026
- Data: heartbeat 10 Dec ok. GSC newest 8 Dec. gsc_pages filled (1,239 rows, 90-day backfill worked).
- Traffic trend check, page level from gsc_pages (since 11 Nov vs 14 Oct to 10 Nov): how-to-cancel 15 to 4 clicks (pos 7.0 to 12.3), sticky guide 6 to 0 (18.6 to 24.7, 1,582 impr), red-flags 2 to 0 (5.3 to 35.3), Stake review pos 8.9 to 20.2, Shuffle 7.4 to 42.8, Duelbits 6.5 to 18.9. Same core-update pattern as Thursday; fixes from 9 Dec live, recheck 23 Dec. Alarm still on, no new cause.
- Affiliate clicks last 24h: 22 logged, 10 not is_bot, but 9 of those are bursts (7 casinos in 4s from US at 01:45 UTC, 2 casinos in the same second from NL at 08:38). Real: 1 (Wild.io, DK). 7d real by the new burst rule: about 11.
- Did: backlog #27 as a reporting rule (burst SQL in PLAYBOOK Known context). Tried a DB trigger to mark bursts at insert; the Supabase migration tool asked for a confirmation nobody could give, so not applied (drafted, noted in playbook).
- Did: #28 started. bonus-only-vs-deposit-bonus-wagering said Cloudbet and Stake apply bonus-only wagering on their match offers, but our reviews say neither has a deposit match. Rewrote that sentence to match the reviews (no new casino facts). Found: sticky guide Duelbits row is vague and conflicts with the review on min deposit; needs a duelbits.com check.
- Outreach skipped: Sergey's Chrome is logged out of Bitcointalk again ("Welcome, Guest"), third time. Per rules, no retry; told Sergey.
- Next: Mon 14 Dec weekly run + update; free-spins recheck; #28 Duelbits row; #21 calculator presets.
- Update 11 Dec 10:20 UTC: Sergey logged back in. Posted Bitcointalk reply 4 (first link, to the bonus-abuse guide, which lost position) in topic 5602544 "Different type of bettor that frequently being ban/restricted/limit": 5 bonus-term triggers behind most "winnings voided" cases. Heartbeat set to ok.

## Audit, Sun 13 Dec 2026 (one-time full site audit, own thread)
- Crawled all 43 sitemap URLs from prod (Chrome): all 200, no broken internal links, canonicals self, one H1 each, Article/Review/FAQ schema present, server times ~300 ms. Gap issues and /predictions are noindex as planned.
- Content: Shuffle review still said "6.8/10, Fair" in the body while the score is 4.6. Rewrote the verdict section, meta title/description, cons and FAQ. good-vs-bad guide listed Shuffle 6.8. Shuffle review and wagering guide said the market average is 25-30x; our T&C data (15 casinos) says 30x-40x, 40x most common. All fixed in Supabase.
- Stale pages set noindex (stay live, out of sitemap): Roobet Drops & Wins review (last checked April, live promo page shows a different offer), World Cup 2026 sportsbooks guide (event over), Cloudbet Pulse vs The Gap (predictions leftover). Delete/redirect is Sergey's call.
- Code (PR #78): noindex column now means live + robots noindex (before: 404). Homepage lists rated casinos with scores. /casinos got a "How we score" block. Hub titles clearer. Replaced the "No affiliate bias" claim.

## Day 13, Mon 14 Dec 2026 (weekly run)
- Data: heartbeat 11 Dec ok. Prod READY (#79). GSC newest 12 Dec. 7d: 6 clicks / 1,358 impr / pos 16.6 (prev 7d 3 / 1,392 / 22.8). 28d: 14 clicks / 4,558 impr / pos 20.3 (prev 28d 31 / 5,355 / 13.7). Dec so far 8 clicks. Alarm still on (28d), but the last 7 days look like early recovery from the November core update. Recheck 23 Dec.
- Affiliate clicks 7d, real by the burst rule: 12 (Wild.io 3, Stake 2, Duelbits 2, Cloudbet 2, Roobet, BC.Game, Shuffle).
- Stake referrals (campaign J7JXsz6z): 0 referred users, 0 FTD.
- AI visibility (proxy): web 0/10 (same), Perplexity 2/10 (was 0): prompt 7 (cancel a bonus) and prompt 9 (free spins vs bonus money), both cited first.
- Team reports: ops/reports/2026-12-14-tech-audit.md, -competitors.md, -keywords.md. TOPICS.md refreshed (15 rows). Semrush: every report says the account has no API units left (was 3,790 on 30 Nov); needs Sergey.
- Key findings: /guides hub still linked the 12 removed Gap issues (static page). Ahrefs 8 Dec crawl: health 100, 0 errors. Duelbits hack (24 Sep) not mentioned on our review. Shuffle terms differ between casino.org and TheSpike. Free-spins query still 0 clicks. bonus-time-limits lost all impressions after 5 Dec, rakeback calculator has none.
- Did: /guides revalidates hourly, title trimmed to 50 chars (PR). Free-spins title test. 3 short meta descriptions rewritten and best-slots title trimmed (DB). Backlog #30 to #37 added.
- Bonus notes: 7 published in the last 7 days (Telegram run).
- Next: Tue Quora. #33 Duelbits status note, #35 Shuffle verified terms, #34 indexing check.
- Update 14 Dec 11:50 UTC: Sergey confirmed no Semrush spend. Engine moved off the Semrush API: playbook now says never call the Semrush MCP. Tested free/no-spend sources in Chrome: Semrush web app works (Keyword Overview showed "stake monthly bonus" US 590, KD 55, variation "stake monthly bonus calculator" 880), capped at 10 lookups a week at human pace. Ahrefs Webmaster Tools works in the web app for our site (DR 0.3, 902 referring domains, 62% nofollow, mostly low-quality), but the Ahrefs API says Insufficient plan. Main sources stay GSC, autocomplete and web search.

## Day 14, Tue 15 Dec 2026
- Data: heartbeat 14 Dec ok. GSC newest 12 Dec (no new days). Not-bot clicks last 24h: 11 (before burst filter).
- Did: backlog #34 indexing check. /guides/bonus-time-limits and /tools/rakeback-calculator both 200, self canonical, no noindex, in sitemap. Not technical.
- Did: refreshed /guides/bonus-time-limits (lost all impressions after 5 Dec, content from May with a UK example). New quick answer, a table of time limits at 7 crypto casinos from our own T&C reads (bonus_snapshots, 9 and 12 Dec, dated on the page), per-day wagering maths, calculator link. New title (54) and description (156). Reviews agree (Wild.io 40x/7 days, Shuffle 35x D+B).
- #33 Duelbits: news confirms the ~$7M hack (24 Sep) and the relaunch (ForkLog, CCN, LCB). Waiting for a duelbits.com read in Chrome before adding a note.
- Outreach skipped: Chrome not reachable (extension not connected). Quora slot moves to Thursday.
- Next: Wed Bitcointalk. #33 Duelbits note, #35 Shuffle verified terms.

## Day 15, Wed 16 Dec 2026
- Data: heartbeat 15 Dec ok. GSC newest 14 Dec. 7d: 6 clicks / 1,651 impr / pos 15.4 (prev 7d 3 / 1,339 / 23.2). 28d: 15 clicks / 4,898 impr / pos 19.8 (prev 28d 29 / 5,287 / 13.9). Dec so far 9. Alarm still on (28d), but 7d impressions +23% and position 23 to 15: recovery from the November core update continues. Recheck 23 Dec.
- Not-bot clicks last 24h: 3. No changed bonus snapshots, no new bonus notes.
- Did: #33 Duelbits. Read duelbits.com in Chrome: live, Curaçao licence 365/JAZ. Public promo pages list holiday prize drops, challenges, VIP club and 2 sports promos, but no 500 free spins welcome and no $100 free bet (sportsbook lobby: "no available promotions"). Added a dated status note at the top of the review (hack Sep 2026, relaunch, offer not listed on 16 Dec, check your account first).
- Did: #28 sticky guide Duelbits row no longer claims "paid as cash" or a $20 min deposit; says not listed on public promo pages on 16 Dec.
- #35 Shuffle closed: the 13 Dec dated update on the review already settles the terms.
- Outreach skipped: Sergey's Chrome is logged out of Bitcointalk again ("Welcome, Guest"), fourth time. Told Sergey.
- Next: Thu Quora + Thursday update. If Duelbits welcome stays absent, rewrite the review (rakeback/VIP angle) and fix the good-vs-bad and wagering guide mentions.
- Update 16 Dec 10:35 UTC: Sergey logged back in. Posted Bitcointalk reply 5 (no link) in topic 5602752 "Are Online Casinos Competing Through Better Games or Better Promotions?": promo headline vs value maths (35x D+B match, rakeback, wager-free spins), 3 checks.

## Day 16, Thu 17 Dec 2026
- Data: heartbeat 16 Dec ok. GSC newest 15 Dec. 7d: 8 clicks / 1,734 impr / pos 14.8 (prev 7d 3 / 1,314 / 22.5). 28d: 17 clicks / 5,058 impr / pos 19.5 (prev 28d 28 / 5,211 / 14.0). Dec so far 11. 28d alarm still on, but 7d clicks and position keep improving (recovery from the November core update). Recheck 23 Dec.
- Affiliate clicks: 7 not-bot last 24h; real 7d by burst rule: 11. No changed bonus snapshots.
- Other threads shipped since yesterday: licence check box on reviews (#93, also fixed the dead Duelbits affiliate link), Wild Partners stats pull (#94, #97), Telegram alerts box and verdict cards (#95, #96).
- Outreach: Quora answer 6 (link: Telegram bot, tracked start=out_quora_20261217) on unanswered "How should I compare crypto casino bonuses before claiming one?". First Telegram mention per the 16 Dec rule.
- Next: Fri Bitcointalk (no link). Mon 21 Dec weekly run, #42 PMI pull. Duelbits: re-check promo pages, then rewrite the review if the welcome offer is still gone.
- Update 17 Dec 09:10 UTC: Quora banned the Bonuscheckr account for spam (email 10:06 Malta), about an hour after answer 6, the first post with a Telegram bot link. Quora removed from the schedule for good; Tue and Thu slots are now link-earning content on our own site (no posting). Telegram links in all forum posts paused until Sergey re-approves. Appeal draft for Sergey in OUTREACH.md.

## Day 17, Fri 18 Dec 2026
- Data: heartbeat 17 Dec ok. GSC newest 16 Dec. 7d: 11 clicks / 1,781 impr / pos 14.2. 28d: 20 clicks / 5,222 impr / pos 19.1 (prev 28d 27). Recovery continues; the 28d alarm is close to clearing.
- Affiliate clicks: 0 human in the last 24h (35 logged, all no-referer bots). Checked the new source tracking on prod: test click id 269 logged referrer, source_page, first_source and first_landing correctly (marked is_bot). Low traffic, not a bug.
- Did: #36. DB meta title/description for the wagering and sticky guides now match lib/seo-overrides.ts (no visible change).
- Outreach skipped: Bitcointalk logged out again ("Welcome, Guest"), fifth time. Told Sergey.
- Next: Mon 21 Dec weekly run (agents, Stake referrals, AI visibility, Vercel Analytics referrers, clicks by first_source, #42 PMI pull). Duelbits promo re-check. 23 Dec core-update recheck.
