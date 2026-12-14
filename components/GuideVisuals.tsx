// Small visual explainers for key guides. Pure HTML/CSS bars, no images, so they
// load instantly and read well on phones. Numbers match the worked examples in the
// guide text: $100 deposit, 100% match, 35x wagering, 4% house edge (sticky guide),
// 30x wagering (wagering guide).

function Bar({ label, value, pct, tone }: { label: string; value: string; pct: number; tone: "accent" | "warning" | "danger" | "muted" }) {
  const color = { accent: "bg-accent", warning: "bg-warning", danger: "bg-danger", muted: "bg-fg-faint" }[tone];
  return (
    <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-center gap-3 text-[12px] sm:text-[13px]">
      <span className="text-fg-muted">{label}</span>
      <div className="flex items-center gap-2">
        <div className="h-[10px] rounded-full bg-bg-elevated" style={{ width: "100%" }}>
          <div className={`h-[10px] rounded-full ${color}`} style={{ width: `${pct}%` }} />
        </div>
        <span className="w-[64px] shrink-0 text-right font-mono font-semibold text-fg">{value}</span>
      </div>
    </div>
  );
}

function Frame({ title, children, note }: { title: string; children: React.ReactNode; note: string }) {
  return (
    <figure className="my-7 rounded-lg border border-line bg-bg-surface p-4 sm:p-5">
      <figcaption className="mb-4 text-[14px] font-semibold text-fg sm:text-[15px]">{title}</figcaption>
      {children}
      <p className="mt-4 text-[12px] leading-[1.5] text-fg-dim">{note}</p>
    </figure>
  );
}

function StickyVsNonSticky() {
  return (
    <Frame
      title="Sticky vs non-sticky: where your $100 deposit sits"
      note="Worked example: $100 deposit, 100% match, 35x wagering on the bonus, 4% house edge. Full maths in the section below."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-line bg-bg-subtle p-3">
          <div className="mb-2 text-[12px] font-semibold text-danger">Sticky: one locked balance</div>
          <div className="flex h-9 overflow-hidden rounded-md text-[11px] font-semibold">
            <div className="flex w-1/2 items-center justify-center bg-fg-faint text-fg">$100 yours</div>
            <div className="flex w-1/2 items-center justify-center bg-warning text-bg-base">$100 bonus</div>
          </div>
          <p className="mt-2 text-[12px] leading-[1.5] text-fg-muted">Both locked until $3,500 is wagered. Expected value: <strong className="text-danger">−$40</strong>.</p>
        </div>
        <div className="rounded-md border border-line bg-bg-subtle p-3">
          <div className="mb-2 text-[12px] font-semibold text-accent">Non-sticky: two balances, yours first</div>
          <div className="flex h-9 gap-1 text-[11px] font-semibold">
            <div className="flex w-1/2 items-center justify-center rounded-md bg-accent text-bg-base">$100 yours, free</div>
            <div className="flex w-1/2 items-center justify-center rounded-md border border-dashed border-warning text-warning">$100 bonus, waits</div>
          </div>
          <p className="mt-2 text-[12px] leading-[1.5] text-fg-muted">Win first and you can cash out. Bonus only plays if your deposit is gone. Expected value: <strong className="text-accent">$0 or better</strong>.</p>
        </div>
      </div>
    </Frame>
  );
}

function WageringBase() {
  return (
    <Frame
      title="Same 30x, double the work: what the wagering base does"
      note="Worked example: $100 deposit, $100 bonus, 30x wagering. Bars show total bets you must place."
    >
      <div className="flex flex-col gap-3">
        <Bar label="30x bonus only" value="$3,000" pct={50} tone="accent" />
        <Bar label="30x deposit + bonus" value="$6,000" pct={100} tone="danger" />
      </div>
    </Frame>
  );
}

const VISUALS: Record<string, () => React.ReactElement> = {
  "sticky-vs-non-sticky-bonuses": StickyVsNonSticky,
  "casino-bonus-wagering-requirements": WageringBase,
  "bonus-only-vs-deposit-bonus-wagering": WageringBase,
};

export default function GuideVisual({ slug }: { slug: string }) {
  const V = VISUALS[slug];
  return V ? <V /> : null;
}
