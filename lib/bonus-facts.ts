// Free, rule-based reading of the key bonus numbers from a promo / T&C page's text.
// Used by the weekly bonus watcher so the dashboard can show WHAT changed
// (wagering, cashout cap, match %, max bonus, free spins, min deposit, time limit),
// not only THAT the page changed. It reads the first match of each pattern, so it
// can miss or misread terms on busy pages: treat it as a hint, never as a verdict.

export type BonusFacts = {
  wagering: string | null;     // "40x"
  max_cashout: string | null;  // "$500" or "10x"
  match_pct: string | null;    // "100%"
  max_bonus: string | null;    // "$1,000" / "1 BTC"
  free_spins: string | null;   // "50"
  min_deposit: string | null;  // "$20"
  time_limit: string | null;   // "30 days"
  headline: string | null;     // first promo line, e.g. "Welcome bonus 100% up to $1,000 + 50 free spins"
};

const AMOUNT = String.raw`(?:[$€£]\s?[\d][\d,.]*(?:\s?[kK])?|[\d][\d,.]*\s?(?:USD|EUR|USDT|USDC|BTC|ETH|GBP|CAD|AUD|mBTC)\b)`;

const PATTERNS: Record<Exclude<keyof BonusFacts, "headline">, RegExp[]> = {
  wagering: [
    /(?:wager(?:ing)?|playthrough|play-through|rollover|turnover)(?:\s+requirements?)?(?:\s+(?:of|is|are|at))?\s*[:=]?\s*(?:x\s?)?(\d{1,3})\s?(?:x|×|times)\b/i,
    /\b(\d{1,3})\s?(?:x|×|times)\s+(?:the\s+)?(?:wager(?:ing)?|playthrough|rollover|turnover)/i,
    /\bwager(?:ed)?\s+(\d{1,3})\s?(?:x|×|times)/i,
    /(?:wager(?:ing)?|playthrough|play-through|rollover)(?:\s+requirements?)?\s*:?\s*[x×]\s?(\d{1,3})\b/i,
  ],
  max_cashout: [
    new RegExp(String.raw`max(?:imum)?\.?\s+(?:cash\s?-?out|withdrawal|win(?:nings?)?|conversion)(?:\s+(?:amount|limit))?(?:\s+(?:of|is|from|:))?\s*:?\s*(${AMOUNT}|\d{1,3}\s?(?:x|×|times))`, "i"),
  ],
  match_pct: [/\b(\d{2,3})\s?%\s*(?:deposit\s+)?(?:match|bonus|up\s+to|first\s+deposit|welcome)/i],
  max_bonus: [new RegExp(String.raw`up\s+to\s+(${AMOUNT})`, "i")],
  free_spins: [/\b(\d{1,4})\s*(?:free\s+spins|FS\b|bonus\s+spins)/i],
  min_deposit: [new RegExp(String.raw`min(?:imum)?\.?\s+deposit(?:\s+(?:of|is|amount))?\s*:?\s*(${AMOUNT})`, "i")],
  time_limit: [/(?:within|valid\s+for|expires?\s+(?:in|after)|in)\s+(\d{1,3})\s+days?\b/i],
};

function tidy(v: string): string {
  return v.replace(/[.,]+$/, "").replace(/\s+/g, " ").replace(/\s?(x|×|times)$/i, "x").trim();
}

// The first bit of text that reads like the offer itself, cut to one short line.
const HEADLINE = /(?:welcome\s+(?:bonus|offer|package|pack)|\d{2,3}\s?%\s*(?:deposit\s+)?(?:match|bonus|up\s+to)|up\s+to\s+[$€£]?\s?\d|\d{1,4}\s*free\s+spins|rakeback|cashback)/i;

function readHeadline(text: string): string | null {
  const m = HEADLINE.exec(text);
  if (!m) return null;
  // Step back a few words to keep "Claim a $2,500" before "Welcome Package", but never past a separator.
  const back = text.slice(Math.max(0, m.index - 30), m.index);
  const cut = Math.max(...[". ", " | ", ": ", " - ", "! "].map((sep) => { const i = back.lastIndexOf(sep); return i < 0 ? -1 : i + sep.length; }));
  const start = cut >= 0 ? m.index - back.length + cut : m.index - back.length === 0 ? 0 : m.index;
  let line = text.slice(start, m.index + 140);
  line = line.split(/(?<=[.!?])\s| \| /)[0].trim();
  return line.length > 150 ? line.slice(0, 147).replace(/\s\S*$/, "") + "…" : line;
}

export function readBonusFacts(text: string): BonusFacts {
  const out = { headline: readHeadline(text) } as BonusFacts;
  for (const key of Object.keys(PATTERNS) as (Exclude<keyof BonusFacts, "headline">)[]) {
    let val: string | null = null;
    for (const re of PATTERNS[key]) {
      const m = text.match(re);
      if (m?.[1]) { val = tidy(m[1]); break; }
    }
    if (val && key === "wagering" && !val.endsWith("x")) val += "x";
    if (val && key === "match_pct") val += "%";
    if (val && key === "time_limit") val += " days";
    out[key] = val;
  }
  return out;
}
