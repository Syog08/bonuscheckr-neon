// "On this page" list for long guides and reviews. Native <details> so it works
// without JavaScript; open by default, readers can fold it on phones.
export default function TableOfContents({
  items,
  extra = [],
}: {
  items: { id: string; text: string }[];
  extra?: { id: string; text: string }[];
}) {
  const all = [...items, ...extra];
  if (items.length < 4) return null;
  return (
    <details open className="group my-6 rounded-md border border-line bg-bg-surface px-4 py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-fg">
        On this page
        <span className="font-mono text-[12px] text-fg-dim group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
      </summary>
      <ol className="mt-3 grid gap-x-6 gap-y-[6px] text-[13px] leading-[1.45] sm:grid-cols-2">
        {all.map((t, i) => (
          <li key={t.id} className="flex gap-2">
            <span className="w-5 shrink-0 text-right font-mono text-[11px] leading-[1.7] text-fg-dim">{i + 1}</span>
            <a href={`#${t.id}`} className="text-fg-muted hover:text-accent">
              {t.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
