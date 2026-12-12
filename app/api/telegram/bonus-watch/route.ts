// Weekly cron: fetches each casino bonus page in Supabase bonus_sources, stores a
// text hash in bonus_snapshots and flags pages whose text changed since last week.
// "Casino X changed its bonus" is the best fresh content for the Telegram channel.
// It also reads the key numbers (facts) so the Telegram dashboard can show what changed.
// Sites that block bots return a non-200 status; those are logged, not retried.
import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { admin } from "@/lib/telegram";
import { readBonusFacts, type BonusFacts } from "@/lib/bonus-facts";

export const maxDuration = 120;
export const dynamic = "force-dynamic";

function pageText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = admin();
  const { data: sources, error } = await db.from("bonus_sources").select("casino_slug, url").eq("active", true);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  const results = await Promise.all(
    (sources ?? []).map(async (s) => {
      let status = 0;
      let hash: string | null = null;
      let excerpt: string | null = null;
      let facts: BonusFacts | null = null;
      try {
        const res = await fetch(s.url, {
          headers: { "user-agent": "Mozilla/5.0 (compatible; BonusCheckrBot/1.0; +https://bonuscheckr.com)" },
          signal: AbortSignal.timeout(15000),
        });
        status = res.status;
        if (res.ok) {
          const text = pageText(await res.text());
          hash = createHash("sha256").update(text).digest("hex");
          excerpt = text.slice(0, 4000);
          facts = readBonusFacts(text);
        }
      } catch {
        status = 0;
      }
      const { data: prev } = await db
        .from("bonus_snapshots").select("content_hash")
        .eq("url", s.url).not("content_hash", "is", null)
        .order("checked_at", { ascending: false }).limit(1);
      const changed = !!(hash && prev?.[0]?.content_hash && prev[0].content_hash !== hash);
      await db.from("bonus_snapshots").insert({ casino_slug: s.casino_slug, url: s.url, status, content_hash: hash, excerpt, changed, facts });
      return { url: s.url, status, changed };
    }),
  );
  return NextResponse.json({ ok: true, checked: results.length, changed: results.filter((r) => r.changed).length, results });
}
