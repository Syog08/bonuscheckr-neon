import Link from "next/link";
import { getAllCasinoReviews } from "@/lib/casinos";

// Homepage strip: our current casino scores, so visitors who don't paste terms
// still have a next step, and review pages get a link from the homepage.
const TONE: Record<string, string> = {
  good: "text-accent",
  fair: "text-warning",
  risky: "text-danger",
  avoid: "text-danger",
};

export default async function RatedCasinos() {
  const reviews = await getAllCasinoReviews();
  if (reviews.length === 0) return null;

  return (
    <section className="border-t border-line px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-[820px]">
        <div className="mb-[14px] flex items-end justify-between gap-3 sm:mb-[18px]">
          <div>
            <div className="mb-[4px] font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-fg-dim sm:text-[11px] sm:tracking-[0.08em]">
              Reviews
            </div>
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-fg sm:text-[22px]">
              Crypto casino bonuses we rated
            </h2>
          </div>
          <Link href="/casinos" className="shrink-0 text-[12px] font-medium text-accent hover:underline sm:text-[13px]">
            All reviews →
          </Link>
        </div>
        <div className="flex flex-col gap-2 sm:grid sm:grid-cols-2 sm:gap-[10px]">
          {reviews.map((r) => (
            <Link
              key={r.slug}
              href={`/casinos/${r.slug}`}
              className="flex items-start justify-between gap-3 rounded-lg border border-line bg-bg-surface p-[14px] transition-colors hover:border-line-strong sm:p-4"
            >
              <div>
                <div className="mb-[4px] text-[13px] font-semibold text-fg sm:text-[14px]">{r.casinoName}</div>
                <div className="text-[11px] leading-[1.5] text-fg-dim sm:text-[12px]">{r.verdictTitle}</div>
              </div>
              <div className={`font-mono text-[18px] font-bold ${TONE[r.verdict] ?? "text-fg"}`}>{r.score}</div>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-[1.5] text-fg-dim sm:text-[12px]">
          Scores come from the bonus terms: wagering, its base, time limit, max bet and cashout caps. Affiliate links never change a score.{" "}
          <Link href="/affiliate-disclosure" className="underline hover:text-fg-muted">How we earn</Link>
        </p>
      </div>
    </section>
  );
}
