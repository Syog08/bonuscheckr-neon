// Webhook for @BonusCheckrBot. Telegram calls this for every message and button press.
// Verified with the secret_token header that /api/telegram/health sets on setWebhook.
import { NextRequest, NextResponse } from "next/server";
import {
  tg, webhookSecret, logEvent, analyse, formatVerdict, isNotBonus, verdictKeyboard,
  START_TEXT, HELP_TEXT, startKeyboard, admin, esc, CHANNEL_URL,
} from "@/lib/telegram";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

type Msg = { message_id: number; chat: { id: number; type: string }; from?: { id: number; is_bot?: boolean }; text?: string };
type Update = { message?: Msg; callback_query?: { id: string; from: { id: number }; data?: string; message?: Msg } };

async function send(chatId: number, text: string, reply_markup?: unknown) {
  return tg("sendMessage", { chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true, reply_markup });
}

async function latestText(): Promise<string> {
  const { data } = await admin()
    .from("tg_posts").select("title, tg_message_id, published_at")
    .eq("status", "published").order("published_at", { ascending: false }).limit(3);
  if (!data?.length) return `No verdicts posted yet. Join the channel to get them first: ${CHANNEL_URL}`;
  return "<b>Latest verdicts</b>\n\n" + data
    .map((p) => `• <a href="${CHANNEL_URL}/${p.tg_message_id}">${esc(p.title)}</a>`).join("\n");
}

export async function POST(req: NextRequest) {
  const secret = webhookSecret();
  if (!secret || req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const update = (await req.json()) as Update;

  try {
    if (update.callback_query) {
      const cq = update.callback_query;
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      const chatId = cq.message?.chat.id;
      if (!chatId) return NextResponse.json({ ok: true });
      await logEvent(cq.from.id, "button", cq.data ?? null);
      if (cq.data === "help") await send(chatId, HELP_TEXT);
      else if (cq.data === "latest") await send(chatId, await latestText());
      return NextResponse.json({ ok: true });
    }

    const m = update.message;
    if (!m?.text || m.chat.type !== "private" || m.from?.is_bot) return NextResponse.json({ ok: true });
    const text = m.text.trim();
    const user = m.from?.id ?? m.chat.id;

    if (text.startsWith("/start")) {
      const param = text.split(/\s+/)[1] ?? null;
      await logEvent(user, "start", param);
      await send(m.chat.id, START_TEXT, startKeyboard);
      return NextResponse.json({ ok: true });
    }
    if (text.startsWith("/help")) {
      await logEvent(user, "help");
      await send(m.chat.id, HELP_TEXT, startKeyboard);
      return NextResponse.json({ ok: true });
    }
    if (text.startsWith("/latest")) {
      await logEvent(user, "latest");
      await send(m.chat.id, await latestText());
      return NextResponse.json({ ok: true });
    }
    if (text.startsWith("/")) {
      await send(m.chat.id, HELP_TEXT);
      return NextResponse.json({ ok: true });
    }
    if (text.length < 20) {
      await logEvent(user, "too_short");
      await send(m.chat.id, "Please paste the full bonus terms (wagering, max bet, max cashout, time limit). /help shows an example.");
      return NextResponse.json({ ok: true });
    }

    await tg("sendChatAction", { chat_id: m.chat.id, action: "typing" });
    const { status, data } = await analyse(text.slice(0, 6000));
    const notBonus = status === 200 && isNotBonus(data);
    await logEvent(user, status !== 200 ? "analyse_error" : notBonus ? "not_bonus" : "analyse", null, {
      verdict: data.verdictType ?? null, score: data.score ?? null, status,
    });
    await send(m.chat.id, formatVerdict(status === 200 ? data : { error: data.error ?? "error" }), notBonus ? undefined : verdictKeyboard);
  } catch (e) {
    console.error("telegram webhook error", e);
  }
  // Always 200 so Telegram does not retry and spam the user.
  return NextResponse.json({ ok: true });
}
