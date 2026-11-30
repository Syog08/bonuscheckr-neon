# Competitor watch: 2026-11-30

Sources: WebSearch (US), WebFetch, Semrush (US db). Ahrefs SERP overview refused ("Insufficient plan").
Caveat: WebSearch lists results in its own order, not Google's live ranking. True Google top 6 is shown only where Semrush had data.

## Top findings
1. **VIP-Grinders now does maths on per-casino pages.** Its BC.Game bonus-code page (updated 2026-11-24) works through the rakeback formula, wagered x edge x 1%, with a real $102 test and a table of turnover by edge (Crash 1% → $90k wagered to release $9). This is the closest thing to bonuscheckr's angle so far. Its Wild.io page (dated 2026-04-06, page also says "November 2026") lists terms (40x, 7 days, 170% up to $8k) but gives no EV.
2. **The bonus.com calculator stops at turnover.** bonus.com/online-casinos/calculator (updated 2026-01-08) takes deposit, match %, WR, bonus vs bonus+deposit and contribution %. It outputs only bonus amount and amount to wager: no EV, no expected loss, no sticky/non-sticky. Its cancel-bonus page (also 2026-01-08) has no maths and never mentions sticky. lcb.org's calculator has the same limits and shows no date.
3. **No top result on sticky vs non-sticky does the EV maths.** PokerListings (updated 2026-09-11) has the best page: worked turnover examples, a parachute example, a max-cashout example, a comparison table and a 6-question FAQ. Its claim that non-sticky gives "significantly higher EV" is asserted, not computed. LasVegasAdvisor's sticky article is paywalled (last updated 2024-01-25, Arnold Snyder).
4. **casino.guru and wizardofodds did not appear in any of the 7 SERPs** we searched, and no new bonus-mechanics pages from them turned up in the last 30 days. The SERPs are full of parasite/partner pages (tech-insider, businesscloud, sailgp, sigma.world, dotesports), which suggests low-authority pages can rank.
5. **Volumes are small.** Semrush US: non sticky bonus 170/mo (KD 46), sticky vs non sticky 20, bc game rakeback 20. Wagering requirement calculator, how wagering is calculated, free spins vs bonus money and wild.io casino bonus show 0 or no data. These are long-tail plays, not traffic plays.

## 1. Who ranks (top 5)
| Query | Top 5 |
|---|---|
| non sticky bonus (Semrush, Google US) | casino.betmgm.com blog; casinogrounds.com; youtube.com (video); thespike.gg; lionbonuses.com |
| sticky vs non sticky bonus (WebSearch; Semrush no data) | pokerlistings.com; sailgp.com; tech-insider.org; insider-gaming.com; businesscloud.co.uk (lasvegasadvisor #12) |
| wagering requirement calculator (WebSearch) | wordpress.org plugin; dotesports.com; casinos.com; **bonus.com calculator**; lcb.org calculator (playusa tool also listed) |
| how wagering is calculated (WebSearch) | dotesports.com; sro.vic.gov.au (tax, off-intent); casino intercom help docs; sigma.world; pokernews.com |
| free spins vs bonus money (WebSearch) | yogonet.com; programminginsider.com; breakingthelines.com; irishcentral.com; gambling.com |
| bc game rakeback (WebSearch) | pokerstrategy.com (BC Poker); **vip-grinders.com**; deucescracked.com; somuchpoker.com; pokerlistings.com (BCPoker news) |
| wild.io casino bonus (WebSearch) | cryptoslate.com; **vip-grinders.com**; sportsboom.com; readwrite.com; cryptomaniaks.com |
Our competitors in these results: pokerlistings (sticky, bc game), vip-grinders (wild.io, bc game, plus how-casino-bonuses-work in the non-sticky list), bonus.com (calculator), lasvegasadvisor (sticky, low).

## 2. SERP features
- **non sticky bonus:** Semrush flags feature codes 9, 36 and 52 on this SERP. By Semrush's legend these should be video, related searches and AI Overview; verify in the Semrush UI. YouTube ranks #3 organically. No featured snippet (11) or People Also Ask (21) flagged.
- **The other 6 queries:** Semrush returned no data, and WebSearch does not expose SERP features. Not verified, so not reported. A manual Google check or a paid Ahrefs/Semrush SERP pull is needed.
- **Competitor pages built for snippets or PAA:** PokerListings uses a FAQ block (6 questions), bonus.com uses FAQ and examples, and VIP-Grinders uses a table of contents and term tables.

## 3. Gaps a maths-first site can fill (per query)
- **non sticky bonus / sticky vs non sticky:** Nobody computes EV. Add a side-by-side expected-value worked example with the same deposit, bonus, WR and RTP under sticky vs non-sticky. Show the parachute probability, i.e. the chance of busting vs hitting a withdrawal threshold before using bonus funds. Add a small sticky/non-sticky toggle calculator. A short explainer video would compete for the video slot (YouTube is #3).
- **wagering requirement calculator:** Every calculator found (bonus.com, lcb, playusa) outputs turnover only. Our calculator should output expected loss (turnover x house edge), net EV (bonus minus expected loss) and probability of completion, and should handle sticky vs non-sticky, max bet, max cashout and game weighting. A "should I cancel this bonus" result would beat bonus.com's text-only cancel page.
- **how wagering is calculated:** The SERP is generic guides and casino help docs. Add a worked formula table: WR on bonus vs on deposit+bonus, how contribution % multiplies turnover, and expected-loss rows by RTP (96/97/98/99%). Add a HowTo/FAQ schema block.
- **free spins vs bonus money:** The top results are opinion pieces with no numbers. Convert spins to cash (spins x stake x RTP), apply WR on winnings and compare with $X match money at equal cost. Give a break-even table, e.g. "50 spins @ $0.20 at 35x is worth ~$Y vs $10 bonus at 40x".
- **bc game rakeback:** Results are mostly about BC Poker. Only VIP-Grinders models casino rakeback. Add a rakeback-by-game table (Crash/Dice/Limbo/slots edge → $ released per $1k wagered) and an interactive "turnover needed to unlock stage N" tool. VIP-Grinders' new page (11-24) is the bar to beat.
- **wild.io casino bonus:** Reviews list terms (40x, 7 days, tiered match) but give no EV. Publish per-tier EV: 1st deposit $20/$100/$500 → bonus, turnover and expected loss at 96% RTP. Flag the 7-day window as turnover per day ($500 deposit → $34k in 7 days ≈ $4.9k/day). Mark sticky/max-bet as "not disclosed" with our verification.

## Unreachable / not verified
- dotesports wagering guide: fetch failed (client error).
- LasVegasAdvisor article body: paywalled.
- casino.guru, wizardofodds: not seen in these SERPs. No recent pages found via search. Not fetched directly.
