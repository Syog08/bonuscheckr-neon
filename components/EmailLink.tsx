"use client";

import { useEffect, useState } from "react";

// Builds the address in the browser so it never appears in the HTML.
// Cloudflare's email obfuscation rewrites plain addresses into
// /cdn-cgi/l/email-protection links, which SEO crawlers report as broken.
export default function EmailLink({ user, domain }: { user: string; domain: string }) {
  const [addr, setAddr] = useState<string | null>(null);
  useEffect(() => setAddr(`${user}@${domain}`), [user, domain]);
  if (!addr) return <span>{user} [at] {domain}</span>;
  return (
    <a href={`mailto:${addr}`} className="text-accent underline underline-offset-2">
      {addr}
    </a>
  );
}
