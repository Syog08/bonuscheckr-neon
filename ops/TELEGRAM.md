# Telegram engine (channel t.me/BonusCheckr, bot @BonusCheckrBot)

Separate from the SEO growth engine. Runs workdays 11:00 Malta as its own scheduled task.
Skills: telegram-igaming-lead (strategy, Monday review), telegram-channel-publisher (posts),
telegram-content-reviewer (gate), telegram-bot-owner (bot). Read them first.

## Standing rules (Sergey, 11 Dec 2026)
- Posts publish WITHOUT Sergey's approval. telegram-content-reviewer is the gate.
- No affiliate links in Telegram until Sergey joins programs (trigger: ~300 subs or 100 analyses/week).
- No spend.
- PMI MCP is allowed (Sergey, 14 Dec 2026: no conflict issue, the limit is query volume). Use it only in the Monday review, max 10 calls a week, check get_usage first. Uses: find and vet crypto casino Telegram channels for cross-promo (list/compare_telegram_channels, get_telegram_insights), and bonus leads from their posts (list_telegram_messages). PMI data is a lead, never a verdict source: verdict numbers still come from the casino's own T&C.
- No daily messages to Sergey. Short notes go into the Mon/Thu update. Ping only for issues that need him.

## Plumbing (PR: Telegram engine)
| Piece | Where |
|---|---|
| Bot webhook | /api/telegram/webhook (needs Vercel env TELEGRAM_BOT_TOKEN, set by Sergey) |
| Dry run of a bot reply | /api/telegram/preview?text=... |
| Health + webhook wiring | cron /api/telegram/health 05:30 UTC daily -> Supabase tg_health |
| Publish queue | Supabase tg_posts (status approved, publish_after) -> cron /api/telegram/publish 10:30 UTC |
| Casino Telegram watcher | Supabase bonus_sources (kind='telegram', official channels only) -> cron /api/telegram/channel-watch daily 06:00 UTC -> tg_channel_posts (new posts, facts). Summarise and verify, never repost word for word, no casino affiliate codes |
| Bonus page watcher | Supabase bonus_sources -> cron /api/telegram/bonus-watch Mon 04:00 UTC -> bonus_snapshots (changed=true) |
| Bot analytics | Supabase tg_events (start + param, analyse, not_bonus, button, help, latest) |
| Dashboard for Sergey | Claude artifact "Telegram and bonus data" https://claude.ai/artifact/MHiQLYjoTLiTQy56B7njDR (live Supabase queries, nothing to republish). bonus_snapshots.facts holds the key numbers read by lib/bonus-facts.ts |

## Website vs Telegram (Sergey, 12 Dec 2026)
- Never merge website and Telegram values. Each number keeps its source (bonus_snapshots = website, tg_channel_posts = Telegram).
- Website T&C wins for verdicts. A verdict post goes out only when the website T&C confirms the numbers. If the offer is Telegram-only or not yet on the site, either wait or write it as news ("announced on their channel, terms not published yet"), never as a verdict.
- The dashboard section "Website vs Telegram" flags: Telegram-only promo, Mismatch (same kind of offer, different numbers), Announced, not yet on site (posted after the last website check). On a mismatch, re-read the T&C in Chrome before writing.
- Every channel post is stored in full; the dashboard tags it Bonus or Other.

## Distribution (free growth only, Sergey's OK 16 Dec 2026; paid tests revisit ~8 Jan)
| Source | Link | How it is counted |
|---|---|---|
| Every casino review and guide | components/TelegramAlertsBox.tsx: "Join the channel" + "Check a bonus in the bot" | Bot: start param `web_r_<slug>` (review) / `web_g_<slug>` (guide) in tg_events. Both buttons: Vercel custom event `telegram_click` (target channel/bot, placement kind:slug) |
| Analyser result (home page) | components/TelegramAnalyserCTA.tsx under each real verdict (not the example) | Bot `start=web_analyser`; `telegram_click` placement analyser:<verdict> |
| Exit-intent prompt | components/TelegramExitPrompt.tsx: desktop only, after 20s, mouse leaves top, once per visitor (localStorage bc_tg_seen), small corner card, no modal | `telegram_click` placement exit |
| Site footer | t.me/BonusCheckr | Vercel `outbound_click` host t.me |
| Directories | TGStat (added 16 Dec, category Bookmaking, English, global), Telemetrio telemetr.io/en/channel/4RuUuv (added 16 Dec; category/country set only after owner verification in Telegram) | their own stats pages |
| Forum posts | PAUSED 17 Dec 2026 (Quora banned the account after the first bot link). Was: bot `start=out_btt_<yyyymmdd>` or channel, rules in PLAYBOOK "Outreach" | tg_events / none for channel |
| Channel posts | Bot `start=p_<casino>_<yyyymmdd>` | tg_events |

"Best casino channels" lists: none worth asking at 2 subscribers (lists pick by size or are paid).
Revisit at ~300 subscribers together with the affiliate trigger; never pay for a listing.

Monday review: count `telegram_click` by placement (Vercel Analytics > Events) and tg_events
starts by param prefix (web_, out_, p_). Channel joins themselves are only visible as the
subscriber count (tg_health.details.subscribers, daily from the health cron). Kill or move the box if it gets under
0.2% of review/guide views clicking after 4 weeks.

