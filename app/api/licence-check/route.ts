// Weekly licence re-check (Vercel Cron, Mon 05:45 UTC).
//
// Re-reads each CGA (Curaçao) register page we store in casino_licences.verify_url and
// compares the status and approved domains with what we published. It never rewrites
// the public facts: on a change it sets needs_review=true and the growth run confirms
// it with a seal click in Chrome (ops/PLAYBOOK.md "Licence checks"). Anjouan validator
// links only work from a fresh seal click, so those rows are re-checked by hand monthly.
import { NextRequest, NextResponse } from "next/server";
import { admin } from "@/lib/telegram";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const UA = "Mozilla/5.0 (compatible; BonusCheckrBot/1.0; +https://bonuscheckr.com)";

type Row = {
  id: number;
  casino_slug: string;
  register_status: string | null;
  approved_domains: string[] | null;
  verify_url: string | null;
};

function lines(html: string): string[] {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

// The licence block reads "Status" then the value on the next line; the domain table
// has "<domain>" then "Approved". We take the last "Status" label (the licence block).
function parseCga(html: string): { status: string | null; domains: string[] } {
  const l = lines(html);
  let status: string | null = null;
  l.forEach((s, i) => {
    if (s === "Status" && l[i + 1] && l[i + 1] !== "Domain") status = l[i + 1];
  });
  const domains: string[] = [];
  l.forEach((s, i) => {
    if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(s) && /^approved$/i.test(l[i + 1] ?? "")) domains.push(s.toLowerCase());
  });
  return { status, domains: Array.from(new Set(domains)) };
}

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = admin();
  const { data, error } = await db
    .from("casino_licences")
    .select("id, casino_slug, register_status, approved_domains, verify_url")
    .eq("regulator", "cga")
    .not("verify_url", "is", null);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  const results: Array<{ casino: string; result: string }> = [];
  for (const r of (data ?? []) as Row[]) {
    let result: string;
    let needsReview = false;
    try {
      const res = await fetch(r.verify_url!, { headers: { "user-agent": UA, "accept-language": "en" }, cache: "no-store" });
      if (!res.ok) {
        result = `http ${res.status}`;
      } else {
        const { status, domains } = parseCga(await res.text());
        if (!status) {
          result = "page read, status not found";
        } else {
          const lost = (r.approved_domains ?? []).map((d) => d.toLowerCase()).filter((d) => !domains.includes(d));
          const changed = (r.register_status ?? "").toLowerCase() !== status.toLowerCase();
          needsReview = changed || lost.length > 0;
          result = needsReview
            ? `CHANGED: status "${r.register_status}" -> "${status}"${lost.length ? `, domains missing: ${lost.join(", ")}` : ""}`
            : `same: ${status}`;
        }
      }
    } catch (e) {
      result = `fetch failed: ${(e as Error).message}`.slice(0, 200);
    }
    // A failed read is not a change: needs_review only goes up on a real change.
    const update: Record<string, unknown> = { auto_checked_at: new Date().toISOString(), auto_result: result };
    if (needsReview) update.needs_review = true;
    await db.from("casino_licences").update(update).eq("id", r.id);
    results.push({ casino: r.casino_slug, result });
  }
  return NextResponse.json({ ok: true, checked: results.length, results });
}
