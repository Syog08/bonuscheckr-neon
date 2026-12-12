// Bonus data for public pages.
//
// Two sources:
// - bonus_notes (public RLS, status=published): curated one-line moves in OUR words,
//   written and reviewed by the daily runs from bonus_snapshots / tg_channel_posts.
//   Raw casino text is never shown on the site (Sergey: summarise, never word for word).
// - bonus_snapshots (no public policy, read with the service client): only the date we
//   last read the casino's promo page and the page URL, for the "Bonus watch" box.
//
// Rules: ops/PLAYBOOK.md "Bonus data". A note is news, never a verdict. Verdict numbers
// live in the review and change only after a T&C read.
import { supabase } from "./supabase";
import { admin } from "./telegram";

export type BonusNote = {
  id: number;
  eventDate: string;
  casinoSlug: string;
  casinoName: string;
  kind: "page_change" | "terms_change" | "telegram" | "mismatch" | "new_offer" | "ended";
  summary: string;
  sourceUrl: string;
};

export const KIND_LABEL: Record<BonusNote["kind"], string> = {
  page_change: "Promo page changed",
  terms_change: "Terms changed",
  telegram: "Announced on Telegram",
  mismatch: "Telegram vs terms differ",
  new_offer: "New offer",
  ended: "Offer ended",
};

type NoteRow = { id: number; event_date: string; casino_slug: string; casino_name: string; kind: BonusNote["kind"]; summary: string; source_url: string };

function toNote(r: NoteRow): BonusNote {
  return { id: r.id, eventDate: r.event_date, casinoSlug: r.casino_slug, casinoName: r.casino_name, kind: r.kind, summary: r.summary, sourceUrl: r.source_url };
}

export async function getBonusNotes(days = 14, casinoSlug?: string, limit = 100): Promise<BonusNote[]> {
  try {
    const since = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    let q = supabase
      .from("bonus_notes")
      .select("id, event_date, casino_slug, casino_name, kind, summary, source_url")
      .eq("status", "published")
      .gte("event_date", since)
      .order("event_date", { ascending: false })
      .order("id", { ascending: false })
      .limit(limit);
    if (casinoSlug) q = q.eq("casino_slug", casinoSlug);
    const { data } = await q;
    return ((data ?? []) as NoteRow[]).map(toNote);
  } catch {
    return [];
  }
}

export type BonusWatch = {
  pageCheckedAt: string | null; // latest good read of the casino's promo page
  pageUrl: string | null;
  notes: BonusNote[];           // published notes for this casino, last 30 days, max 3
};

export async function getBonusWatch(casinoSlug: string): Promise<BonusWatch | null> {
  let pageCheckedAt: string | null = null;
  let pageUrl: string | null = null;
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const { data } = await admin()
        .from("bonus_snapshots")
        .select("checked_at, url, facts")
        .eq("casino_slug", casinoSlug)
        .eq("status", 200)
        .order("checked_at", { ascending: false })
        .limit(1);
      const s = data?.[0] as { checked_at: string; url: string; facts: { page_url?: string } | null } | undefined;
      if (s) {
        pageCheckedAt = s.checked_at;
        pageUrl = s.facts?.page_url || s.url;
      }
    } catch {
      // never break a review page because watcher data is missing
    }
  }
  const notes = await getBonusNotes(30, casinoSlug, 3);
  if (!pageCheckedAt && notes.length === 0) return null;
  return { pageCheckedAt, pageUrl, notes };
}

// /bonus-changes is indexed only once it has real substance (Helpful Content: no thin pages).
export function isIndexable(notes: BonusNote[]): boolean {
  return notes.length >= 5 && new Set(notes.map((n) => n.casinoSlug)).size >= 3;
}

export function fmtDate(iso: string): string {
  const d = new Date(iso.length === 10 ? iso + "T00:00:00Z" : iso);
  return `${d.getUTCDate()} ${d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })} ${d.getUTCFullYear()}`;
}

export const TELEGRAM_CHANNEL_URL = "https://t.me/BonusCheckr";
