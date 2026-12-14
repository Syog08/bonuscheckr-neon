import Link from "next/link";
import { getAllCasinoReviews } from "@/lib/casinos";
import { brandFor } from "@/lib/casino-brand";
import CasinoLogo from "@/components/CasinoLogo";

const TONE: Record<string, string> = {
  good: "text-accent",
  fair: "text-warning",
  risky: "text-danger",
  avoid: "text-danger",
};

// Compact list of our best-scored casinos with a review link and a claim link.
// Used under reviews ("try these instead") and inside guides.
// Avoid and risky verdicts are never recommended here.
export default async function CasinoPicks({
  title,
  intro,
  excludeSlug,
  limit = 3,
  minScore,
}: {
  title: string;
  intro?: string;
  excludeSlug?: string;
  limit?: number;
  minScore?: number;
}) {
  const all = await getAllCasinoReviews();
  const picks = all
    .filter((r) => r.slug !== excludeSlug)
    .filter((r) => r.verdict === "good" || r.verdict === "fair")
    .filter((r) => (minScore === undefined ? true : Number(r.score) > minScore))
    .slice(0, limit);
  if (picks.length === 0) return null;

  return (
    <section className="my-8 rounded-lg border border-line bg-bg-surface p-4 sm:p-5">
      <h2 className="text-[17px] font-bold tracking-[-0.015em] text-fg sm:text-[19px]">{title}</h2>
      {intro && <p className="mt-1 text-[13px] leading-[1.55] text-fg-muted sm:text-[14px]">{intro}</p>}
      <ul className="mt-4 flex flex-col divide-y divide-line">
        {picks.map((r) => {
          const brand = brandFor(r.casinoSlug);
          return (
            <li key={r.slug} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
              <CasinoLogo casinoSlug={r.casinoSlug} casinoName={r.casinoName} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[14px] font-semibold text-fg">{r.casinoName}</span>
                  <span className={`font-mono text-[13px] font-bold ${TONE[r.verdict]}`}>{r.score}</span>
                </div>
                {brand && <div className="text-[12px] leading-[1.45] text-fg-muted sm:text-[13px]">{brand.offer}</div>}
              </div>
              <div className="flex w-full items-center gap-2 sm:w-auto">
                <Link
                  href={`/casinos/${r.slug}`}
                  className="flex-1 rounded-md border border-line px-3 py-[8px] text-center text-[12px] font-medium text-fg-muted hover:border-line-strong hover:text-fg sm:flex-none"
                >
                  Review
                </Link>
                <Link
                  prefetch={false}
                  href={`/go/${r.slug}`}
                  rel="sponsored nofollow noopener"
                  target="_blank"
                  className="flex-1 rounded-md bg-accent px-3 py-[8px] text-center text-[12px] font-semibold text-bg-base hover:bg-accent-hover sm:flex-none"
                >
                  Claim at {r.casinoName} →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[11px] text-fg-dim">
        Sponsored links. 18+. Scores come from the terms, never from the deal we get.{" "}
        <Link href="/affiliate-disclosure" className="underline hover:text-fg-muted">How we earn</Link>
      </p>
    </section>
  );
}
