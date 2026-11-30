"use client";

import { useState } from "react";
import {
  AlertCircle,
  Loader2,
  RotateCcw,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import { SAMPLE_CASES } from "@/lib/sample-cases";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import type { AnalyzeApiResponse, OpportunityCategory } from "@/types/analysis";

const CATEGORY_OPTIONS: Array<{ value: OpportunityCategory; label: string }> = [
  { value: "internship", label: "Internship Offer" },
  { value: "job", label: "Job Recruitment Message" },
  { value: "whatsapp_telegram", label: "WhatsApp / Telegram Message" },
  { value: "linkedin", label: "LinkedIn Recruiter Message" },
  { value: "scholarship", label: "Scholarship Opportunity" },
  { value: "freelance", label: "Freelance / Work-From-Home" },
];

export function OpportunityScanner() {
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<OpportunityCategory>("internship");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeApiResponse | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const trimmed = message.trim();
    if (!trimmed) {
      setError("Please paste an internship, job, or recruitment message before scanning.");
      return;
    }
    if (trimmed.length < 15) {
      setError("Please enter at least 15 characters so the scanner has enough context.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, category }),
      });

      const data = (await response.json()) as AnalyzeApiResponse & { error?: string };

      if (!response.ok) {
        setResult(null);
        setError(data.error ?? "Unable to analyze the message right now.");
        return;
      }

      setResult(data);
    } catch {
      setResult(null);
      setError("Network error while contacting the analysis server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setMessage("");
    setError(null);
    setResult(null);
  }

  function handleLoadSample(sampleId: string) {
    const found = SAMPLE_CASES.find((item) => item.id === sampleId);
    if (!found) return;
    setCategory(found.category);
    setMessage(found.message);
    setError(null);
    setResult(null);
  }

  return (
    <section id="scanner" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-cyan-500/25 bg-[#09152e]/95 p-5 shadow-2xl shadow-cyan-950/30 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Opportunity Message Scanner
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">
              Verify Any Offer Before You Respond
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Paste a message from WhatsApp, Telegram, LinkedIn, or email to inspect
              transparent scam indicators.
            </p>
          </div>
        </div>

        {/* Sample Test Cases */}
        <div className="mb-5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Load Sample Test Cases:
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_CASES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleLoadSample(sample.id)}
                className="rounded-lg border border-slate-700 bg-[#050d1f] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-300"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="opportunity-category"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Opportunity Category
              </label>
              <select
                id="opportunity-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as OpportunityCategory)}
                className="w-full rounded-xl border border-slate-700 bg-[#050d1f] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end justify-between text-xs text-slate-400 sm:justify-end">
              <span>{message.trim().length} / 5000 characters</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="opportunity-message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Paste Offer / Recruitment Message
            </label>
            <textarea
              id="opportunity-message"
              rows={6}
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Example: Congratulations! You have been selected for a remote internship. Pay ₹999 registration fee via UPI within 2 hours..."
              className="w-full rounded-xl border border-slate-700 bg-[#050d1f] p-4 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Analyzing Message...
                </>
              ) : (
                <>
                  <SearchCheck className="h-4 w-4" aria-hidden="true" />
                  Analyze Risk Score
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleClear}
              disabled={loading && !message}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear
            </button>
          </div>
        </form>

        {result && <ResultsDashboard result={result} />}
      </div>
    </section>
  );
}
