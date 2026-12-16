import { TG_CHANNEL_URL, tgStart } from "@/lib/tg-links";

// Shown under an analyser verdict. Tracked by OutboundTracker (telegram_click) and,
// for the bot link, by the start param web_analyser in Supabase tg_events.
export default function TelegramAnalyserCTA({ verdict }: { verdict?: string }) {
  const placement = `analyser:${verdict ?? "unknown"}`;
  return (
    <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center">
      <div className="text-sm text-white/70">
        <span className="font-semibold text-white">Get verdicts like this on Telegram.</span>{" "}
        We check new and changed casino bonuses every workday. Free, 18+.
      </div>
      <div className="flex shrink-0 gap-2">
        <a
          href={TG_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-tg-target="channel"
          data-tg-placement={placement}
          className="rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-bg-base transition-colors hover:bg-accent-hover"
        >
          Join channel
        </a>
        <a
          href={tgStart("web_analyser")}
          target="_blank"
          rel="noopener noreferrer"
          data-tg-target="bot"
          data-tg-placement={placement}
          className="rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
        >
          Use the bot
        </a>
      </div>
    </div>
  );
}
