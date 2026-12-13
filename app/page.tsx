import type { Metadata } from "next";
import { social } from "@/lib/og";
import BonusAnalyser from "@/components/BonusAnalyser";
import ValuePropCards from "@/components/ValuePropCards";
import RealityCheck from "@/components/RealityCheck";
import GuideTeasers from "@/components/GuideTeasers";
import RatedCasinos from "@/components/RatedCasinos";

// Casino scores on the homepage come from the database; refresh hourly.
export const revalidate = 3600;

const HOME_TITLE = "BonusCheckr — Is that casino bonus actually worth claiming?";
const HOME_DESC =
  "Paste casino bonus terms or drop a screenshot. Get an instant EV-based verdict before you deposit. Built for crypto casino players.";

export const metadata: Metadata = {
  alternates: { canonical: "https://bonuscheckr.com/" },
  ...social(HOME_TITLE, HOME_DESC, "https://bonuscheckr.com/"),
};

const HOME_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://bonuscheckr.com/#organization",
      name: "BonusCheckr",
      url: "https://bonuscheckr.com/",
      logo: "https://bonuscheckr.com/icon.svg",
      image: "https://bonuscheckr.com/og-default.png",
      description:
        "Independent analysis of crypto casino bonus terms: wagering maths, expected value and honest verdicts.",
      founder: { "@type": "Person", name: "Sergio T.", url: "https://bonuscheckr.com/authors/sergio-t" },
    },
    {
      "@type": "WebSite",
      "@id": "https://bonuscheckr.com/#website",
      name: "BonusCheckr",
      url: "https://bonuscheckr.com/",
      publisher: { "@id": "https://bonuscheckr.com/#organization" },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSONLD) }}
      />
      {/* Hero */}
      <section className="px-4 pt-7 pb-[18px] text-center sm:px-6 sm:pt-14 sm:pb-8">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-[14px] inline-flex items-center gap-[6px] rounded-full border border-line bg-bg-surface px-[10px] py-[5px] font-mono text-[10px] font-medium tracking-[0.04em] text-fg-muted sm:mb-[18px] sm:text-[11px]">
            <span className="h-[5px] w-[5px] rounded-full bg-accent" aria-hidden="true" />
            Crypto · no-KYC friendly
          </div>
          <h1 className="mb-[10px] text-display-lg text-fg sm:mb-[14px] sm:text-display-xl">
            Is this casino bonus <span className="text-accent">actually</span>{" "}
            worth claiming?
          </h1>
          <p className="mx-auto max-w-[520px] px-2 text-[13px] leading-[1.5] text-fg-muted sm:text-[15px]">
            Snap the terms or paste them. Get an instant verdict before you deposit.
          </p>
        </div>
      </section>

      {/* Analyser input */}
      <section className="px-4 pb-[14px] sm:px-6 sm:pb-4">
        <div className="mx-auto max-w-[680px]">
          <BonusAnalyser />
        </div>
      </section>

      {/* Value props */}
      <section className="border-t border-line px-4 py-7 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-[820px]">
          <ValuePropCards />
        </div>
      </section>

      {/* Our casino scores */}
      <RatedCasinos />

      {/* Reality check */}
      <RealityCheck />

      {/* Guide teasers */}
      <GuideTeasers />
    </>
  );
}
