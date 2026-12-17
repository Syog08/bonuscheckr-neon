import { NextRequest, NextResponse } from "next/server";

// First-touch source tracking (free, no cookie banner data beyond a source label).
// On a visitor's first page view we store where they came from (utm_source, or the
// external referrer host, or "direct") and the landing path in a 30-day cookie.
// /go/[slug] copies it into click_events.first_source / first_landing, so every
// affiliate click can be traced to Google, Bing, Bitcointalk, Telegram, etc.
export const config = {
  matcher: ["/((?!_next/|api/|go/|favicon|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|txt|xml|js|css|woff2?)$).*)"],
};

const COOKIE = "bc_src";
const OWN_HOST = /(^|\.)bonuscheckr\.com$|\.vercel\.app$|^localhost$/;

function sourceOf(req: NextRequest): string {
  const utm = req.nextUrl.searchParams.get("utm_source");
  if (utm) return utm.toLowerCase().slice(0, 60);
  const ref = req.headers.get("referer");
  if (ref) {
    try {
      const host = new URL(ref).hostname.replace(/^www\./, "");
      if (!OWN_HOST.test(host)) return host.slice(0, 60);
    } catch {
      // ignore bad referer
    }
  }
  return "direct";
}

export function middleware(req: NextRequest) {
  if (req.cookies.has(COOKIE)) return NextResponse.next();
  // Skip prefetches and non-document requests.
  const h = req.headers;
  if (h.has("next-router-prefetch") || h.get("rsc") === "1" || (h.get("sec-purpose") || "").includes("prefetch")) {
    return NextResponse.next();
  }
  const value = `${sourceOf(req)}|${req.nextUrl.pathname.slice(0, 120)}`;
  const res = NextResponse.next();
  res.cookies.set(COOKIE, value, { maxAge: 60 * 60 * 24 * 30, path: "/", sameSite: "lax", httpOnly: true, secure: true });
  return res;
}
