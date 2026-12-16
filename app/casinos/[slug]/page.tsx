import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { social } from "@/lib/og";
import Breadcrumbs from "@/components/Breadcrumbs";
import CasinoVerdictHero from "@/components/CasinoVerdictHero";
import TermsAtGlance from "@/components/TermsAtGlance";
import ProsCons from "@/components/ProsCons";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import MidArticleCTA from "@/components/MidArticleCTA";
import StickyAffiliateCTA from "@/components/StickyAffiliateCTA";
import Link from "next/link";
import { getCasinoReviewBySlug, getAllCasinoReviewSlugs } from "@/lib/casinos";
import BonusWatch from "@/components/BonusWatch";
import CasinoPicks from "@/components/CasinoPicks";
import TableOfContents from "@/components/TableOfContents";
import PromoEvidence from "@/components/PromoEvidence";
import { extractToc } from "@/lib/toc";
import { getBonusWatch } from "@/lib/bonus-data";
import LicenceCheck from "@/components/LicenceCheck";
import { getLicence } from "@/lib/licences";
import TelegramAlertsBox from "@/components/TelegramAlertsBox";

export async function generateStaticParams() {
  const slugs = await getAllCasinoReviewSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const review = await getCasinoReviewBySlug(slug);
  if (!review) return {};
  const url = `https://bonuscheckr.com/casinos/${review.slug}`;
  return {
    title: review.metaTitle,
    description: review.metaDescription,
    alternates: { canonical: url },
    // noindex in the database keeps the page live but out of search results.
    ...(review.noindex ? { robots: { index: false, follow: true } } : {}),
    ...social(review.metaTitle, review.metaDescription, url, "article"),
  };
}

