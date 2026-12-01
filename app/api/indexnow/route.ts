// IndexNow: tells Bing, Yandex, Seznam, Naver (and others that share IndexNow)
// which pages changed, so they re-crawl fast. Google does not use IndexNow.
// Triggered daily by Vercel Cron. Sends every sitemap URL whose lastmod is in
// the last 26 hours. Run with ?all=1 (and the CRON_SECRET header) to send all.
// The key is public by design: it is served at /73b616d72efaee92c8784a2a9a85f5dc.txt.

import { NextRequest, NextResponse } from "next/server";
import sitemap from "@/app/sitemap";

export const maxDuration = 30;
export const dynamic = "force-dynamic";

const KEY = "73b616d72efaee92c8784a2a9a85f5dc";
const HOST = "bonuscheckr.com";

export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const all = req.nextUrl.searchParams.get("all") === "1";
  const now = Date.now();
  const entries = await sitemap();

  const urlList = entries
    .filter((e) => {
      if (!e.url.startsWith(`https://${HOST}`)) return false;
      if (all) return true;
      const t = e.lastModified ? new Date(e.lastModified).getTime() : 0;
      // Hub pages use "now" as lastmod on every request; skip them on daily runs.
      if (now - t < 5 * 60 * 1000) return false;
      return now - t < 26 * 60 * 60 * 1000;
    })
    .map((e) => e.url);

  if (urlList.length === 0) {
    return NextResponse.json({ ok: true, submitted: 0 });
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList,
    }),
  });

  return NextResponse.json({ ok: res.ok, status: res.status, submitted: urlList.length, urlList });
}
