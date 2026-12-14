import type { Metadata } from "next";
import { social } from "@/lib/og";
import TrustPage from "@/components/TrustPage";

const TITLE = "How We Test and Score Casino Bonuses | BonusCheckr";
const DESC =
  "How BonusCheckr reads casino bonus terms, scores them out of 10, re-checks offers and keeps affiliate deals away from the score.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://bonuscheckr.com/how-we-test" },
  ...social(TITLE, DESC, "https://bonuscheckr.com/how-we-test"),
};

const content = `A bonus is only worth what you can turn into cash. So we do not score the headline ("up to $1,000"). We score the terms that decide whether you ever see that money.

## Step 1: we read the terms on the casino's own site

Every review starts with the bonus terms on the casino's own website, not a press release or another review site. We note the date we read them. That date is shown on every review as "Terms in this review checked".

## Step 2: we turn the terms into numbers

These are the inputs that move a score most:

- **Wagering and its base.** 35x on the bonus only is half the work of 35x on deposit plus bonus. We always convert to the real amount you must bet.
- **Expected loss while wagering.** Total bets times the house edge of the games that count. If you are likely to lose more than the bonus is worth, the bonus has negative value.
- **Time limit and max bet.** A short deadline or a low bet cap cuts the chance you finish wagering.
- **Sticky or non-sticky.** Whether your own deposit stays free to withdraw, or is locked with the bonus.
- **Cashout caps and game rules.** Caps on winnings, excluded games and low game contribution.

The same maths runs in our free [bonus analyser](/) and [bonus calculator](/tools/bonus-calculator), so you can check any offer yourself.

## Step 3: the score and the verdict

We score each offer out of 10. About 60% of the score is the value maths (expected value after wagering) and about 40% is how fair the rules are (caps, deadlines, bet limits, sticky deposit).

| Verdict | What it means |
|---|---|
| Good value | Worth claiming for most players who read the terms. |
| Fair deal | Can be worth it, but one or two rules cost you real value. |
| Risky | The rules make it hard to win anything back. Only with eyes open. |
| Avoid | On average it costs more than it gives. We say so, even when we have an affiliate link. |

Very high wagering (60x or more on the real base) is always Avoid, and 40x or more can never score above Risky in the analyser, whatever the headline says.

## Step 4: we keep checking

Offers change often. Our daily checks re-read each casino's promo page and log every move on [bonus changes](/bonus-changes). Each review shows when the promo page was last checked. A score only changes after we read the full terms again, never because of a promo banner.

## What we do not do (yet)

We do not make real-money test deposits or test withdrawals for every review today. When a review includes a hands-on test, it will say so clearly. We will never write that we tested something we did not.

## Money and independence

We earn a commission when a reader signs up through some of our links. That pays for the work. It never changes a score: a casino with poor terms gets a poor score, and offers we rate Avoid never appear in our recommended lists. Details are in our [affiliate disclosure](/affiliate-disclosure).

## Play safe

Gambling should be entertainment. 18+ only. If it stops being fun, visit [begambleaware.org](https://www.begambleaware.org) or [gamblingtherapy.org](https://www.gamblingtherapy.org) for free, confidential help.`;

export default function HowWeTestPage() {
  return (
    <TrustPage
      title="How we test and score bonuses"
      kicker="Method"
      updated="Updated 14 Dec 2026"
      content={content}
      breadcrumbLabel="How we test"
    />
  );
}
