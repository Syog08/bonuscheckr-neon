// Telegram helpers for @BonusCheckrBot and the t.me/BonusCheckr channel.
// The bot token lives only in the Vercel env var TELEGRAM_BOT_TOKEN (set by Sergey).
import { createHash } from "crypto";
import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { POST as analyseRoute } from "@/app/api/analyse/route";

export const CHANNEL = "@BonusCheckr";
export const CHANNEL_URL = "https://t.me/BonusCheckr";
export const SITE = "https://bonuscheckr.com";
export const WEBHOOK_URL = `${SITE}/api/telegram/webhook`;

export function botToken(): string | null {
  return process.env.TELEGRAM_BOT_TOKEN?.trim() || null;
}

// Derived from the token so there is no second secret to manage.
export function webhookSecret(): string | null {
  const t = botToken();
  return t ? createHash("sha256").update(`${t}:webhook`).digest("hex").slice(0, 32) : null;
}

export async function tg<T = unknown>(method: string, body: Record<string, unknown> = {}): Promise<{ ok: boolean; result?: T; description?: string }> {
  const t = botToken();
  if (!t) return { ok: false, description: "TELEGRAM_BOT_TOKEN not set" };
  const res = await fetch(`https://api.telegram.org/bot${t}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

export function admin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
}

export function userHash(id: number | string): string {
  return createHash("sha256").update(`bc-tg:${id}`).digest("hex").slice(0, 16);
}

export async function logEvent(user: number | string | null, event: string, param?: string | null, meta?: Record<string, unknown>) {
  try {
    await admin().from("tg_events").insert({ user_hash: user == null ? null : userHash(user), event, param: param ?? null, meta: meta ?? null });
  } catch (e) {
    console.error("tg_events insert failed", e);
  }
}

export const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---- Analyser ----

export type Stat = { value: string; label: string; severity: string };
export type Analysis = {
  verdictTitle?: string; verdictType?: "good" | "fair" | "risky" | "avoid"; score?: number; confidence?: string;
  summary?: string; evPercent?: number | null; stats?: Record<string, Stat>;
  traps?: { severity: string; title: string; detail: string }[]; positives?: string[]; error?: string;
};

export async function analyse(terms: string): Promise<{ status: number; data: Analysis }> {
  const req = new NextRequest(`${SITE}/api/analyse`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ terms }),
  });
  const res = await analyseRoute(req);
  return { status: res.status, data: (await res.json()) as Analysis };
}

const VERDICT_LABEL: Record<string, string> = { good: "TAKE", fair: "ONLY IF", risky: "SKIP", avoid: "SKIP" };

export function isNotBonus(a: Analysis) {
  return a.verdictTitle === "Not a bonus";
}

export function formatVerdict(a: Analysis): string {
  if (a.error) return "Sorry, the checker is having a problem right now. Please try again in a few minutes.";
  if (isNotBonus(a)) {
    return "I could not find bonus terms in that message.\n\nPaste the full terms of one offer, for example:\n<i>100% up to $500, 35x wagering on the bonus, max bet $5, 30 days, slots 100%.</i>";
  }
  const s = a.stats ?? {};
  const lines: string[] = [];
  lines.push(`<b>${esc(a.verdictTitle)}</b>`);
  lines.push(`Verdict: <b>${VERDICT_LABEL[a.verdictType ?? ""] ?? "ONLY IF"}</b>${a.score != null ? `  (${a.score}/10)` : ""}`);
  lines.push("");
  const row = (k: string, label: string, suffix = "") => {
    if (s[k]?.value && s[k].value !== "N/A") lines.push(`• ${label}: ${esc(s[k].value)}${suffix}`);
  };
  row("wagering", "Wagering");
  row("maxCashout", "Max cashout");
  row("maxBet", "Max bet");
  row("rakeback", "Rakeback");
  if (a.evPercent != null) lines.push(`• Expected value: ${a.evPercent > 0 ? "+" : ""}${a.evPercent}% of your deposit`);
  const traps = (a.traps ?? []).slice(0, 3);
  if (traps.length) {
    lines.push("");
    for (const t of traps) lines.push(`⚠️ <b>${esc(t.title)}</b>: ${esc(t.detail)}`);
  }
  if (a.summary) {
    lines.push("");
    lines.push(esc(a.summary));
  }
  if (a.confidence === "low") lines.push("\n<i>Some key terms were missing, so this verdict is low-confidence.</i>");
  lines.push("");
  lines.push("<i>Analysis of the terms, not advice. 18+.</i>");
  return lines.join("\n");
}

export const verdictKeyboard = {
  inline_keyboard: [
    [{ text: "📢 Daily verdicts channel", url: CHANNEL_URL }],
    [{ text: "📖 How bonuses really work", url: `${SITE}/guides?utm_source=telegram&utm_medium=bot&utm_campaign=verdict` }],
  ],
};

export const START_TEXT =
  "Paste any casino bonus terms and I will tell you, honestly, if it is worth taking.\n\nFree. No signup. I never hold your money. 18+.";

export const HELP_TEXT =
  "<b>How to use me</b>\n\n1. Copy the bonus terms from the casino (wagering, max bet, max cashout, time limit, game weights).\n2. Paste them here as one message.\n3. You get a verdict: TAKE, ONLY IF or SKIP, with the maths.\n\n/latest shows our newest channel verdicts.\n\nWe never ask for money, logins or personal data. 18+.";

export const startKeyboard = {
  inline_keyboard: [
    [{ text: "📢 Daily verdicts channel", url: CHANNEL_URL }],
    [{ text: "❓ How it works", callback_data: "help" }, { text: "🆕 Latest verdicts", callback_data: "latest" }],
  ],
};
