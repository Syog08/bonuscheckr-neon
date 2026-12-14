import { brandFor } from "@/lib/casino-brand";

// Fixed-size dark tile so rows line up and nothing shifts when a logo is added.
// Falls back to the casino's initial when we have no official logo file yet.
const SIZES = {
  sm: "h-8 w-[60px]",
  md: "h-10 w-[76px]",
  lg: "h-12 w-[92px]",
} as const;

export default function CasinoLogo({
  casinoSlug,
  casinoName,
  size = "md",
}: {
  casinoSlug: string;
  casinoName: string;
  size?: keyof typeof SIZES;
}) {
  const logo = brandFor(casinoSlug)?.logo;
  return (
    <div
      className={`${SIZES[size]} flex shrink-0 items-center justify-center rounded-md border border-line bg-bg-elevated px-2 py-[6px]`}
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={`${casinoName} logo`}
          width={76}
          height={40}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-mono text-[15px] font-bold text-fg" aria-hidden="true">
          {casinoName.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}
