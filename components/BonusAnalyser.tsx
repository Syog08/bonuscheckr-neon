"use client";

import { useState } from "react";
import TelegramAnalyserCTA from "@/components/TelegramAnalyserCTA";
import LiveVerdictCard from "./LiveVerdictCard";
import { track } from "@vercel/analytics";

interface AnalysisResult {
  verdictTitle: string;
  verdictType: "good" | "fair" | "risky" | "avoid";
  score: number;
  summary: string;
  stats: {
    wagering: { value: string; label: string; severity: "low" | "medium" | "high" };
    maxCashout: { value: string; label: string; severity: "low" | "medium" | "high" };
    maxBet: { value: string; label: string; severity: "low" | "medium" | "high" };
    ev: { value: string; label: string; severity: "low" | "medium" | "high" };
  };
  traps: { severity: "low" | "medium" | "high"; title: string; detail: string }[];
  positives: string[];
}

// Sample terms for the "Try an example" button: a typical crypto casino welcome offer,
// not a real casino's text. Lets first-time visitors see a verdict in one click.
const EXAMPLE_TERMS =
  "Welcome bonus: 100% match up to $500 on your first deposit (min $20). Wagering: 40x the bonus amount. Bonus funds valid for 7 days. Max bet while wagering: $5. Max cashout from bonus: 10x the bonus. Slots count 100%, live casino and table games count 10%. Sticky bonus: deposit and bonus are locked together until wagering is complete.";

export default function BonusAnalyser() {
  const [termsInput, setTerms] = useState("");
  const [isExample, setIsExample] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  async function handleAnalyse(input?: string) {
    const terms = input ?? termsInput;
    if (terms.trim().length < 10) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/analyse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ terms }),
      });
      const data = await res.json();
      if (!res.ok) {
        track("analyse_bonus", { result: "error" });
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      track("analyse_bonus", { result: "ok", verdict: data.verdictType ?? "unknown" });
      setResult(data);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleExample() {
    setTerms(EXAMPLE_TERMS);
    setIsExample(true);
    track("analyse_example");
    handleAnalyse(EXAMPLE_TERMS);
  }

  function handleReset() {
    setTerms("");
    setIsExample(false);
    setResult(null);
    setError(null);
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 space-y-4">
        <div>
          <label className="text-white font-semibold text-sm block mb-1">
            Paste Bonus Terms
          </label>
          <p className="text-white/40 text-xs mb-3">
            Copy the T&Cs from any casino bonus page and paste them below.
          </p>
          <textarea
            value={termsInput}
            onChange={(e) => {
              setTerms(e.target.value);
              setIsExample(false);
            }}
            placeholder="e.g. 100% match up to 200. 35x wagering on bonus. Max bet 5. Games excluded: live casino, jackpots..."
            rows={7}
            className="w-full rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm p-4 resize-none focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleAnalyse()}
            disabled={loading || termsInput.trim().length < 10}
            className="flex-1 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Analysing…
              </span>
            ) : (
              "Analyse Bonus"
            )}
          </button>
          {!termsInput && !loading && (
            <button
              onClick={handleExample}
              className="px-4 py-3 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/30 text-sm font-medium transition-colors"
            >
              Try an example
            </button>
          )}
          {(result || error) && (
            <button
              onClick={handleReset}
              className="px-4 py-3 rounded-xl border border-white/10 text-white/50 hover:text-white hover:border-white/30 text-sm font-medium transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>
      {error && (
        <div className="rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-400 text-sm">
          {error}
        </div>
      )}
      {result && isExample && (
        <p className="text-center text-xs text-white/40">
          Example terms, not a real casino. Paste your own offer above to check it.
        </p>
      )}
      {result && <LiveVerdictCard result={result} />}
      {result && !isExample && <TelegramAnalyserCTA verdict={result.verdictType} />}
    </div>
  );
}
