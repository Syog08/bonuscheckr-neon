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

function decode(s: string): string {
  return s
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#0*39;|&apos;|&#x0*27;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function pageText(html: string): string {
  return decode(html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

// Title and description tags. Many crypto casinos render their page with JavaScript,
// so these are often the only offer text a plain fetch sees.
function pageMeta(html: string): string {
  const out: string[] = [];
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  for (const re of [
    /<meta[^>]+(?:name|property)=["'](?:og:)?description["'][^>]*content=["']([^"']*)["']/gi,
    /<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["'](?:og:)?description["']/gi,
  ]) for (const m of html.matchAll(re)) out.push(m[1]);
  if (title) out.push(title);
  return [...new Set(out.map((t) => decode(t).replace(/\s+/g, " ").trim()).filter(Boolean))].join(" . ");
}

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = admin();
  const { data: sources, error } = await db.from("bonus_sources").select("casino_slug, url").eq("active", true)
    // Telegram channels are read by their own reader, not as bonus pages
    .or("kind.is.null,kind.neq.telegram");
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
          const html = await res.text();
          const text = pageText(html);
          const meta = pageMeta(html);
          hash = createHash("sha256").update(text).digest("hex");
          excerpt = (meta ? `${meta} || ` : "") + text.slice(0, 4000);
          facts = readBonusFacts(meta ? `${meta} . ${text}` : text);
          // No offer line found: show the page's own description or title instead.
          if (!facts.headline && meta) facts.headline = meta.split(" . ")[0].slice(0, 150);
        }
      } catch {
        status = 0;
      }
      const { data: prev } = await db
        .from("bonus_snapshots").select("content_hash")
        .eq("url", s.url).not("content_hash", "is", null)
        // pages read in Chrome hash the visible text, not the raw HTML: never compare with those
        .or("facts->>method.is.null,facts->>method.neq.chrome")
        // compare with an earlier day, so a second run on the same day can't flag a false change
        .lt("checked_at", new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z").toISOString())
        .order("checked_at", { ascending: false }).limit(1);
      const changed = !!(hash && prev?.[0]?.content_hash && prev[0].content_hash !== hash);
      await db.from("bonus_snapshots").insert({ casino_slug: s.casino_slug, url: s.url, status, content_hash: hash, excerpt, changed, facts });
      return { url: s.url, status, changed };
    }),
  );
  return NextResponse.json({ ok: true, checked: results.length, changed: results.filter((r) => r.changed).length, results });
}
