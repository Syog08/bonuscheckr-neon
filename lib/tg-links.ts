// Shared Telegram link helpers for the website (client-safe, no secrets).
export const TG_CHANNEL_URL = "https://t.me/BonusCheckr";
export const TG_BOT_URL = "https://t.me/BonusCheckrBot";
export const TG_SEEN_KEY = "bc_tg_seen"; // set when a visitor clicks any Telegram link or dismisses the prompt

// Telegram start params: A-Z a-z 0-9 _ - only, max 64 chars.
export function tgStart(param: string): string {
  return `${TG_BOT_URL}?start=${param.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64)}`;
}
