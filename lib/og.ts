import type { Metadata } from "next";

export const OG_IMAGE = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: "BonusCheckr: is that casino bonus actually worth claiming?",
};

/** Full Open Graph + X card block for a page. */
export function social(
  title: string,
  description: string,
  url: string,
  type: "website" | "article" | "profile" = "website",
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: "BonusCheckr",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
