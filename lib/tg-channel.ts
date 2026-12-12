// Parses the public web view of a Telegram channel (https://t.me/s/<handle>).
// That page needs no login and lists the channel's latest ~20 posts.
export type ChannelPost = {
  post_id: number;      // number after the slash in data-post="handle/123"
  handle: string;       // handle as Telegram writes it in data-post
  posted_at: string | null;
  text: string;
  views: string | null; // as shown, e.g. "12.3K"
  has_media: boolean;
};

export function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#0*39;|&apos;|&#x0*27;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function htmlToText(html: string): string {
  return decodeEntities(html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, ""))
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function parseChannelPage(html: string): { title: string | null; subscribers: string | null; posts: ChannelPost[] } {
  const title = html.match(/class="tgme_channel_info_header_title"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  const subs = html.match(/<span class="counter_value">([^<]+)<\/span>\s*<span class="counter_type">subscribers/)?.[1];
  const posts: ChannelPost[] = [];
  const blocks = html.split('class="tgme_widget_message_wrap').slice(1);
  for (const b of blocks) {
    const id = b.match(/data-post="([^"/]+)\/(\d+)"/);
    if (!id) continue;
    const textHtml = b.match(/class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
    posts.push({
      handle: id[1],
      post_id: Number(id[2]),
      posted_at: b.match(/<time datetime="([^"]+)"/)?.[1] ?? null,
      text: htmlToText(textHtml).slice(0, 4000),
      views: b.match(/class="tgme_widget_message_views">([^<]+)</)?.[1] ?? null,
      has_media: /tgme_widget_message_(photo|video|document|roundvideo)/.test(b),
    });
  }
  return {
    title: title ? htmlToText(title) : null,
    subscribers: subs ? decodeEntities(subs) : null,
    posts,
  };
}
