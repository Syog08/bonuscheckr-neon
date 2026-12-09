-- 9 Dec 2026: fixes after the Google November 2026 core update (10 to 24 Nov).
-- Wrong or conflicting bonus facts aligned with the casinos' own terms, read 9 Dec 2026:
--   Shuffle: https://shuffle.com/info/deposit-bonus-tcs (Version 1.0, Nov 2026)
--   Wild.io: https://wild.io/bonus-terms (terms 1.11 to 1.14)
-- Every change is a replace(); rollback = swap the two strings in each replace().

-- 1) Shuffle review: wagering base and max bet were wrong in the structured fields.
update casino_reviews set
  expected_value = 'Negative (35x on deposit + bonus)',
  total_wagering = '$70,000 on a $1,000 deposit + $1,000 bonus (35x on both, 4%-edge slots count in full)',
  terms_data = replace(replace(replace(terms_data::text,
      '"35x bonus amount"', '"35x on deposit + bonus (a $100 deposit + $100 bonus = $7,000 in wagers)"'),
      '"2% of deposit amount"', '"$10 USD equivalent per bet"'),
      '"wager × (game edge / 0.04) = progress"', '"wager × (game edge ÷ 4%) = progress, 30 days to finish"')::jsonb,
  cons = replace(cons::text,
      '"Max bet capped at 2% of deposit while wagering — very restrictive on large deposits"',
      '"Max bet $10 per wager while wagering, and no self-service forfeit button (you must ask support)"')::jsonb,
  faqs = replace(replace(faqs::text,
      'Shuffle applies a 35x wagering requirement to the bonus amount. On a $1,000 bonus that means $35,000 in qualifying wagers before any bonus winnings can be withdrawn.',
      'Shuffle applies 35x to your deposit plus the bonus. A $1,000 deposit with a $1,000 bonus means $70,000 in qualifying wagers, and you have 30 days to finish.'),
      'The maximum bet during bonus wagering is capped at 2% of your deposit amount. On a $100 deposit that is $2 per spin — very restrictive. Exceeding the max bet voids the bonus and any winnings, so check the cap before every session.',
      'The maximum bet while wagering is $10 (USD equivalent) per bet, unless the promotion says otherwise. Shuffle can remove the bonus and its winnings if you deliberately or repeatedly bet above it.')::jsonb,
  last_updated = now()
where slug = 'shuffle-welcome-bonus';

-- 2) Wild.io review: terms 1.12 let you withdraw your deposit before wagering is done.
update casino_reviews set
  terms_data = replace(terms_data::text,
      '"40x on bonus funds only, but deposit is played first and all funds stay locked until wagering is met"',
      '"40x on bonus funds only. Real money is played first, and you can withdraw your deposit early, but the bonus and its winnings are then forfeited (terms 1.11 to 1.12)"')::jsonb,
  last_updated = now()
where slug = 'wildio-welcome-package';

-- 3) Sticky vs non-sticky guide: Wild.io and BC.Game were described wrongly, Duelbits tiers conflicted with our review.
update guides set content = replace(replace(replace(replace(replace(content,
  'Most other crypto-casino welcomes are **deposit matches with heavy wagering that lock the bonus until you clear it**. Shuffle applies 35× to deposit + bonus. BitStarz and [Wild.io](/casinos/wildio-welcome-package) use 40×, and BitStarz also locks your deposit while the bonus is active (even though real money is played first).',
  'Most other crypto-casino welcomes are **deposit matches with heavy wagering that lock the bonus until you clear it**. Shuffle applies 35× to deposit + bonus, and after your first bet a cancel removes every win made while the bonus was active. BitStarz uses 40× and also locks your deposit while the bonus is active (even though real money is played first). [Wild.io](/casinos/wildio-welcome-package) also uses 40×, but its terms (1.11 to 1.12, checked 9 December 2026) play real money first and let you withdraw your deposit early, forfeiting the bonus and its winnings. That is close to non-sticky.'),
  'the four operators above are the realistic shortlist as of November 2026.',
  'the four operators above are the realistic shortlist as of December 2026, with Wild.io as a near-miss.'),
  '- Treat **[BC.Game](/casinos/bcgame-monthly-deposit-bonus)** and **Roobet** welcome matches as sticky until their terms show a separate real-money balance you can withdraw.',
  '- Treat **Roobet** welcome matches as sticky until their terms show a separate real-money balance you can withdraw. **[BC.Game](/casinos/bcgame-monthly-deposit-bonus)** works differently: its monthly deposit bonus starts locked and is released as real cash while you wager, so there is no merged pot to get stuck in.'),
  '- **[Shuffle](/casinos/shuffle-welcome-bonus)**''s deposit bonus terms apply 35× wagering to deposit + bonus (a $100 deposit with a $100 bonus means $7,000 in wagers) and a $10 max bet while wagering is active. Read the terms carefully before claiming.',
  '- **[Shuffle](/casinos/shuffle-welcome-bonus)**''s deposit bonus terms apply 35× wagering to deposit + bonus (a $100 deposit with a $100 bonus means $7,000 in wagers), a $10 max bet and a 30-day limit. You can only cancel through support, and after your first bet a cancel removes all winnings made while the bonus was active.'),
  'Its Boosted Welcome Offer awards free spins in tiers as you wager (most recent tiers):

- Wager **$50** on eligible slots → 50 free spins
- Wager **$250** → 200 free spins
- Wager **$500** → 250 free spins',
  'Its welcome offer awards free spins in stages as you wager on eligible slots. The tiers change often, so see [our Duelbits review](/casinos/duelbits-welcome-bonus) for the current ones.'),
  last_updated = now()
