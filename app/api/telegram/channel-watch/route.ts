// Daily cron: reads the public web view (t.me/s/<handle>) of each casino's official
// Telegram channel listed in bonus_sources (kind = 'telegram') and saves new posts
// to tg_channel_posts. Casinos post reloads, drops and races there before their
// promo pages change, so this is the freshest material for the BonusCheckr channel.
// Posts are kept as data to summarise and check, never to repost word for word.
import { NextRequest, NextResponse } from "next/server";
import { admin } from "@/lib/telegram";
import { readBonusFacts } from "@/lib/bonus-facts";
import { parseChannelPage } from "@/lib/tg-channel";

export const maxDuration = 120;
export const dynamic = "force-dynamic";

const UA = "Mozilla/5.0 (compatible; BonusCheckrBot/1.0; +https://bonuscheckr.com)";

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = admin();
  const { data: sources, error } = await db.from("bonus_sources")
    .select("id, casino_slug, url").eq("active", true).eq("kind", "telegram");
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  const results = await Promise.all((sources ?? []).map(async (s) => {
    const handle = s.url.match(/t\.me\/(?:s\/)?([A-Za-z0-9_]{4,})/)?.[1];
    if (!handle) return { url: s.url, status: 0, saved: 0, note: "not a public channel link" };
    try {
      const res = await fetch(`https://t.me/s/${handle}`, {
        headers: { "user-agent": UA, "accept-language": "en" },
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) return { url: s.url, status: res.status, saved: 0 };
      const page = parseChannelPage(await res.text());
      const rows = page.posts.filter((p) => p.text || p.has_media).map((p) => ({
        source_id: s.id,
        casino_slug: s.casino_slug,
        handle: p.handle,
        post_id: p.post_id,
        posted_at: p.posted_at,
        text: p.text,
        views: p.views,
        has_media: p.has_media,
        facts: p.text ? readBonusFacts(p.text) : null,
      }));
      if (!rows.length) return { url: s.url, status: res.status, saved: 0, note: "no posts in web view" };
      // Existing posts keep their first_seen; views are refreshed.
      const { error: upErr, count } = await db.from("tg_channel_posts")
        .upsert(rows, { onConflict: "handle,post_id", count: "exact" });
      if (upErr) return { url: s.url, status: res.status, saved: 0, note: upErr.message };
      return { url: s.url, status: res.status, saved: count ?? rows.length, subscribers: page.subscribers };
    } catch (e) {
      return { url: s.url, status: 0, saved: 0, note: String(e).slice(0, 200) };
    }
  }));

  return NextResponse.json({ ok: true, channels: results.length, results });
}
