// "Get bonus alerts on Telegram" box at the end of every casino review and guide.
// Tracking:
// - Bot link carries a start param (web_r_<slug> / web_g_<slug>), logged in Supabase tg_events on /start.
// - Both links carry data-tg-placement; OutboundTracker sends a Vercel "telegram_click" event
//   with target (channel|bot) and placement, so channel joins from the site are countable too
//   (t.me channel links cannot carry a start param).
const CHANNEL_URL = "https://t.me/BonusCheckr";
const BOT_URL = "https://t.me/BonusCheckrBot";

// Telegram start params: A-Z a-z 0-9 _ - only, max 64 chars.
export function tgStartParam(kind: "review" | "guide", slug: string): string {
  const clean = slug.replace(/[^A-Za-z0-9_-]/g, "_");
  return `web_${kind === "review" ? "r" : "g"}_${clean}`.slice(0, 64);
}

export default function TelegramAlertsBox({
  kind,
  slug,
  casinoName,
}: {
  kind: "review" | "guide";
  slug: string;
  casinoName?: string;
}) {
  const placement = `${kind}:${slug}`;
  const botHref = `${BOT_URL}?start=${tgStartParam(kind, slug)}`;
  const lead =
    kind === "review" && casinoName
      ? `Casinos change bonus terms quietly. When ${casinoName} or another casino launches or changes an offer, we read the T&C and post a short verdict.`
      : "We read new casino bonus terms every workday and post a short verdict: TAKE, ONLY IF or SKIP, with the maths.";
  return (
    <aside
      aria-label="Bonus alerts on Telegram"
      className="my-8 rounded-lg border border-line-strong bg-bg-surface p-[18px] sm:p-5"
    >
      <div className="mb-[5px] font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
        Bonus alerts on Telegram
      </div>
      <div className="mb-[6px] text-[15px] font-semibold text-fg sm:text-[16px]">
        Get honest bonus verdicts before you deposit
      </div>
      <p className="mb-4 text-[13px] leading-[1.55] text-fg-muted sm:text-[14px]">
        {lead} Free, no affiliate links in the channel, 1 post a day at most. 18+.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-tg-target="channel"
          data-tg-placement={placement}
          className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-[10px] text-[13px] font-semibold text-bg-base transition-colors hover:bg-accent-hover"
        >
          Join the channel →
        </a>
        <a
          href={botHref}
          target="_blank"
          rel="noopener noreferrer"
          data-tg-target="bot"
          data-tg-placement={placement}
          className="inline-flex items-center justify-center rounded-md border border-line-strong px-4 py-[10px] text-[13px] font-medium text-fg transition-colors hover:border-accent-ring hover:text-accent"
        >
          Check a bonus in the bot
        </a>
      </div>
    </aside>
  );
}