## Daily run (workdays)
1. Health: read latest tg_health. analyser_ok false, or no row in 26h: fix it (telegram-bot-owner). If users were affected over a day, tell Sergey.
2. Sources: if bonus_sources has under 25 active rows, add verified promo/terms URLs (open each in Chrome first). If you added sources and the newest bonus_snapshots row is older than today, start one collection: Vercel > bonuscheckr-neon > Settings > Cron Jobs > /api/telegram/bonus-watch > Run (Sergey's Chrome). New pages need a baseline before changes can show.
2b. Monday only, Chrome reads (Sergey OK, 12 Dec 2026). The script can't read 7 casinos, so read them in Sergey's Chrome (Claude in Chrome): rollbit https://rollbit.com/rewards, bitcasino https://bitcasino.io/promotions, sportsbetio https://sportsbet.io/promotions, fortunejack https://fortunejack.com/promotions, metaspins https://metaspins.com/promotions, betfury https://betfury.com/promotions, coinsgame https://coins.game/promotions.
   - View only: no clicks, no sign-ins, no cookie/consent accepts (decline or ignore), no VPN. Navigate standalone (never inside browser_batch), then read document.title, meta description and body innerText with javascript_tool.
   - Insert one bonus_snapshots row per page: url = the bonus_sources url above, casino_slug, status 200 (or the error code / 0 if it fails or is geo-blocked), content_hash = sha256 of the visible text, excerpt starting "[Chrome read] ", changed = hash differs from the previous row for that url WITH facts->>'method'='chrome' (first read = false), facts = the numbers read from the text (headline, wagering, max_cashout, match_pct, max_bonus, free_spins, min_deposit, time_limit, same rules as lib/bonus-facts.ts) plus method 'chrome' and page_url (final URL after redirects). Never compare with script rows.
   - If Chrome is not connected (laptop closed), skip and note it in the log line; don't message Sergey unless it fails 2 Mondays in a row.
   - These 7 sources stay active=false so bonus-watch (script) skips them.
3. Pick today's topic (publisher skill). Monday: start from bonus_snapshots changed=true. Casino Telegram posts (tg_channel_posts) are leads, not facts.
4. Write the post (publisher template, start param p_<casino>_<yyyymmdd>, no affiliate links).
5. Review as a separate pass (content-reviewer skill). FIX max 2 rounds. REJECT = skip today.
5a. Link back: every post links the matching review (bonuscheckr.com/casinos/<slug>) or /bonus-changes, with `?utm_source=telegram&utm_medium=channel&utm_campaign=<start param>`. No affiliate links.
6. Insert into tg_posts: status approved (or rejected with review_note), publish_after = now,
   and `card` = {"casino","offer","verdict":"TAKE|ONLY IF|SKIP","score":7.0,"catch":"one line, max ~120 chars"}.
   Card numbers and the catch must match the reviewed body exactly (reviewer checks the card too:
   open https://bonuscheckr.com/api/telegram/card/preview?casino=..&offer=..&verdict=..&score=..&catch=..).
   The publish cron shows /api/telegram/card/<id> above the text as a large preview, so forwards carry it.
   No card = plain text post (fallback).
6a. Bonus notes for the site (PLAYBOOK "Bonus data"): from tg_channel_posts since the last run (dashboard flags help), write 0 to 3 `bonus_notes` for moves a player would care about. Draft, separate review pass, then published. Our words only, no codes, source = the t.me post or casino page. If a note concerns a casino we review, add "review re-check" to the log line so the growth run re-reads the T&C.
7. Log one line below (date, topic, review result).
8. Monday and Thursday: 3 lines of Telegram numbers for the twice-weekly update (lead skill review).

## Log
- 2026-12-13 (Sun, Sergey asked): first verdict post, Sportsbet.io casino welcome 100% up to 300 USDT, SKIP 4.8, msg 13. Reviewer: REJECT on Shuffle (welcome offer not on shuffle.com today), FIX on Sportsbet.io applied. Chrome reads of 7 casinos done (rows 89-95); Coins.Game sign-up free spins gone from page text.
- 2026-12-14 (Mon): Wild.io "350% welcome package" (really 120% + 110% + 120%, 40x bonus, 7 days, 5 USDT max bet), SKIP 4.8, tg_posts id 2, queued for 10:30 UTC cron. Reviewer: APPROVE, optional fairness line applied. Chrome reads of 7 casinos done (rows 127-133); Coins.Game "100 FS Register" back in page text. Bonus notes: 0 today.
- 2026-12-15 (Tue): KatsuBet 1st deposit 100% up to EUR 400 + 100 FS (35x bonus, EUR 1 max bet, 14 days, deposit locked), SKIP 5.2, tg_posts id 3, queued for 10:30 UTC cron. Reviewer: FIX x3 applied. Terms from the 12 Dec Chrome read (Chrome offline today); analyser run via Vercel MCP fetch (cloud proxy blocks bonuscheckr.com). Bonus notes: 0 (no Chrome).
- 2026-12-16 (Wed): Winz.io Welcome Wheel of Winz (wager-free random reward, Gold tier at EUR 100, odds and spin value unpublished), ONLY IF 7, tg_posts id 4, queued for 10:30 UTC cron. First non-SKIP verdict. Reviewer: FIX x5 applied. Terms read in Chrome today. Bonus notes: 0.
- 2026-12-17 (Thu): Bitcasino 1st deposit 100% up to 1,500 USDT (30x bonus, 4 USDT max bet, 7 days, deposit locked), ONLY IF 6, tg_posts id 5, queued for 10:30 UTC cron. Reviewer: FIX x2 + 2 optional applied. T&C read in Chrome today. Bonus notes: 0.
- 2026-12-18 (Fri): weekly roundup "Week in bonuses 13 to 17 Dec" (best: Winz.io wheel, Bitcasino 30x; worst: Wild.io, Sportsbet.io, KatsuBet), tg_posts id 6, no card (no single verdict), queued for 10:30 UTC cron. Reviewer: FIX x6 applied. Not pinned (publish cron cannot pin). Subscribers 4.
