// Daily cron: publishes reviewed posts from Supabase tg_posts to the channel.
// The daily Telegram task writes rows with status 'approved' only after
// telegram-content-reviewer approves them. This route only sends what is approved.
import { NextRequest, NextResponse } from "next/server";
import { tg, admin, CHANNEL, SITE } from "@/lib/telegram";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const db = admin();
  const { data: due, error } = await db
    .from("tg_posts").select("id, body, card")
    .eq("status", "approved").is("published_at", null)
    .lte("publish_after", new Date().toISOString())
    .order("publish_after", { ascending: true }).limit(2);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  const results = [];
  for (const p of due ?? []) {
    // Verdict card (tg_posts.card) shows above the text as a large link preview, so it
    // stays attached when people forward the post. No card = plain text post as before.
    const preview = p.card
      ? { link_preview_options: { url: `${SITE}/api/telegram/card/${p.id}`, prefer_large_media: true, show_above_text: true } }
      : {};
    const r = await tg<{ message_id: number }>("sendMessage", { chat_id: CHANNEL, text: p.body, parse_mode: "HTML", ...preview });
    if (r.ok && r.result) {
      await db.from("tg_posts").update({ status: "published", published_at: new Date().toISOString(), tg_message_id: r.result.message_id }).eq("id", p.id);
      results.push({ id: p.id, ok: true, message_id: r.result.message_id });
    } else {
      await db.from("tg_posts").update({ status: "error", review_note: `publish failed: ${r.description}` }).eq("id", p.id);
      results.push({ id: p.id, ok: false, error: r.description });
    }
  }
  return NextResponse.json({ ok: true, published: results });
}