where slug = 'sticky-vs-non-sticky-bonuses';

-- 4) How to cancel a casino bonus: answer first, real forfeit rules at 5 casinos, accurate UK rule, FAQ.
update guides set content = replace(replace(replace(replace(content,
  'Casino bonuses aren''t always worth completing.',
  '**Quick answer:** to forfeit (cancel) a casino bonus means giving up the bonus money and its wagering requirement. You click Forfeit in the bonus or wallet section, or ask live chat. With a non-sticky bonus you keep your deposit and real-money winnings. With a sticky bonus you usually lose the bonus and everything won with it, and get back only what is left of your deposit.

Casino bonuses aren''t always worth completing.'),
  '## What Happens to Your Balance?',
  '## How Cancelling Works at 5 Crypto Casinos We Review

We read each casino''s current bonus terms on 9 December 2026. This is what cancelling actually does at each one.

| Casino | Bonus type | Can you cancel? | How | What you keep |
|---|---|---|---|---|
| [Shuffle](/casinos/shuffle-welcome-bonus) | 100% match, 35x on deposit + bonus | Yes | Ask Customer Support (no button) | Before any bet: your full deposit. After your first bet: what is left of your deposit. The bonus and all winnings made while it was active are removed |
| [Wild.io](/casinos/wildio-welcome-package) | Match + free spins, 40x on bonus | Yes | "Forfeit" button in the Bonuses section, or live chat | Your real-money balance. Bonus funds and winnings from them are removed. Real money is played first |
| [BC.Game](/casinos/bcgame-monthly-deposit-bonus) | Locked bonus, released as you wager | Nothing to cancel | None needed | Unlocked parts are already real cash. The locked part was never yours to withdraw |
| [Cloudbet](/casinos/cloudbet-welcome-package) | Rakeback and cash drops, no match | Nothing to cancel | None needed | Everything. Rewards are paid as cash; a 1x deposit turnover applies before withdrawal |
| [Stake](/casinos/stake-welcome-bonus) | No welcome bonus on the global site | Nothing to cancel | None needed | Everything |

Two details matter most:

- **Shuffle has no cancel button.** You must open live chat, and the full-deposit refund only applies if you have not placed a bet yet.
- **Wild.io lets you take your deposit out early** (terms 1.12 and 1.13), but the bonus and every win made from it go.

Rules change often. Before you cancel, ask live chat to confirm in writing which balance you will keep.

## What Happens to Your Balance?'),
  'Licensed casinos under the UKGC and most major regulators are required to provide opt-out options for active bonuses.',
  'In the UK, licensed operators must let you withdraw your own deposited money while a bonus is active (part of the fair-terms rules the CMA and UKGC enforce since 2018).'),
  '## Read next',
  '## Frequently Asked Questions

### What does forfeit bonus mean?

It means you give up a bonus before you finish its wagering requirement. The bonus balance is removed and the wagering requirement is cancelled. At most casinos, winnings made with the bonus are removed too.

### Can I cancel a bonus after I started playing?

Usually yes, but you lose more. At Shuffle, cancelling before any bet returns your full deposit. Cancelling after you started removes the bonus and every win made while it was active, and you keep only what is left of your deposit.

### Do I get my deposit back if I cancel?

With a non-sticky bonus, yes: your deposit and real-money winnings are separate and stay yours. With a sticky bonus you get back only what is left of your deposit, and sometimes nothing.

### Is it better to cancel or finish the wagering?

Run the numbers. Expected loss = remaining wagering × house edge. If what you can withdraw now is more than your expected balance after finishing, cancel.

## Read next'),
  last_updated = now()
where slug = 'how-to-cancel-casino-bonus';

-- 5) Wild.io review body and verdict: "deposit locked" claims contradicted terms 1.12 and 1.13.
update casino_reviews set content = replace(replace(replace(content,
 '$5 max bet, slots only, and your deposit locked in with the bonus.',
 '$5 max bet, slots only, and leaving early costs you the bonus and every win made with it.'),
 'One catch the welcome page doesn''t mention: Wild.io''s general bonus terms say your deposit is played first and all funds stay locked until wagering is done, so your $100 is not free to withdraw halfway through.',
 'One catch the welcome page doesn''t mention: your deposit is played first (bonus terms 1.11). You can still withdraw your deposit before wagering is done (term 1.12), but the bonus and all winnings derived from it are then forfeited. Ask live chat which winnings count as bonus winnings before you cash out.'),
 'With an active bonus you cannot request a withdrawal at all until the 40x is done, and because your deposit is locked with the bonus, that includes the deposit itself.',
 'With an active bonus, a withdrawal before the 40x is done means forfeiting the bonus and its winnings (terms 1.12 and 1.13, checked 9 December 2026). Use the Forfeit button in the Bonuses section first, then withdraw what is left.'),
 verdict_summary = replace(verdict_summary, '$5 max bet, and your deposit locked in with the bonus.', '$5 max bet, and leaving early costs you the bonus and its winnings.'),
 last_updated = now()
where slug = 'wildio-welcome-package';
