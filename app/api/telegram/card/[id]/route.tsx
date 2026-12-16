// Shareable verdict card (1200x630 PNG) for a channel post.
// /api/telegram/card/<tg_posts.id> reads tg_posts.card {casino, offer, verdict, score, catch}.
// /api/telegram/card/preview?casino=..&offer=..&verdict=..&score=..&catch=.. renders from the query (for review before publishing).
// The publish cron shows it above the post as a large link preview, so it travels with every forward.
import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

const admin = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

export const runtime = "nodejs";
export const revalidate = 86400;

type Card = { casino: string; offer: string; verdict: string; score?: number | string | null; catch: string };

const TONE: Record<string, { fg: string; bg: string; label: string }> = {
  TAKE: { fg: "#00e57a", bg: "#0a1f12", label: "TAKE" },
  "ONLY IF": { fg: "#f59e0b", bg: "#2a1f05", label: "ONLY IF" },
  SKIP: { fg: "#f43f5e", bg: "#2a0a10", label: "SKIP" },
};

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

async function loadCard(id: string, q: URLSearchParams): Promise<Card | null> {
  if (id === "preview") {
    const casino = q.get("casino"), offer = q.get("offer"), verdict = q.get("verdict"), c = q.get("catch");
    if (!casino || !offer || !verdict || !c) return null;
    return { casino, offer, verdict: verdict.toUpperCase(), score: q.get("score"), catch: c };
  }
  if (!/^\d+$/.test(id)) return null;
  const { data } = await admin().from("tg_posts").select("card").eq("id", Number(id)).maybeSingle();
  const c = data?.card as Card | null;
  return c?.casino && c?.offer && c?.verdict && c?.catch ? c : null;
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const card = await loadCard(id.replace(/\.png$/, ""), req.nextUrl.searchParams);
  if (!card) return new Response("not found", { status: 404 });
  const tone = TONE[card.verdict.toUpperCase()] ?? TONE["ONLY IF"];
  const score = card.score != null && card.score !== "" ? `${Number(card.score).toFixed(1).replace(/\.0$/, "")}/10` : null;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0a0a0b", padding: "56px 64px", fontFamily: "sans-serif", color: "#f5f5f7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
            bonuscheckr<span style={{ color: "#00e57a" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#a1a1aa", letterSpacing: 2 }}>BONUS VERDICT</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 44 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: 2 }}>{clip(card.casino, 32)}</div>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 700, marginTop: 8, lineHeight: 1.15 }}>{clip(card.offer, 60)}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", marginTop: 36 }}>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: tone.fg, background: tone.bg, border: `3px solid ${tone.fg}`, borderRadius: 14, padding: "6px 28px" }}>
            {tone.label}
          </div>
          {score && <div style={{ display: "flex", fontSize: 48, fontWeight: 700, marginLeft: 28 }}>{score}</div>}
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 30 }}>
          <div style={{ display: "flex", fontSize: 22, color: tone.fg, fontWeight: 700, letterSpacing: 2 }}>THE CATCH</div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: "#e4e4e7", marginTop: 6 }}>{clip(card.catch, 120)}</div>
        </div>

        <div style={{ display: "flex", marginTop: "auto", justifyContent: "space-between", fontSize: 24, color: "#71717a" }}>
          <div style={{ display: "flex" }}>t.me/BonusCheckr · free bonus checks</div>
          <div style={{ display: "flex" }}>18+ · analysis, not advice</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "cache-control": "public, max-age=86400, s-maxage=86400" } },
  );
}