export default async function CasinoReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const review = await getCasinoReviewBySlug(slug);
  if (!review) notFound();
  const watch = await getBonusWatch(review.casinoSlug);
  const licence = await getLicence(review.casinoSlug);

  const readTime = Math.max(1, Math.ceil(review.content.split(/\s+/).length / 220));

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Organization",
      name: review.casinoName,
      // Only facts read on the regulator's own page go into schema.
      ...(licence && licence.status !== "not_verified" && licence.licenceHolder
        ? { legalName: licence.licenceHolder }
        : {}),
      ...(licence && licence.approvedDomains[0] ? { url: `https://${licence.approvedDomains[0]}` } : {}),
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.score,
      bestRating: 10,
      worstRating: 1,
    },
    author: {
      "@type": "Person",
      name: review.author.name,
      jobTitle: review.author.expertise,
      url: `https://bonuscheckr.com/authors/${review.author.id}`,
    },
    datePublished: review.publishDate,
    dateModified: review.lastUpdated || review.publishDate,
    publisher: {
      "@type": "Organization",
      name: "BonusCheckr",
      url: "https://bonuscheckr.com",
    },
    reviewBody: review.verdictSummary,
  };

  // Split body markdown to insert mid-article CTA after first H2 section.
  const lines = review.content.split("\n");
  let secondH2Index = -1;
  let h2Count = 0;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("## ")) {
      h2Count++;
      if (h2Count === 2) {
        secondH2Index = i;
        break;
      }
    }
  }
  const bodyBeforeCTA =
    secondH2Index > -1 ? lines.slice(0, secondH2Index).join("\n") : review.content;
  const bodyAfterCTA =
    secondH2Index > -1 ? lines.slice(secondH2Index).join("\n") : "";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <div className="px-4 pt-[18px] sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Reviews", href: "/casinos" },
              { label: review.casinoName },
            ]}
          />
        </div>
      </div>

      <article className="px-4 pb-24 pt-4 sm:px-6 sm:pb-10">
        <div className="mx-auto max-w-[820px]">
          {/* Byline */}
          <div className="mb-4 flex flex-wrap items-center gap-3 text-[12px] text-fg-dim">
            <Link href={`/authors/${review.author.id}`} className="flex items-center gap-[7px]">
              <div className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-line bg-bg-surface font-mono text-[10px] font-semibold text-fg-muted">
                {review.author.initials}
              </div>
              <span className="text-fg">{review.author.name}</span>
            </Link>
            <span className="text-line-strong">·</span>
            <span>{review.updated}</span>
            <span className="text-line-strong">·</span>
            <span>{readTime} min read</span>
            <span className="text-line-strong">·</span>
            <Link href="/how-we-test" className="underline underline-offset-2 hover:text-fg-muted">How we test</Link>
          </div>

          {/* Verdict hero */}
          <CasinoVerdictHero
            casinoName={review.casinoName}
            casinoSlug={review.casinoSlug}
            score={review.score}
            verdict={review.verdict}
            verdictTitle={review.verdictTitle}
            verdictSummary={review.verdictSummary}
            affiliateUrl={review.affiliateUrl}
            affiliateCta={review.affiliateCta}
            expectedValue={review.expectedValue}
            totalWagering={review.totalWagering}
          />

          {/* Terms at glance */}
          <TermsAtGlance terms={review.termsData} />

          {watch && <BonusWatch watch={watch} termsChecked={review.lastUpdated} />}

          {licence && <LicenceCheck licence={licence} />}

          <PromoEvidence casinoSlug={review.casinoSlug} casinoName={review.casinoName} />

          {(review.verdict === "avoid" || review.verdict === "risky") && (
            <CasinoPicks
              title="Better options right now"
              intro={`We would not claim this ${review.casinoName} offer. These scored higher on the same test.`}
              excludeSlug={review.slug}
              minScore={Number(review.score)}
            />
          )}

          {/* Bonus-mechanics contextual link — strong internal signal into the two pillar guides */}
          <div className="my-5 rounded-md border border-line bg-bg-surface px-[14px] py-[12px] text-[13px] leading-[1.55] text-fg-muted sm:text-[14px]">
            First time looking at a bonus like this? Two guides decide whether it's worth claiming:{" "}
            <Link
              href="/guides/sticky-vs-non-sticky-bonuses"
              className="text-accent underline-offset-[3px] hover:underline"
            >
              sticky vs non-sticky bonuses
            </Link>{" "}
            (deposit safety) and{" "}
            <Link
              href="/guides/casino-bonus-wagering-requirements"
              className="text-accent underline-offset-[3px] hover:underline"
            >
              wagering requirements
            </Link>{" "}
            (real cost).
          </div>

          {/* Pros/cons */}
          <ProsCons pros={review.pros} cons={review.cons} />

          <TableOfContents items={extractToc(review.content)} />

          {/* Full analysis heading */}
          <h2 className="mb-4 mt-10 text-[20px] font-bold tracking-[-0.015em] text-fg sm:text-[22px]">
            The full analysis
          </h2>

          {/* Body part 1 */}
          <MarkdownRenderer content={bodyBeforeCTA} />

          {bodyAfterCTA && <MidArticleCTA />}

          {bodyAfterCTA && <MarkdownRenderer content={bodyAfterCTA} />}

          <TelegramAlertsBox kind="review" slug={review.slug} casinoName={review.casinoName} />
        </div>
      </article>

      {/* Try these instead */}
      <section className="border-t border-line bg-bg-subtle px-4 py-2 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <CasinoPicks
            title={review.verdict === "good" ? "Compare with other top scores" : "Try these instead"}
            intro="Other casinos we scored on the same bonus test, highest first."
            excludeSlug={review.slug}
          />
        </div>
      </section>

      {/* FAQ */}
      {review.faqs && review.faqs.length > 0 && (
        <>
          <section className="border-t border-line px-4 py-9 sm:px-6">
            <div className="mx-auto max-w-[820px]">
              <h2 className="mb-4 text-[20px] font-bold tracking-[-0.015em] text-fg sm:text-[22px]">
                FAQ
              </h2>
              <div className="flex flex-col gap-2">
                {review.faqs.map((item: { q: string; a: string }, i: number) => (
                  <details
                    key={i}
                    className="rounded-md border border-line bg-bg-surface p-4 sm:p-[18px]"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-2 font-semibold text-fg">
                      <span>{item.q}</span>
                      <span className="ml-4 font-mono text-[12px] font-bold text-accent">+</span>
                    </summary>
                    <p className="mt-3 text-[13px] leading-[1.65] text-fg-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: review.faqs.map((item: { q: string; a: string }) => ({
                  "@type": "Question",
                  name: item.q,
                  acceptedAnswer: { "@type": "Answer", text: item.a },
                })),
              }),
            }}
          />
        </>
      )}

      {/* Mobile sticky CTA */}
      <StickyAffiliateCTA
        affiliateUrl={review.affiliateUrl}
        casinoName={review.casinoName}
        score={review.score}
      />
    </>
  );
}
