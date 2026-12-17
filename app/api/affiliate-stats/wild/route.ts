// Daily Wild Partners (Affilka) stats pull (Vercel Cron 05:50 UTC).
//
// Reads the partner report for the last 14 days, grouped by day, and upserts one row per
// day into Supabase affiliate_stats (program='wildio'). Service role only, never public.
// Token: env WILDPARTNERS_STAT_TOKEN (Sergey's read-only statistics token, set in Vercel).
// Every run writes affiliate_sync_log with a small sample of the response so a format
// change is easy to spot. Auth: CRON_SECRET bearer.
import { NextRequest, NextResponse } from "next/server";
import { admin } from "@/lib/telegram";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const BASE = "https://app.wildpartners.io";
const PROGRAM = "wildio";
// Honest bot UA: the default fetch UA got a Cloudflare 403 block page on the first run (17 Dec).
const UA = "BonusCheckrBot/1.0 (+https://bonuscheckr.com; affiliate stats)";
const COLUMNS = ["visits_count", "registrations_count", "first_deposits_count", "first_deposits_sum", "deposits_sum", "ngr"];

type Json = Record<string, unknown>;

// Affilka cells are either plain values or objects like { value, currency }.
function num(v: unknown): number | null {
  if (v == null) return null;
  if (typeof v === "number") return v;
  if (typeof v === "string") return Number.isFinite(Number(v)) ? Number(v) : null;
  if (typeof v === "object") {
    const o = v as Json;
    if ("value" in o) return num(o.value);
    if ("amount" in o) return num(o.amount);
  }
  return null;
}
function cur(v: unknown): string | null {
  if (v && typeof v === "object" && "currency" in (v as Json)) return String((v as Json).currency);
  return null;
}
function dayOf(v: unknown): string | null {
  const s = typeof v === "object" && v ? String((v as Json).value ?? "") : String(v ?? "");
  const m = s.match(/\d{4}-\d{2}-\d{2}/);
  return m ? m[0] : null;
}
// Find the row array whatever the wrapper looks like: [], {rows:[]}, {rows:{data:[]}}, {data:[]}.
function rowsOf(body: unknown): Json[] {
  if (Array.isArray(body)) return body as Json[];
  const b = (body ?? {}) as Json;
  for (const k of ["rows", "data", "report"]) {
    const v = b[k];
    if (Array.isArray(v)) return v as Json[];
    if (v && typeof v === "object") {
      const inner = rowsOf(v);
      if (inner.length) return inner;
    }
  }
  return [];
}

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const token = process.env.WILDPARTNERS_STAT_TOKEN;
  const db = admin();
  if (!token) {
    await db.from("affiliate_sync_log").insert({ program: PROGRAM, ok: false, detail: "WILDPARTNERS_STAT_TOKEN not set" });
    return NextResponse.json({ ok: false, error: "token not set" }, { status: 500 });
  }

  const to = new Date();
  const from = new Date(Date.now() - 13 * 864e5);
  const qs = new URLSearchParams();
  qs.set("from", from.toISOString().slice(0, 10));
  qs.set("to", to.toISOString().slice(0, 10));
  qs.append("group_by[]", "day");
  for (const c of COLUMNS) qs.append("columns[]", c);

  let body: unknown;
  try {
    const res = await fetch(`${BASE}/api/customer/v1/partner/report?${qs}`, {
      headers: { Authorization: token, "User-Agent": UA, Accept: "application/json", "Content-Type": "application/json" },
      cache: "no-store",
    });
    const text = await res.text();
    if (!res.ok) {
      await db.from("affiliate_sync_log").insert({ program: PROGRAM, ok: false, detail: `http ${res.status} ray=${res.headers.get("cf-ray") ?? "-"} title=${(text.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "").trim().slice(0, 120)} body=${text.replace(/\s+/g, " ").slice(0, 200)}` });
      return NextResponse.json({ ok: false, status: res.status }, { status: 502 });
    }
    body = JSON.parse(text);
  } catch (e) {
    await db.from("affiliate_sync_log").insert({ program: PROGRAM, ok: false, detail: `fetch failed: ${(e as Error).message}`.slice(0, 300) });
    return NextResponse.json({ ok: false, error: "fetch failed" }, { status: 502 });
  }

  const rows = rowsOf(body);
  const upserts = rows
    .map((r) => {
      const day = dayOf(r.day ?? r.date ?? r.period);
      if (!day) return null;
      return {
        program: PROGRAM,
        day,
        visits: num(r.visits_count),
        registrations: num(r.registrations_count),
        first_deposits: num(r.first_deposits_count),
        first_deposits_sum: num(r.first_deposits_sum),
        deposits_sum: num(r.deposits_sum),
        ngr: num(r.ngr),
        currency: cur(r.deposits_sum) ?? cur(r.ngr),
        raw: r,
        fetched_at: new Date().toISOString(),
      };
    })
    .filter(Boolean);

  if (upserts.length) {
    const { error } = await db.from("affiliate_stats").upsert(upserts, { onConflict: "program,day" });
    if (error) {
      await db.from("affiliate_sync_log").insert({ program: PROGRAM, ok: false, detail: `upsert: ${error.message}` });
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }
  }
  // A small sample of the shape (first row and top-level keys), for debugging format changes.
  const sample = { keys: body && typeof body === "object" ? Object.keys(body as Json).slice(0, 10) : [], first: rows[0] ?? null };
  await db.from("affiliate_sync_log").insert({
    program: PROGRAM,
    ok: upserts.length > 0 || rows.length === 0,
    detail: `rows ${rows.length}, saved ${upserts.length}`,
    sample,
  });
  return NextResponse.json({ ok: true, rows: rows.length, saved: upserts.length });
}
