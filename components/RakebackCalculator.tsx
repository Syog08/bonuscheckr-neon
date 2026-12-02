"use client";

import { useMemo, useState } from "react";

type Model = "edge" | "turnover";

const GAMES = [
  { id: "slots", label: "Slots (96.5% RTP)", edge: 3.5 },
  { id: "roulette", label: "European roulette", edge: 2.7 },
  { id: "dice", label: "Dice / crash (1% edge)", edge: 1 },
  { id: "blackjack", label: "Blackjack (basic strategy)", edge: 0.5 },
  { id: "custom", label: "Custom", edge: 0 },
];

function money(n: number): string {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  const small = abs < 100 && !Number.isInteger(abs);
  return `${sign}$${abs.toLocaleString("en-US", {
    minimumFractionDigits: small ? 2 : 0,
    maximumFractionDigits: small ? 2 : 0,
  })}`;
}

function pct(n: number): string {
  return `${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}%`;
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-[6px] block text-[12px] font-medium text-fg-muted">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-fg-faint">{hint}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-md border border-line bg-bg-subtle px-3 py-[9px] font-mono text-[14px] text-fg focus:border-accent-ring focus:outline-none";

export default function RakebackCalculator() {
  const [wagered, setWagered] = useState(10000);
  const [game, setGame] = useState("slots");
  const [edge, setEdge] = useState(3.5);
  const [model, setModel] = useState<Model>("edge");
  const [rate, setRate] = useState(10);
  const [rakeWager, setRakeWager] = useState(0);

  const r = useMemo(() => {
    const e = Math.max(0, edge) / 100;
    const expectedLoss = wagered * e;
    // "edge": casino pays rate% of its expected profit (wagered x house edge).
    // "turnover": casino pays rate% of everything you wager, whatever the game.
    const gross = model === "edge" ? expectedLoss * (rate / 100) : wagered * (rate / 100);
    // Wagering on the rakeback itself costs turnover x house edge.
    const clearingCost = Math.min(gross, gross * Math.max(0, rakeWager) * e);
    const net = gross - clearingCost;
    const netLoss = expectedLoss - net;
    const effectiveEdge = wagered > 0 ? (netLoss / wagered) * 100 : 0;
    const offset = expectedLoss > 0 ? (net / expectedLoss) * 100 : 0;
    return { expectedLoss, gross, clearingCost, net, netLoss, effectiveEdge, offset };
  }, [wagered, edge, model, rate, rakeWager]);

  const num = (set: (n: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) =>
    set(Number(e.target.value) || 0);

  return (
    <div className="rounded-lg border border-line bg-bg-surface p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Field label="Amount wagered ($)" hint="Total bets, not deposits">
          <input type="number" min={0} value={wagered} onChange={num(setWagered)} className={inputCls} />
        </Field>
        <Field label="Game">
          <select
            value={game}
            onChange={(e) => {
              setGame(e.target.value);
              const g = GAMES.find((x) => x.id === e.target.value);
              if (g && g.id !== "custom") setEdge(g.edge);
            }}
            className={inputCls}
          >
            {GAMES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="House edge (%)" hint="100% minus RTP">
          <input
            type="number"
            step="0.1"
            min={0}
            max={100}
            value={edge}
            onChange={(e) => {
              setGame("custom");
              setEdge(Number(e.target.value) || 0);
            }}
            className={inputCls}
          />
        </Field>
        <Field label="Rakeback is paid on">
          <select value={model} onChange={(e) => setModel(e.target.value as Model)} className={inputCls}>
            <option value="edge">House edge (most casinos)</option>
            <option value="turnover">Total wagered (flat)</option>
          </select>
        </Field>
        <Field label="Rakeback rate (%)" hint={model === "edge" ? "Often 5% to 25%" : "Usually 0.05% to 0.3%"}>
          <input type="number" step="0.01" min={0} value={rate} onChange={num(setRate)} className={inputCls} />
        </Field>
        <Field label="Wagering on rakeback (x)" hint="0 = paid as cash">
          <input type="number" min={0} value={rakeWager} onChange={num(setRakeWager)} className={inputCls} />
        </Field>
      </div>

      <div className="mt-5 rounded-md border border-accent-ring bg-accent-tint p-4">
        <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
          Your rakeback
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Expected loss", money(r.expectedLoss)],
            ["Rakeback paid", money(r.net)],
            ["Net expected loss", money(r.netLoss)],
            ["Effective edge", pct(r.effectiveEdge)],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-[11px] text-fg-dim">{k}</div>
              <div className="font-mono text-[17px] font-semibold text-fg">{v}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] leading-[1.5] text-fg-muted">
          Rakeback covers <span className="font-mono text-fg">{pct(r.offset)}</span> of your expected loss.
          {r.clearingCost > 0 &&
            ` Wagering on the rakeback costs about ${money(r.clearingCost)} of the ${money(r.gross)} paid.`}
          {r.netLoss < 0 && " At this rate rakeback is bigger than the house edge. Check the terms: offers like this rarely exist."}
        </p>
      </div>

      <p className="mt-3 text-[11px] leading-[1.5] text-fg-faint">
        Expected values only. Real results swing a lot around them. Rakeback lowers the house edge, it never removes it.
        18+. Gamble responsibly.
      </p>
    </div>
  );
}
