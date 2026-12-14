import Link from "next/link";
import { getAllCasinoReviews } from "@/lib/casinos";
import { brandFor } from "@/lib/casino-brand";
import CasinoLogo from "@/components/CasinoLogo";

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
          {reviews.map((r) => {
            const brand = brandFor(r.casinoSlug);
            const recommend = r.verdict === "good" || r.verdict === "fair";
            return (
              <div
                key={r.slug}
                className="flex flex-col gap-3 rounded-lg border border-line bg-bg-surface p-[14px] transition-colors hover:border-line-strong sm:p-4"
              >
                <Link href={`/casinos/${r.slug}`} className="flex items-start gap-3">
                  <CasinoLogo casinoSlug={r.casinoSlug} casinoName={r.casinoName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="mb-[2px] text-[13px] font-semibold text-fg sm:text-[14px]">{r.casinoName}</div>
                    <div className="text-[12px] leading-[1.45] text-fg-muted">{brand?.offer ?? r.verdictTitle}</div>
                  </div>
                  <div className={`font-mono text-[18px] font-bold ${TONE[r.verdict] ?? "text-fg"}`}>{r.score}</div>
                </Link>
                <div className="flex items-center justify-between gap-3 border-t border-line pt-[10px] text-[12px]">
                  <Link href={`/casinos/${r.slug}`} className="text-fg-dim hover:text-fg-muted">
                    {recommend ? "Read review" : "Why we say avoid"}
                  </Link>
                  {recommend && (
                    <Link
                      prefetch={false}
                      href={`/go/${r.slug}`}
                      rel="sponsored nofollow noopener"
                      target="_blank"
                      className="font-semibold text-accent hover:underline"
                    >
                      Claim at {r.casinoName} →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] leading-[1.5] text-fg-dim sm:text-[12px]">
          Scores come from the bonus terms: wagering, its base, time limit, max bet and cashout caps. Claim links are sponsored (18+) and never change a score.{" "}
          <Link href="/affiliate-disclosure" className="underline hover:text-fg-muted">How we earn</Link>
        </p>
      </div>
    </section>
  );
}
