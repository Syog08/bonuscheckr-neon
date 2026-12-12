import type { Metadata } from "next";
import Link from "next/link";
import { social } from "@/lib/og";
import Breadcrumbs from "@/components/Breadcrumbs";
import { supabase } from "@/lib/supabase";
import { getBonusNotes, isIndexable, fmtDate, KIND_LABEL, TELEGRAM_CHANNEL_URL, type BonusNote } from "@/lib/bonus-data";

export const revalidate = 3600;

const URL = "https://bonuscheckr.com/bonus-changes";
const TITLE = "Crypto casino bonus changes this week (tracked) | BonusCheckr";
const DESC =
  "Which crypto casinos changed their bonus offers in the last 14 days, from our weekly checks of their promo pages and official Telegram channels. Dated, with sources.";

export async function generateMetadata(): Promise<Metadata> {
  const items = await getBonusNotes(14);
  return {
    title: TITLE,
    description: DESC,
    alternates: { canonical: URL },
    robots: isIndexable(items) ? undefined : { index: false, follow: true },
    ...social(TITLE, DESC, URL),
  };
}

function weekLabel(iso: string): string {
  const d = new Date(iso);
  const day = (d.getUTCDay() + 6) % 7; // Monday = 0
  const mon = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day));
  return `Week of ${fmtDate(mon.toISOString())}`;
}

export default async function BonusChangesPage() {
  const [items, { data: reviews }] = await Promise.all([
    getBonusNotes(14),
    supabase.from("casino_reviews").select("slug, casino_slug").eq("status", "published").eq("noindex", false),
  ]);
  const reviewOf = new Map(((reviews ?? []) as { slug: string; casino_slug: string }[]).map((r) => [r.casino_slug, r.slug]));
  const weeks = new Map<string, BonusNote[]>();
  for (const i of items) {
    const k = weekLabel(i.eventDate);
    weeks.set(k, [...(weeks.get(k) ?? []), i]);
  }
  const casinos = new Set(items.map((i) => i.casinoSlug)).size;
  const updated = items[0]?.eventDate;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Crypto casino bonus changes",
    description: DESC,
    url: URL,
    creator: { "@type": "Organization", name: "BonusCheckr", url: "https://bonuscheckr.com" },
    dateModified: updated,
    temporalCoverage: "P14D",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="px-4 pt-[18px] sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bonus changes" }]} />
        </div>
      </div>

      <section className="px-4 py-5 pb-10 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-[10px] font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-fg-dim sm:text-[11px]">
            Bonus tracker{updated ? ` · updated ${fmtDate(updated)}` : ""}
          </div>
          <h1 className="mb-[14px] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[34px]">
            Crypto casino bonus changes this week
          </h1>
          <p className="mb-4 text-[14px] leading-[1.6] text-fg-muted sm:text-[15px]">
            {items.length > 0
              ? `${items.length} bonus moves at ${casinos} crypto casinos in the last 14 days. `
              : "No bonus moves recorded in the last 14 days yet. "}
            We read each casino&apos;s promo page every week and its official Telegram channel every day, then write up what actually changed in plain words. Each line links its source.
          </p>
          <div className="mb-7 rounded-md border border-line bg-bg-surface px-[14px] py-[12px] text-[13px] leading-[1.55] text-fg-muted">
            <span className="text-fg">How to read this:</span> &ldquo;Promo page changed&rdquo; means the offer on the casino&apos;s own site changed since our last check.
            &ldquo;Announced on Telegram&rdquo; means the casino posted it in its channel; the terms may not be published yet. Neither is a verdict. Our verdicts use the full T&amp;C, see the linked review or our{" "}
            <Link href="/guides/casino-bonus-wagering-requirements" className="text-accent underline-offset-[3px] hover:underline">wagering guide</Link>.
          </div>

          {[...weeks.entries()].map(([week, list]) => (
            <div key={week} className="mb-8">
              <h2 className="mb-3 text-[20px] font-bold tracking-[-0.015em] text-fg">{week}</h2>
              <ul className="flex flex-col gap-2">
                {list.map((i) => (
                  <li key={i.id} className="rounded-md border border-line bg-bg-surface p-[14px] text-[13px] leading-[1.55] text-fg-muted sm:text-[14px]">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-fg">{i.casinoName}</span>
                      <span className="rounded-full border border-line px-[7px] py-[1px] font-mono text-[10px] uppercase tracking-[0.06em] text-fg-dim">
                        {KIND_LABEL[i.kind]}
                      </span>
                      <span className="text-[12px] text-fg-dim">{fmtDate(i.eventDate)}</span>
                    </div>
                    <div>{i.summary}</div>
                    <div className="mt-1 text-[12px]">
                      <a href={i.sourceUrl} rel="nofollow noopener noreferrer" target="_blank" className="text-accent underline-offset-[3px] hover:underline">source</a>
                      {reviewOf.get(i.casinoSlug) && (
                        <>
                          {" · "}
                          <Link href={`/casinos/${reviewOf.get(i.casinoSlug)}`} className="text-accent underline-offset-[3px] hover:underline">our {i.casinoName} verdict</Link>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="text-[13px] text-fg-dim">
            Get the verdicts as they land:{" "}
            <a href={TELEGRAM_CHANNEL_URL} rel="noopener noreferrer" target="_blank" className="text-accent underline-offset-[3px] hover:underline">BonusCheckr on Telegram</a>.
            Gambling can be addictive. 18+ only.
          </p>
        </div>
      </section>
    </>
  );
}
