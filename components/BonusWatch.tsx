import Link from "next/link";
import type { BonusWatch as Watch } from "@/lib/bonus-data";
import { fmtDate, KIND_LABEL, TELEGRAM_CHANNEL_URL } from "@/lib/bonus-data";

// "Bonus watch" box on casino review pages: when we last checked the terms and the
// promo page, plus curated notes (our words) about recent moves. It never restates
// verdict numbers: those change only after a T&C read (ops/PLAYBOOK.md "Bonus data").
export default function BonusWatch({ watch, termsChecked }: { watch: Watch; termsChecked: string | null }) {
  const a = "text-accent underline-offset-[3px] hover:underline";
  return (
    <section className="my-5 rounded-md border border-line bg-bg-surface px-[14px] py-[12px] text-[13px] leading-[1.55] text-fg-muted sm:text-[14px]">
      <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-fg-dim sm:text-[11px]">
        Bonus watch
      </div>
      <ul className="flex flex-col gap-[6px]">
        {termsChecked && (
          <li>
            <span className="text-fg">Terms in this review checked:</span> {fmtDate(termsChecked)}
          </li>
        )}
        {watch.pageCheckedAt && watch.pageUrl && (
          <li>
            <span className="text-fg">Casino promo page last checked:</span> {fmtDate(watch.pageCheckedAt)}{" "}
            (<a href={watch.pageUrl} rel="nofollow noopener noreferrer" target="_blank" className={a}>source</a>)
          </li>
        )}
        {watch.notes.map((n) => (
          <li key={n.id}>
            <span className="text-fg">{KIND_LABEL[n.kind]}, {fmtDate(n.eventDate)}:</span> {n.summary}{" "}
            (<a href={n.sourceUrl} rel="nofollow noopener noreferrer" target="_blank" className={a}>source</a>)
          </li>
        ))}
      </ul>
      <div className="mt-2 text-[12px] text-fg-dim">
        All recent moves: <Link href="/bonus-changes" className={a}>crypto casino bonus changes</Link>
        {" · "}
        Daily verdicts: <a href={TELEGRAM_CHANNEL_URL} rel="noopener noreferrer" target="_blank" className={a}>BonusCheckr on Telegram</a>
      </div>
    </section>
  );
}
