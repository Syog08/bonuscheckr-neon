// Per-casino display data for lists: logo file and a short offer line.
// Logos come from each casino's own website (see ops/LOGOS.md for source and date).
// Offer lines are short summaries of the terms in casino_reviews.terms_data (checked 14 Dec 2026).
// When a review's terms change, update the line here too.

export interface CasinoBrand {
  logo?: string; // path under /public, wide wordmark or mark, drawn on a dark tile
  offer: string; // one-line bonus headline
  facts: string[]; // 1-2 short facts that decide the value
}

export const CASINO_BRANDS: Record<string, CasinoBrand> = {
  cloudbet: {
    logo: "/logos/cloudbet.svg",
    offer: "Up to $2,500 in rakeback and cash drops over 30 days",
    facts: ["Not a deposit match", "10% rakeback on every bet"],
  },
  stake: {
    logo: "/logos/stake.svg",
    offer: "No welcome bonus: $100K daily races and VIP rakeback",
    facts: ["No wagering on race prizes", "No minimum deposit"],
  },
  bcgame: {
    offer: "Monthly deposit bonus, up to 360% over 4 stages",
    facts: ["Min deposit $5", "Bonus unlocks in parts as you play"],
  },
  duelbits: {
    logo: "/logos/duelbits.svg",
    offer: "Up to 500 free spins, winnings paid as cash",
    facts: ["Spins unlock after $200 to $1,000 wagered", "No wagering on spin wins"],
  },
  wildio: {
    offer: "Up to 350% + 200 free spins over 3 deposits",
    facts: ["40x on the bonus", "7 days to finish"],
  },
  shuffle: {
    logo: "/logos/shuffle.svg",
    offer: "100% up to $1,000, no longer shown on the site (13 Dec)",
    facts: ["35x on deposit + bonus", "$10 max bet"],
  },
};

export function brandFor(casinoSlug: string): CasinoBrand | undefined {
  return CASINO_BRANDS[casinoSlug];
}
