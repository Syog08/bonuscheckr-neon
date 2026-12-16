// Daily cron: checks the analyser and the bot, and keeps the bot wired to this site.
// 1. Runs a known bonus through the analyser (catches silent breaks like the
//    retired-model outage of 30 Nov to 11 Dec 2026).
// 2. If TELEGRAM_BOT_TOKEN is set (production only): points the webhook at
//    /api/telegram/webhook, sets the command menu, checks the bot can post in the channel.
// Writes one row to Supabase tg_health. The daily Telegram task reads it and alerts.
import { NextRequest, NextResponse } from "next/server";
import { analyse, tg, botToken, webhookSecret, admin, WEBHOOK_URL, CHANNEL } from "@/lib/telegram";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const TEST_TERMS =
  "Welcome bonus 100% up to $500. Wagering 35x the bonus amount. Max bet $5 while wagering. Max cashout 10x bonus. 30 days to complete. Slots count 100%, table games 10%.";

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const details: Record<string, unknown> = {};

  const { status, data } = await analyse(TEST_TERMS);
  const analyserOk = status === 200 && typeof data.score === "number" && !!data.verdictType;
  details.analyser = { status, verdict: data.verdictType, score: data.score, error: data.error };

  let webhookOk: boolean | null = null;
  let botCanPost: boolean | null = null;
  if (botToken() && process.env.VERCEL_ENV === "production") {
    const info = await tg<{ url: string; last_error_message?: string; pending_update_count?: number }>("getWebhookInfo");
    details.webhook_before = info.result;
    if (info.result?.url !== WEBHOOK_URL) {
      const set = await tg("setWebhook", {
        url: WEBHOOK_URL, secret_token: webhookSecret(), allowed_updates: ["message", "callback_query"], drop_pending_updates: false,
      });
      details.setWebhook = set;
      webhookOk = set.ok;
    } else {
      webhookOk = !info.result?.last_error_message;
    }
    details.commands = await tg("setMyCommands", {
      commands: [
        { command: "start", description: "Check a bonus" },
        { command: "help", description: "How it works" },
        { command: "latest", description: "Latest channel verdicts" },
      ],
    });
    const me = await tg<{ id: number; username: string }>("getMe");
    if (me.result) {
      const member = await tg<{ status: string; can_post_messages?: boolean }>("getChatMember", { chat_id: CHANNEL, user_id: me.result.id });
      details.channel_member = member.result ?? member.description;
      botCanPost = member.result?.status === "creator" || (member.result?.status === "administrator" && member.result?.can_post_messages !== false);
    }
    // Daily subscriber count, so growth from the site box and outreach is visible over time.
    const count = await tg<number>("getChatMemberCount", { chat_id: CHANNEL });
    details.subscribers = count.result ?? count.description;
  } else {
    details.bot = botToken() ? "token set, not production" : "TELEGRAM_BOT_TOKEN not set";
  }

  await admin().from("tg_health").insert({ analyser_ok: analyserOk, webhook_ok: webhookOk, bot_can_post: botCanPost, details });
  return NextResponse.json({ ok: analyserOk, analyserOk, webhookOk, botCanPost, details });
}
