import Image from "next/image";

// Screenshots we took of each casino's own promotions page.
// Update the image and date when a new check is done (see ops/LOGOS.md for sourcing rules).
const EVIDENCE: Record<string, { src: string; w: number; h: number; url: string; date: string; note?: string }> = {
  stake: { src: "/evidence/stake.webp", w: 1000, h: 714, url: "https://stake.com/promotions", date: "14 Dec 2026" },
  shuffle: { src: "/evidence/shuffle.webp", w: 1000, h: 673, url: "https://shuffle.com/promotions", date: "14 Dec 2026", note: "The welcome offer was not on this page when we checked." },
  cloudbet: { src: "/evidence/cloudbet.webp", w: 1000, h: 569, url: "https://www.cloudbet.com/en/promotions", date: "14 Dec 2026" },
  duelbits: { src: "/evidence/duelbits.webp", w: 1000, h: 450, url: "https://duelbits.com/promotions", date: "14 Dec 2026" },
  wildio: { src: "/evidence/wildio.webp", w: 1000, h: 566, url: "https://wild.io/promotions", date: "14 Dec 2026" },
  bcgame: { src: "/evidence/bcgame.webp", w: 1000, h: 644, url: "https://bc.game/promotion", date: "14 Dec 2026" },
};

export default function PromoEvidence({ casinoSlug, casinoName }: { casinoSlug: string; casinoName: string }) {
  const e = EVIDENCE[casinoSlug];
  if (!e) return null;
  return (
    <figure className="my-6 overflow-hidden rounded-md border border-line bg-bg-surface">
      <Image
        src={e.src}
        width={e.w}
        height={e.h}
        alt={`${casinoName} promotions page as we saw it on ${e.date}`}
        className="h-auto w-full"
        loading="lazy"
      />
      <figcaption className="px-[14px] py-[10px] text-[13px] leading-[1.5] text-fg-muted">
        What we saw on{" "}
        <a href={e.url} rel="nofollow noopener" target="_blank" className="text-accent underline-offset-[3px] hover:underline">
          {casinoName}&apos;s promotions page
        </a>{" "}
        on {e.date}. {e.note ?? ""} Offers change often, so check the casino&apos;s own terms before you deposit.
      </figcaption>
    </figure>
  );
}
