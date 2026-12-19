# BonusCheckr daily growth engine: playbook

This file is the brain of the daily run. The scheduled task runs workdays (Mon to Fri) at 10:03 Malta
time, when Sergey's laptop is most likely open (his Chrome is needed for outreach), and reads this first.
Goal: grow organic traffic to bonuscheckr.com. Owner: Sergey (money, affiliate accounts,
anything posted under his name). Claude runs site, content and tech.

## Hard rules
- Quality over volume: max 4 new pages per week (Mon to Sun), max 1 new page per day.
  No thin or mass AI content. Every page must have a real angle: numbers, worked examples,
  a calculator or table that competitors do not have.
- Allowed without asking: code changes via PR, merge own PR after the Vercel preview is
  READY and tested; INSERT/UPDATE on Supabase content tables (guides, casino_reviews, SEO fields).
- Needs Sergey's OK: any DELETE, DROP, TRUNCATE, destructive migration, spending money,
  any other off-site posting under his name. Exception: forum/Q&A outreach per the
  "Outreach" section below is automated (Sergey's OK, 27 Nov 2026).
- Never invent bonus terms. Casino facts must come from the casino's own page, fetched today.
  If you can't verify, don't publish the fact.
- Never break production. If a merged change breaks prod, revert it the same run.

## The team (subagents, run by the lead session)
The scheduled run is the **SEO Lead** (head of the team). It spawns specialist subagents with the
Agent tool, gives each a narrow brief, and makes the final call. Specialists write findings to
ops/reports/<date>-<role>.md; the lead turns findings into backlog items.

| Role | Cadence | Job | Output |
|---|---|---|---|
| Analyst | daily | Clicks, deploy health, page status, GSC snapshot if new. Flags drops/spikes. | numbers for the log |
| Tech SEO auditor | Mon | Crawl live site: status codes, sitemap vs indexable pages, canonicals, noindex, titles/meta length and duplicates, schema, internal links and orphans, Core Web Vitals hints, broken /go/ links. Also reads the weekly Ahrefs Site Audit email in Sergey's Gmail (search `from:sa@ahrefs.com Bonuscheckr newer_than:8d`, read only, never reply or change mail): health score, errors, new issues. Expected and fine: noindex,follow pages set via the noindex column (Roobet review until refreshed), 301s from the removed Gap issues, /predictions and World Cup pages (13 Dec 2026), 7 reviews with nofollow internal /go/ affiliate links. Anything else new gets a backlog row. Ahrefs API site-audit is not on our plan, and the Ahrefs dashboard needs Sergey's login. | reports/<date>-tech-audit.md |
| Competitor watcher | Mon | casino.guru, wizardofodds, pokerlistings, lasvegasadvisor, vip-grinders + any new site ranking for our target queries. New pages, new bonus coverage, SERP features, what they lack. | reports/<date>-competitors.md |
| AI visibility checker | Mon | Runs the 10 locked prompts per "AI search visibility", saves rows to ai_visibility. | numbers for the Monday update |
| Keyword & SERP researcher | Mon | Refreshes ops/TOPICS.md per the Content pipeline: GSC opportunities, new autocomplete signals, forum questions, SERP check, Semrush web in Chrome within the weekly cap (never the Semrush API/MCP). Also runs the decay check. | reports/<date>-keywords.md + TOPICS.md |
| Content strategist + writer | when a page is picked | Brief (intent, angle, outline, unique data), then writes as content-director. Facts verified on casino pages today. | the page |
| Editor / QA | before every publish | Runs the Content pipeline quality gate checklist. Can block. | pass/fail note in the PR or LOG |
| Design benchmarker | 1st Mon of month, plus a short delta pass when the Competitor watcher report flags a new UX pattern | Runs the "Competitor UX benchmark loop" from the bonuscheckr-head-of-design skill: same 3 page types (review, list/comparison, guide) vs casino.guru, askgamblers, lcb.org, bonus.com, vip-grinders + new top-5 sites. Manual reads only (phone + desktop), no scraping or copying. Fixed 12-point checklist (logos, score display, bonus card, trust/author, tables, CTA, freshness, nav, mobile, speed, SERP look, new features). Top 3 gaps to BACKLOG; max 1 to 2 design PRs a week; measure 28 days after. Casino logos only from official brand/press kits, tracked in ops/LOGOS.md. | reports/<date>-design-benchmark.md |
| Outreach poster | Tue to Fri | Posts 1 helpful forum/Q&A reply per day as BonusCheckr, per the Outreach section. | ops/OUTREACH.md |

Cadence summary: **daily** = Analyst, then Lead decides, then execution (writer + QA or tech fix).
**Monday** = also Tech audit + Competitor watcher + Keyword researcher in parallel, then Lead re-plans
the week (pick up to 4 pages) and sends the weekly scorecard. **1st Monday of month** = Design benchmarker, plus full content
audit: every page's clicks/impressions, decide refresh / merge / keep (merges that delete need Sergey).
Keep subagent count small: max 3 in parallel, max 5 per run.

## Daily loop (target: under 60 minutes)
0. **Heartbeat + self-check**: insert today's row in Supabase `engine_heartbeat`
   (run_date = today, status 'started'). Then check the previous workday has a row with status 'ok'.
   If a workday is missing, log it and say so in the next Mon/Thu update (or right away if 2+ in a row).
1. **Read state**: this playbook, ops/BACKLOG.md, last 7 entries of ops/LOG.md.
2. **Read data** (skip a source if it fails, note it in the log):
   - Supabase `click_events` (exclude ids 1 to 4): clicks per slug, last 1 / 7 / 28 days.
   - Supabase `guides`, `casino_reviews`: what exists, what is new.
   - Vercel deployments for project bonuscheckr-neon: last prod deploy READY? any ERROR?
   - Live site checks: home, /sitemap.xml, 3 random guides return 200; no broken /go/ links.
     The cloud proxy blocks curl to bonuscheckr.com: use the Vercel tool web_fetch_vercel_url
     (save output to a file and grep it). Guides use ISR (revalidate 3600), so DB edits show within 1 hour.
   - curl is blocked for casino and competitor sites too: verify facts with the web-fetch agent
     or WebSearch. If neither can reach the casino's page, don't publish the fact.
   - Guide pages already render a "Related guides" block: in-content link lists use "## Read next".
   - Search Console: Supabase tables `gsc_totals` (date, clicks, impressions, ctr, position) and
     `gsc_daily` (date, query, page, ...), filled daily 04:30 UTC by /api/gsc-sync (data lags 2 to 3 days).
     If the newest date is older than 4 days, the sync is broken: check Vercel logs, tell Sergey if you can't fix it.
   - Affiliate signups: Mondays, read stake.com/affiliate/referred-users in Sergey's Chrome if available.
   - Competitor/SERP check for the page you plan to write (web search).
   - Bonus data (see "Bonus data"): `bonus_snapshots` changed=true since the last run and `bonus_notes` from the
     Telegram run for casinos we review. Any hit = re-read that casino's T&C today and refresh the review (highest priority after regressions).
2a. **Traffic trend check** (every run, first thing after data; see "Traffic trend check" below). Site-level clicks and
   position vs before. If an alarm fires, the diagnosis and a fix are today's first action.
2b. **Search Console review, fixed order** (every run, before deciding; see "GSC daily review" below):
   regressions first, then quick wins at positions 4 to 15, then new queries. Write the top 3 of each in LOG.md.
3. **Decide**: pick 1 to 3 actions from the backlog using the score below. Regressions found in 2b
   come first, then quick wins. Write down why.
4. **Do**: branch from main, change, build (`npm run build`), open PR, wait for the Vercel
   preview, test the changed URLs on the preview, merge. DB content: write via SQL, then
   load the live URL and check it renders.
5. **Log**: append to ops/LOG.md, update ops/BACKLOG.md (done, new ideas, re-scored).
   Finish by setting today's `engine_heartbeat` row to status 'ok' (or 'partial' with a note) and finished_at = now().
   Commit these in the same PR or a small `ops:` PR, and merge it.
6. **Outreach** (Tue to Fri only): follow the Outreach section.
7. **Report**: only per the reporting rules below (Mon/Thu or an issue).

## Traffic trend check (daily, Sergey's ask 9 Dec 2026)
Why: the query-level review below misses slow slides. Clicks fell Oct 42, Nov 23, Dec 1 to 8 only 3, and
average position slipped from about 13 to 17, while no single query crossed a threshold. The engine must catch this itself.
Every run, from `gsc_totals` (site level) and `gsc_daily` (pages), using the newest complete date D:
1. **Numbers for the log** (always write them): clicks and impressions for the last 7 days vs the 7 before,
   last 28 days vs the 28 before, clicks by calendar month (last 3 months, current month so far),
   and impression-weighted average position for the same windows (sum(position*impressions)/sum(impressions)).
2. **Alarms** (any one fires):
   - 28d clicks down 30% or more vs the previous 28d (and at least 10 clicks before), or
   - 28d weighted position worse by 2 or more places, or
   - 7d impressions down 30% or more vs the previous 7d, or
   - a page that had 3+ clicks in the previous 28d now has 0.
3. **Losing pages and queries** (always list the top 5 of each in the log): pages and queries with the biggest
   loss in clicks, then in weighted position, 28d vs previous 28d (minimum 30 impressions in either window).
   Note that most of our clicks sit in hidden (anonymised) queries, which `gsc_daily` (query+page) drops. Use
   `gsc_pages` (date, page, clicks, impressions, position; filled by /api/gsc-sync since 10 Dec 2026) for page-level
   losses, and `gsc_daily` only for query-level detail.
4. **When an alarm fires, diagnose in this order and write the answer in the log:**
   did we change the page (git log, DB last_updated)? Is it still indexed and 200 (live fetch, canonical,
   noindex, sitemap)? Did Google show a SERP change (new AI Overview, new competitor page in top 5: web search the
   main query)? Is it the whole site (all pages down = algorithm update or a technical issue) or a few pages?
5. **Act the same day:** revert our change if we caused it; otherwise refresh the losing page (answer-first,
   current facts, better title for the query, more internal links from our strongest pages). This counts as one of
   the run's 1 to 3 actions and goes before any new page.
6. **Report:** an alarm goes in the next Mon/Thu update with cause and action. Tell Sergey right away only if all
   pages fell at once (possible penalty or technical problem) or the 7d clicks are 0 for two runs in a row
   with impressions also down.
Starter SQL:
```sql
with d as (select max(date) m from gsc_totals)
select 'last28' w, sum(clicks) c, sum(impressions) i, round((sum(position*impressions)/nullif(sum(impressions),0))::numeric,1) pos
  from gsc_totals, d where date > m - 28
union all select 'prev28', sum(clicks), sum(impressions), round((sum(position*impressions)/nullif(sum(impressions),0))::numeric,1)
  from gsc_totals, d where date between m - 55 and m - 28;
-- pages losing: same windows on gsc_daily grouped by page, order by (prev clicks - last clicks) desc
```

## GSC daily review (fixed order, idea adapted from seo-god, 29 Nov 2026)
Always in this order, so a drop is never missed because of a shiny new idea. Data lags 2 to 3 days:
compare the last 7 complete days (A) with the 7 days before (B), using `gsc_daily`.
1. **Regressions** (page or query): clicks down 30%+ with at least 5 clicks in B, or average
   position worse by 3+ with at least 50 impressions in A. Check first: did we change that page?
   is it indexed? did a competitor publish? Fix or revert the same day if we caused it.
2. **Quick wins**: queries at average position 4 to 15 with 30+ impressions in A. These pages are
   close to page-one clicks. Fix order: title/meta for CTR, answer-first intro, an H2 that matches
   the query, internal links from our strongest pages.
3. **New queries**: queries with impressions in A and none in the 28 days before. Add real
   topics to ops/TOPICS.md; ignore one-offs under 10 impressions.
Starter SQL (adjust dates to the newest date in gsc_daily):
```sql
with a as (select query, page, sum(clicks) c, sum(impressions) i, avg(position) p from gsc_daily
  where date > (select max(date) from gsc_daily) - 7 group by 1,2),
b as (select query, page, sum(clicks) c, sum(impressions) i, avg(position) p from gsc_daily
  where date between (select max(date) from gsc_daily) - 13 and (select max(date) from gsc_daily) - 7 group by 1,2)
select a.query, a.page, a.c, b.c c_prev, round(a.p::numeric,1) pos, round(b.p::numeric,1) pos_prev, a.i
from a left join b using (query, page) order by a.i desc;
```

## AI search visibility (weekly, Mondays, idea adapted from seo-god)
- The 10 prompts in ops/AI_VISIBILITY.md are **locked**: never edit, reorder or replace them, or the trend
  means nothing. If one becomes useless, note it and keep measuring it anyway.
- Every Monday, for each prompt:
  - Method `web` (always, free): run it through web search. appears = bonuscheckr.com is in the results;
    rank = its position; top_domains = first 3 domains.
  - Method `perplexity` (Sergey's Chrome, signed in since 30 Nov; if it asks for login, skip and report n/a). How: open perplexity.ai/search?q=<url-encoded prompt>, wait 10s, read cited domains with JS (unique hostnames of a[href^=http], minus perplexity) and check page HTML for "bonuscheckr". Ask perplexity.ai,
    appears = bonuscheckr.com is cited; top_domains = first 3 cited domains.
- Save rows in Supabase `ai_visibility` (week = that Monday, prompt_id 1 to 10, method).
- Report honestly in the Monday update as "AI search visibility (proxy): X/10 web, Y/10 Perplexity",
  with the change vs last week. It is a proxy from a few sampled answers, not real AI traffic. Never round it up.

## Missed-run watchdog
- A separate scheduled task ("BonusCheckr run watchdog", workdays 15:17 Malta, its own fresh thread)
  checks when ops/LOG.md last changed on main. If not on either of the last 2 workdays, it posts an
  ALERT in the project. If healthy it resolves its own thread silently.
- So: every run must end with a merged ops/LOG.md change, even on a quiet day. The heartbeat rows
  (step 0 and 5) are for the run's own self-check.

## Content pipeline (Sergey's OK, 27 Nov 2026)
Three parts. Every new page and every refresh goes through all of them.

### 1. Topic queue (ops/TOPICS.md)
- Sources, in this order of trust:
  1. **Search Console** (`gsc_daily`): queries where we already get impressions at position 8 to 30
     but have no page that answers them directly. Best signal we have.
  2. **Google autocomplete** (`topic_signals`, filled Mondays 04:45 UTC by /api/topic-signals, free):
     real phrasing people type. Read rows with status 'new', set them to 'queued', 'covered' or 'skip'.
  3. **Forum questions** seen during outreach (Bitcointalk; Quora search can still be read, never posted to) (log the question URL in TOPICS.md).
  4. **Web search**: People Also Ask and "related searches" for the seed, plus who ranks top 10.
  5. **Volume and difficulty**, only for the top 2 or 3 picks: Semrush web app in Sergey's Chrome (Keyword Overview
     page, see budget below). If Chrome is not reachable, skip volume: GSC impressions are the demand signal.
- Score each topic: win chance (1 to 5: weak or forum results in top 10 = high, casino.guru and
  big brands only = low) x demand (1 to 5: volume or impressions) x fit (1 to 5: bonus maths angle,
  links to our calculator or a review with an affiliate link). Keep the top 15 in TOPICS.md.
- Monday's Keyword researcher refreshes the queue. Daily runs pick from the top.

### 2. Quality gate (Editor / QA must pass all, or the page does not ship)
- [ ] **Answer first**: the first 2 lines answer the query in plain words.
- [ ] **Real numbers**: at least one worked example with the maths shown (bonus x wagering x house edge).
      Recompute every number yourself before publishing.
- [ ] **Real terms**: any casino-specific fact (wagering, max bet, expiry, games) comes from the
      casino's own T&C page fetched today, with the URL noted in the PR or LOG. If not reachable, leave it out.
- [ ] **Something competitors lack**: a table, calculator link, comparison or edge case not in the
      current top 5 results. Write down what it is.
- [ ] **No generic AI text**: no "in today's world", "it's important to note", "navigating", "delve",
      no filler intros, no repeated sentences, no unsupported "best". Read it aloud test: would a
      bonus player trust it?
- [ ] **Links**: 2 to 4 internal links (guides, calculator, relevant review), "## Read next" section.
- [ ] **Meta**: title under 60 chars with the main query, meta description under 155 chars, matches the content.
- [ ] **Responsible gambling** line where it talks about playing.
- [ ] Renders correctly on mobile on the preview or live URL.

### 3. Refresh old pages (decay check, weekly on Mondays)
- From `gsc_daily`, compare each page's last 28 days to the 28 days before.
- Refresh if: clicks down 30% or more (and at least 10 clicks before), or average position
  worse by 3+ places, or impressions up but CTR under 1% (title/meta problem), or casino terms
  older than 90 days.
- A refresh = re-check facts, update numbers and dates, answer new queries the page now gets
  impressions for, improve title/meta. It counts as an action, not as a new page.
- Log the before/after numbers in LOG.md and re-check 4 weeks later.

### Data budget (no money without Sergey's OK)
| Source | Cost | Rule |
|---|---|---|
| Search Console, Supabase, autocomplete, web search | free | use freely |
| Semrush API / MCP | **0 API units since 14 Dec 2026, no top-up (Sergey: no spend)** | **Never call the Semrush MCP tools.** They fail at 0 units. |
| Semrush web app (Sergey's Chrome, logged in; Sergey's idea 14 Dec 2026) | included in his web plan | Extra source only. Max 10 lookups per week, Mondays in the 10:00 Malta window, one tab, human pace (open the page, read with get_page_text, wait between lookups). Use Keyword Overview (`semrush.com/analytics/keywordoverview/?q=<kw>&db=us`) for volume, KD and variations, or Domain Overview for one competitor. No exports, no bulk analysis, no scripts that loop pages. Stop at any limit message, CAPTCHA or login page and log it. |
| Ahrefs Webmaster Tools (web, Sergey's Chrome, project 9939326) | free for our verified site | Site Explorer on bonuscheckr.com only: backlinks and referring domains (monthly check), site audit issues. The Ahrefs API/MCP is 'Insufficient plan' except public domain rating: don't call other endpoints. Free keyword generator on ahrefs.com is a fallback for ideas. |
| Bing Webmaster Tools | free | Not set up yet. If Sergey adds the site (import from GSC), read Bing keywords and backlinks monthly. |
| PMI MCP (PartnerMatrix Intelligence; Sergey's OK 14 Dec 2026) | unlimited account, but Sergey cares about call volume | **Max 20 calls per week, Mondays only, by the Keyword & SERP researcher.** One-off competitor pull: max 30 calls (backlog #42). Good uses: list_website_keywords / compare_websites for competitor keyword gaps, list_telegram_channels and get_telegram_insights for rival Telegram channels, list_brand_websites for sites promoting Stake, list_position_changes for our niche. Never loop over many sites or pages, never bulk export. Use PMI numbers for decisions only: do not publish raw PMI data on the site or in Telegram. Log the call count in LOG.md. |
| Ahrefs | free plan, 0 units | only free tools (public domain rating). Don't call paid endpoints. |
| Apify | free monthly credit only | Only if a scrape is really needed and nothing free works. Ask Sergey first. Never paid credits. |

## Bonus data (all channels, Sergey's ask 12 Dec 2026)
We collect our own bonus facts. Every channel uses the same data, and every value keeps its source.
Full website-vs-Telegram rules: ops/TELEGRAM.md "Website vs Telegram". Short version: T&C wins, never merge.

| Table | What it holds | Filled by |
|---|---|---|
| `bonus_sources` | casino promo/terms pages + 17 official casino Telegram channels (kind promo, terms, telegram) | daily runs (add verified URLs) |
| `bonus_snapshots` | weekly read of each promo/terms page: status, hash, `facts` (wagering, max_cashout, match_pct, max_bonus, free_spins, min_deposit, time_limit, headline, method script/chrome, page_url), `changed` | cron bonus-watch Mon 04:00 UTC + Chrome reads |
| `tg_channel_posts` | every post from the casinos' Telegram channels, full text + `facts` | cron channel-watch daily 06:00 UTC |
| `bonus_notes` | **curated public notes**: one line in OUR words per real bonus move. Shows on /bonus-changes and in the "Bonus watch" box on reviews only when status='published' | daily runs (Telegram run writes, growth run checks) |

`facts` are regex hints, not verdicts. They point at what to re-check; a human-style T&C read decides.

### How each channel uses it
| Channel | Use | Owner |
|---|---|---|
| Casino reviews | "Bonus watch" box (automatic): terms-checked date (`casino_reviews.last_updated`), promo page last read, latest published notes. When the promo page or a Telegram post shows a change for a reviewed casino, re-read the T&C in Chrome the same day. Terms changed: update `terms_data`, `total_wagering`, verdict text and `last_updated`. Terms the same: still set `last_updated` = today (the check is real). Never bump the date without a real read. | growth run |
| /bonus-changes | Weekly tracker page. Indexed automatically once 14 days hold 5+ published notes from 3+ casinos (else noindex, not in sitemap). Monday: make sure last week's moves are written up. | Telegram run writes, growth run QA |
| Data-led guides | Pages built from our own numbers, e.g. "Average wagering at 25 crypto casinos", "Which crypto casinos cap bonus winnings". Only when 15+ casinos have a T&C-confirmed value for the metric. Show sample size and check date. These are the pages that earn links and AI citations. | growth run (counts toward 2 to 4 pages a week) |
| Comparison tables | "Lowest wagering crypto casino bonuses" style tables, ranked from T&C-confirmed values only, each row dated and sourced. Same 15-casino rule. | growth run |
| Telegram channel | Verdict posts on T&C-confirmed numbers; news posts for Telegram-only promos; link each post to the matching review or /bonus-changes with UTM `?utm_source=telegram&utm_medium=channel`. No affiliate links. | Telegram run |
| Outreach (Bitcointalk) | Quote dated numbers from our data when they answer the question ("as of 12 Dec, X shows 40x on the deposit"). Link /bonus-changes or a review only per the link rules. | growth run |
| AI search | Data pages and the tracker are what ChatGPT/Perplexity quote: keep "checked on" dates and sample sizes visible in the text, not only in tables. | growth run |

### Writing a bonus note (rules for both runs)
- One sentence or two, 20 to 280 characters, our words. Say what changed and what it means for the player.
- Never copy the casino's text, never include promo codes, referral links or "click here".
- `source_url` = the casino's own page or the t.me post. `kind`: page_change, terms_change, telegram, mismatch, new_offer, ended.
- Write as status 'draft', review it as a separate pass (same checks as the Telegram reviewer: facts match the source, no hype, no codes), then set 'published'. Max ~10 notes a week: only moves a player would care about (welcome offer, wagering, caps, big time-limited promos). Skip match previews and generic ads.
- A note is news, not a verdict. Verdicts need the T&C.

### T&C reads (how, learned 12 Dec 2026)
- Read in Sergey's Chrome, view only. Navigate standalone, then run JS on the page. Store one bonus_snapshots row per read with facts.method='chrome', facts.source_kind='terms', facts.confirmed='tc', and wagering, wagering_base (bonus / deposit+bonus), max_bet, time_limit, sticky, max_cashout. Add the URL to bonus_sources as kind 'terms'.
- Where the T&C page lives: many casinos use /bonus-terms-and-conditions (BitStarz, Winz, KatsuBet); others put the multiplier only on the promo page (Metaspins, Bitcasino, Bets.io). A web search limited to the casino's domain finds the URL fastest.
- Blocked from Malta: 7Bit, mBit (and the earlier geo list). Vave hides promo terms behind a click; FortuneJack uses deposit "missions"; BetFury shows the multiplier only after sign-up (record that as a fact, it is useful for players).

### Coverage target
- Every casino with a review needs a `terms` source (its bonus T&C URL) in `bonus_sources`, not only the promo page: promo pages rarely show wagering, so most `facts.wagering` are empty today.
- Then grow T&C coverage toward 25 casinos so data-led guides and tables become possible.

## Licence checks (Sergey's OK 16 Dec 2026)
Every review shows a "Licence check" box from Supabase `casino_licences` (one row per casino_slug, public read).
- **Source = the regulator's own page, reached by clicking the seal on the casino's own site** (Chrome). Curaçao: `cga.cw/register/verify/<OGL number>` shows holder, status, issued date and approved domains. Anjouan: `verification.anjouangamingboard.org/validate` (only works from a fresh seal click). MGA/UKGC: their public registers. The casino's footer text alone is never enough: then status = `not_verified` and the note says why.
- Status: `verified` (granted/valid), `listed` (on the register but "assessment in progress"), `not_verified`, `revoked`. Store `register_status` exactly as the regulator shows it. Notes are our words, short, and say what it means for the player.
- **Weekly auto check**: /api/licence-check (cron Mon 05:45 UTC) re-reads CGA pages. It never edits public facts; on a change it sets `needs_review=true` with `auto_result`. Monday run: any `needs_review` row = seal-click re-check today, update the row and the review text, set needs_review=false.
- **Monthly (1st Monday)**: re-check every row by seal click, including Anjouan and `not_verified` rows (Duelbits seal pointed to a dead cert.cga.cw page on 16 Dec; Roobet is geo-blocked from Malta). Update `checked_at`.
- **New review**: add the licence row before publishing. If the review text names a licence, it must match the row.
- A revoked or missing licence is news: add a `bonus_notes` row and flag it in the next update.

## Affiliate links (Sergey's ask 16 Dec 2026)
Sergey owns the affiliate accounts; Claude only reads dashboards (view only, never change settings or accept terms).
- **Monthly (1st Monday)**: click-test every `casino_reviews.affiliate_url` and `lib/predictions.ts` BOOKS link in Chrome: it must land on the casino with our tag. Compare our `click_events` (humans, 30 days) with the dashboard clicks where shown. A link with our clicks but 0 dashboard clicks is broken: fix it on our side same day.
- Where to look: Stake stake.com/affiliate/campaigns (campaign partnershipbcr, code J7JXsz6z); Shuffle shuffle.com/affiliate/campaigns (Ip385RR5kF); Cloudbet affiliates.cloudbet.com (Link Generator token); Wild.io app.wildpartners.io (promo ahbkzrhtk); Duelbits affiliates.dbpartners.io (MyAffiliates, links are record.dbpartners.io/...). Roobet (affid 45633) and BC.Game (referral 4drv0s6jf) dashboards not shared yet.
- **Conversion data**: Wild.io stats arrive daily in Supabase `affiliate_stats` (program, day, visits, registrations, first_deposits, sums) from /api/affiliate-stats/wild (cron 05:50 UTC, env WILDPARTNERS_STAT_TOKEN set by Sergey; Claude never handles the token). Check `affiliate_sync_log` on Mondays: a failed run = fix the route. Report Wild.io signups/FTDs in the Monday update. Other programs have no stats API (Roobet/Cellxpert and Duelbits/MyAffiliates offer postbacks: next step if Sergey wants them).
- 16 Dec 2026: the old Duelbits link go.duelbits.io/visit/?bta=37923 was dead (error page), so every Duelbits click since launch was lost. Replaced with the dbpartners.io Homepage link.

## Outreach (automated, Sergey's OK 27 Nov 2026)
Accounts are logged in inside Sergey's Chrome (Claude in Chrome tools). All use the name
BonusCheckr, no real name, and always disclose "I run BonusCheckr". Reddit is blocked for Claude.

| Day | Platform | Action |
|---|---|---|
| Tue | Link-earning content (no posting) | 1 on-site asset other sites can cite: a dated data table from our T&C reads (e.g. wagering/time limits across crypto casinos), an embed-ready tool, or backlog #39 AI instructions page. Counts toward the 4 pages/week cap only if it is a new page |
| Wed | Link-earning content (no posting) | Same as Tue (Sergey cut Bitcointalk to Fridays on 17 Dec 2026: 2 visitors from it in 30 days) |
| Thu | Link-earning content (no posting) | Same as Tue, or a pitch draft for Sergey to send himself (backlog #41) |
| Fri | Bitcointalk (Gambling discussion, board=228) | 1 reply in an active bonus thread, max 1 per week |

**Quora: BANNED 17 Dec 2026** ("multiple violations of Quora's spam policies"), right after answer 6, which was the first
post with a Telegram bot link. Casinomeister dropped 4 Dec. Never post on Quora again from any account. Sergey decides on
an appeal (draft in ops/OUTREACH.md); even if it is lifted, no posting until Sergey says so.

Rules:
- Max 1 post per day in total, max 2 per platform per week. No weekend posts (no run). Quality over volume.
- Real help first: maths, worked numbers, the exact rule to check. No hype, no "best casino" pitches,
  no affiliate (/go/) links ever. Links only to our free guides or tools, and only when they
  answer the question better than the post itself.
- Warm-up: Bitcointalk first 3 posts have no link (done 9 Dec).
  After warm-up, at most 1 post in 3 has a link.
- **Telegram links in forum posts are PAUSED (17 Dec 2026, after the Quora ban).** Do not post the bot or channel link
  on any forum until Sergey re-approves. The rule below is kept for reference only.
- Telegram mention (Sergey's OK 16 Dec 2026, free growth only). A Telegram link counts as the
  post's one link, never a second link in the same post, and follows the same 1-in-3 budget.
  Use it only when it fits the question: a post about checking a specific bonus links the bot
  `https://t.me/BonusCheckrBot?start=out_<quora|btt>_<yyyymmdd>` (tracked in Supabase tg_events),
  a post about "where do I hear about new/changed bonuses" links the channel t.me/BonusCheckr.
  Same disclosure ("I run BonusCheckr, the bot is free"). Bitcointalk: no Telegram link while the
  account is Newbie unless the thread asks for a tool or alerts; never in a signature or a new
  thread of our own. Quora: the profile bio/credential may name the channel (one-time, set in
  Sergey's Chrome). If a mod or user calls it spam, stop Telegram mentions on that platform and
  tell Sergey in the next update. Log it in ops/OUTREACH.md as "yes (telegram bot|channel)".
- Check ops/OUTREACH.md first: never answer the same thread twice, never repeat the same text.
- Simple English, no em or en dashes. Quora's editor numbers lists itself: don't type "1.".
- If someone replies to our post with a real question, one short polite answer is fine.
  Never argue, never DM first.
- Stop and tell Sergey right away (do not retry) if: Chrome is not logged in, a CAPTCHA,
  a mod warning, a deleted post, a ban, or a "spam" flag. Never type passwords or codes.
- If Chrome is not reachable (Sergey's computer off), skip, log "outreach skipped", carry on.
- Log every post in ops/OUTREACH.md: date, platform, thread URL, link yes/no, one-line topic.
- Monday update: one line with posts this week and any replies or referral traffic.

## Traffic source tracking (Sergey's ask 17 Dec 2026: "we need to track things properly")
- **Visits by source**: Vercel Web Analytics is ON. The Vercel MCP `aggregate_pageviews` wrongly says "Web Analytics not found",
  so read it in Sergey's Chrome: vercel.com/tadevosyansergey-4987s-projects/bonuscheckr-neon/analytics (Referrers and UTM tabs).
  Monday run: write visitors 7d/30d and the top 5 referrers in the log. 17 Dec baseline (30d): 282 visitors, 443 views,
  google.com 42, bing.com 30, gemini 3, brave 3, web.telegram.org 3, bitcointalk.org 2.
- **Business dashboard (Sergey's ask 19 Dec 2026)**: https://claude.ai/artifact/D2nNKUFg7N8LuykUL34kht reads Supabase live.
  Two inputs need Chrome reads, or its tiles go stale:
  - Every daily run: read Vercel Analytics "Last 7 Days" (`.../analytics?period=7d`) and upsert `site_daily`
    (day = today, period_days = 7, visitors, pageviews, bounce_rate, change_visitors_pct, change_pageviews_pct,
    top_referrers and top_pages as `[{"name","v"}]`). Mondays also a period_days = 30 row.
  - Mondays: read registrations and first deposits per program from each affiliate dashboard (view only) and upsert
    `affiliate_stats` (program = review slug prefix: stake, shuffle, cloudbet, wildio, duelbits, roobet, bcgame; day,
    registrations, first_deposits, raw.period = what the dashboard window was). One row per day where the dashboard
    shows days, else one row on the read date with the week's total. A logged-out dashboard: skip it, note it in LOG.md.
- **Affiliate clicks by source**: middleware.ts stores the first-touch source (utm_source, else external referrer host, else
  "direct") and landing path in cookie `bc_src` (30 days). /go/[slug] copies it into `click_events.first_source` and
  `first_landing` (since 17 Dec 2026; older rows are null). Report real clicks grouped by first_source.
- **Every link we post off-site carries UTM tags**: `?utm_source=<bitcointalk|telegram|newsletter|...>&utm_medium=<forum|social|email>&utm_campaign=<yyyymmdd>`.
  Telegram channel posts and bot replies that link the site must use utm_source=telegram.

## Scoring (pick highest first)
score = impact (1-5) x confidence (1-5) / effort (1-5)
- Impact: expected Google clicks or affiliate clicks within 60 days.
- Prefer, in order: (a) fixes to pages already getting impressions (titles, intent match,
  internal links), (b) technical issues blocking indexing, (c) new pages in the gap
  (per-casino crypto bonus analyser pages, bonus mechanics), (d) link-magnet tools.
- Lenses: think as the bonuscheckr-seo-lead, content-director and product-lead skills.

## Reporting to Sergey (his rule, 26 Nov 2026)
- **No daily messages.** Daily work goes to ops/LOG.md only.
- **Twice a week, Monday and Thursday:** one small update, simple English, no em or en dashes:
  **Update, <date>.** One line on the main result.
  - Shipped: 2 to 4 bullets with links.
  - Numbers: Google clicks 7d / 28d, affiliate clicks 7d, pages shipped this week.
  - For you: only if Sergey must act.
- **Monday update also carries** "AI search visibility (proxy): X/10 web, Y/10 Perplexity" vs last week, and
- **the scorecard** vs the 90-day stop rule: Google clicks last 28 days
  (path to 300/month by 26 Feb 2027), affiliate clicks, affiliate signups (ask Sergey, he owns the
  accounts). Stop rule: under 300 Google clicks/month AND 0 affiliate signups on 26 Feb 2027 means park the site.
- **Message right away only for an issue that needs him:** site down, broken prod you could not
  fix, a needed delete or spend, an affiliate link that stopped working, a Google penalty sign.

## Known context
- Stack: Next.js 15 on Vercel (project bonuscheckr-neon, Hobby plan), Supabase project
  zmbqmhigsnymyebeygou. SEO overrides in lib/seo-overrides.ts win over DB meta.
- Affiliate clicks: /go/[slug] logs to click_events then redirects. Real clicks = not is_bot (since 4 Dec 2026 a click with no referer is marked is_bot). For rows before 4 Dec use referrer_host is not null. Stake dashboard hits matched this rule on 3 Dec (2 = 2).
- Burst rule (backlog #27, 11 Dec 2026): bots also click with a bonuscheckr.com referer, in bursts (e.g. 7 casinos in 4s from US on 11 Dec 01:45 UTC). In every report count a not-is_bot click as real only if fewer than 2 other referer clicks fall within 60s of it AND no click on a different casino falls within 5s:
  ```sql
  select count(*) real_clicks from click_events e where e.id > 4 and not e.is_bot and e.created_at > now() - interval '7 days'
    and (select count(*) from click_events o where o.referrer_host is not null and o.id <> e.id and o.created_at between e.created_at - interval '60 seconds' and e.created_at + interval '60 seconds') < 2
    and not exists (select 1 from click_events o where o.referrer_host is not null and o.id <> e.id and o.review_slug is distinct from e.review_slug and o.created_at between e.created_at - interval '5 seconds' and e.created_at + interval '5 seconds');
  ```
  A DB trigger that marks these is_bot at insert (migration click_events_burst_filter, adds column bot_reason) is drafted but not applied: the Supabase migration tool asked for confirmation on 11 Dec. Apply it when a person is present to approve.
- Competitors: casino.guru, wizardofodds, pokerlistings, lasvegasadvisor, vip-grinders.
  Our gap: per-casino crypto bonus analyser pages and deep bonus mechanics.
- Vercel custom events need Pro, so don't rely on track().

## IndexNow (added 1 Dec 2026)
- /api/indexnow (Vercel cron 05:15 UTC daily) sends every sitemap URL with lastmod in the last 26 hours to api.indexnow.org (Bing, Yandex and others; Google ignores IndexNow). Key file: /73b616d72efaee92c8784a2a9a85f5dc.txt.
- So any DB content update (last_updated = now()) is pinged the next morning automatically. Always set last_updated when you change a page.

