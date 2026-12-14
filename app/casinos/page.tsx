import type { Metadata } from "next";
import { social } from "@/lib/og";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getAllCasinoReviews } from "@/lib/casinos";
import { brandFor } from "@/lib/casino-brand";
import CasinoLogo from "@/components/CasinoLogo";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Crypto Casino Bonus Reviews, Scored on the Terms | BonusCheckr",
  description:
    "Honest reviews of crypto and offshore casinos. Good, fair, risky, or avoid — scored on the bonus terms that actually matter.",
  alternates: { canonical: "https://bonuscheckr.com/casinos" },
  ...social("Crypto Casino Bonus Reviews, Scored on the Terms | BonusCheckr", "Honest reviews of crypto and offshore casinos. Good, fair, risky, or avoid — scored on the bonus terms that actually matter.", "https://bonuscheckr.com/casinos"),
};

const VERDICT_PILL: Record<string, { bg: string; border: string; text: string; label: string }> = {
  good: { bg: "bg-accent-tint", border: "border-accent-ring", text: "text-accent", label: "Good value" },
  fair: { bg: "bg-[#2a1f0a]", border: "border-[#5a4a1f]", text: "text-warning", label: "Fair deal" },
  risky: { bg: "bg-[#2a1410]", border: "border-[#6a2a26]", text: "text-danger", label: "Risky" },
  avoid: { bg: "bg-danger-dim", border: "border-danger", text: "text-danger", label: "Avoid" },
};

export default async function CasinosIndexPage() {
  const reviews = await getAllCasinoReviews();

  return (
    <>
      <div className="px-4 pt-[18px] sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Reviews" },
            ]}
          />
        </div>
      </div>

      <section className="px-4 py-5 pb-10 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-[10px] font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-fg-dim sm:text-[11px]">
            Casino reviews
          </div>
          <h1 className="mb-[14px] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-fg sm:mb-[18px] sm:text-[34px]">
            Crypto casinos, rated honestly
          </h1>
          <p className="mb-7 text-[14px] leading-[1.6] text-fg-muted sm:text-[15px]">
            Good, fair, risky, or avoid. Every verdict is based on the terms that actually decide whether you walk away with money. No 8/10 for everyone.
          </p>
          <p className="-mt-4 mb-6 text-[12px] text-fg-dim">
            Ranked by score. Claim links are sponsored; they never change a score. 18+.{" "}
            <Link href="/how-we-test" className="underline hover:text-fg-muted">How we test</Link>
          </p>

          {reviews.length === 0 ? (
            <div className="rounded-md border border-line bg-bg-surface p-5 text-[14px] text-fg-muted">
              Reviews are being migrated. Check back shortly.
            </div>
          ) : (
            <ol className="flex flex-col gap-3">
              {reviews.map((r, i) => {
                const pill = VERDICT_PILL[r.verdict];
                const brand = brandFor(r.casinoSlug);
                const recommend = r.verdict === "good" || r.verdict === "fair";
                return (
                  <li
                    key={r.slug}
                    className="rounded-lg border border-line bg-bg-surface p-[14px] sm:p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-4 shrink-0 pt-[10px] text-center font-mono text-[12px] text-fg-dim">{i + 1}</span>
                      <CasinoLogo casinoSlug={r.casinoSlug} casinoName={r.casinoName} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link href={`/casinos/${r.slug}`} className="text-[15px] font-semibold text-fg hover:underline sm:text-[16px]">
                              {r.casinoName}
                            </Link>
                            <div
                              className={`ml-2 inline-flex items-center gap-[5px] rounded-full border ${pill.border} ${pill.bg} px-[7px] py-[2px] align-middle font-mono text-[9px] font-semibold uppercase tracking-[0.06em] ${pill.text}`}
                            >
                              {pill.label}
                            </div>
                          </div>
                          <div className={`font-mono text-[22px] font-bold leading-none ${pill.text}`}>
                            {r.score}
                            <span className="text-[11px] font-medium text-fg-dim">/10</span>
                          </div>
                        </div>
                        {brand && (
                          <>
                            <div className="mt-[6px] text-[14px] font-medium text-fg">{brand.offer}</div>
                            <ul className="mt-[6px] flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg-muted sm:text-[13px]">
                              {brand.facts.map((f) => (
                                <li key={f} className="flex items-center gap-[6px]">
                                  <span className="h-[4px] w-[4px] rounded-full bg-fg-dim" aria-hidden="true" />
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                        <div className="mt-[6px] text-[12px] leading-[1.45] text-fg-dim sm:text-[13px]">{r.verdictTitle}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2 sm:ml-[108px]">
                      <Link
                        href={`/casinos/${r.slug}`}
                        className="flex-1 rounded-md border border-line px-3 py-[9px] text-center text-[13px] font-medium text-fg-muted hover:border-line-strong hover:text-fg sm:flex-none sm:px-4"
                      >
                        {recommend ? "Read review" : "Why we say avoid"}
                      </Link>
                      {recommend && (
                        <Link
                          prefetch={false}
                          href={`/go/${r.slug}`}
                          rel="sponsored nofollow noopener"
                          target="_blank"
                          className="flex-1 rounded-md bg-accent px-3 py-[9px] text-center text-[13px] font-semibold text-bg-base hover:bg-accent-hover sm:flex-none sm:px-4"
                        >
                          Claim at {r.casinoName} →
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          <div className="mt-8 rounded-md border border-line bg-bg-surface p-5">
            <h2 className="mb-3 text-[17px] font-bold tracking-[-0.015em] text-fg sm:text-[19px]">How we score a casino bonus</h2>
            <p className="mb-3 text-[13px] leading-[1.6] text-fg-muted sm:text-[14px]">
              We read the bonus terms on the casino&apos;s own site and score the offer out of 10 on what it costs you to turn it into cash. The main inputs:
            </p>
            <ul className="mb-3 list-disc space-y-1 pl-5 text-[13px] leading-[1.6] text-fg-muted sm:text-[14px]">
              <li><strong className="text-fg">Wagering and its base.</strong> 35x on the bonus only is half the work of 35x on deposit plus bonus.</li>
              <li><strong className="text-fg">Expected loss while wagering.</strong> Total bets times the house edge, compared with the bonus you get.</li>
              <li><strong className="text-fg">Time limit and max bet.</strong> Short deadlines and low bet caps cut the chance you finish.</li>
              <li><strong className="text-fg">Sticky or non-sticky, and cashout caps.</strong> Whether your own deposit stays free, and whether wins are capped.</li>
            </ul>
            <p className="text-[13px] leading-[1.6] text-fg-muted sm:text-[14px]">
              Every review shows the date we last checked the terms. Offers change often, so we re-check reviews and log changes on{" "}
              <Link href="/bonus-changes" className="text-accent hover:underline">bonus changes</Link>. Some links are affiliate links; they never change a score (
              <Link href="/affiliate-disclosure" className="text-accent hover:underline">affiliate disclosure</Link>). Want to check an offer we have not reviewed?{" "}
              <Link href="/" className="text-accent hover:underline">Paste its terms into the analyser</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
