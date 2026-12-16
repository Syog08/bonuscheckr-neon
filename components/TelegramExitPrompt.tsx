"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TG_CHANNEL_URL, TG_SEEN_KEY } from "@/lib/tg-links";

// Light exit-intent prompt: desktop only (fine pointer, wide screen), after 20s on the
// page, when the mouse leaves through the top of the window. Shown once per visitor
// (localStorage), never on /embed, never after the visitor clicked a Telegram link.
// A small fixed card in the corner, not a modal: no layout shift, nothing blocks reading.
export default function TelegramExitPrompt() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/embed")) return;
    try {
      if (localStorage.getItem(TG_SEEN_KEY)) return;
    } catch {
      return;
    }
    if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;
    const armedAt = Date.now() + 20_000;
    function onOut(e: MouseEvent) {
      if (e.relatedTarget || e.clientY > 0 || Date.now() < armedAt) return;
      try {
        if (localStorage.getItem(TG_SEEN_KEY)) return;
        localStorage.setItem(TG_SEEN_KEY, "prompt");
      } catch {}
      setOpen(true);
      document.removeEventListener("mouseout", onOut);
    }
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [pathname]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-label="Bonus alerts on Telegram"
      className="fixed bottom-5 right-5 z-50 w-[320px] rounded-lg border border-line-strong bg-bg-elevated p-4 shadow-2xl"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-2 top-2 h-7 w-7 rounded-md text-fg-dim transition-colors hover:text-fg"
      >
        ×
      </button>
      <div className="mb-[5px] font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
        Before you go
      </div>
      <div className="mb-[6px] pr-6 text-[14px] font-semibold text-fg">Get bonus verdicts on Telegram</div>
      <p className="mb-3 text-[13px] leading-[1.5] text-fg-muted">
        One honest verdict a workday: TAKE, ONLY IF or SKIP, with the maths. Free, 18+.
      </p>
      <a
        href={TG_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-tg-target="channel"
        data-tg-placement="exit"
        onClick={() => setOpen(false)}
        className="inline-flex items-center rounded-md bg-accent px-4 py-[9px] text-[13px] font-semibold text-bg-base transition-colors hover:bg-accent-hover"
      >
        Join the channel →
      </a>
    </div>
  );
}
