"use client";

import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock,
  Info,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { AnalyzeApiResponse, RiskLevel } from "@/types/analysis";

interface ResultsDashboardProps {
  result: AnalyzeApiResponse;
}

function getRiskTheme(level: RiskLevel) {
  switch (level) {
    case "Low Risk Indicators":
      return {
        badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
        bar: "from-emerald-500 to-cyan-400",
        ring: "text-emerald-400",
        icon: CheckCircle2,
      };
    case "Moderate Risk":
      return {
        badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
        bar: "from-amber-500 to-yellow-400",
        ring: "text-amber-400",
        icon: AlertTriangle,
      };
    case "High Risk":
      return {
        badge: "bg-orange-500/15 text-orange-300 border-orange-500/30",
        bar: "from-orange-500 to-amber-400",
        ring: "text-orange-400",
        icon: ShieldAlert,
      };
    case "Very High Risk":
      return {
        badge: "bg-rose-500/15 text-rose-300 border-rose-500/35",
        bar: "from-rose-600 to-orange-500",
        ring: "text-rose-400",
        icon: ShieldAlert,
      };
  }
}

export function ResultsDashboard({ result }: ResultsDashboardProps) {
  const { analysis, aiInsights } = result;
  const theme = getRiskTheme(analysis.riskLevel);
  const StatusIcon = theme.icon;

  return (
    <div
      className="mt-8 space-y-6 rounded-2xl border border-cyan-500/20 bg-[#08132a]/90 p-5 shadow-2xl shadow-blue-950/50 sm:p-7"
      aria-live="polite"
    >
      {/* Top Score & Classification Header */}
      <div className="flex flex-col gap-6 border-b border-slate-800 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${theme.badge}`}
            >
              <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {analysis.riskLevel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs text-slate-300">
              <Clock className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              {new Date(analysis.analyzedAt).toLocaleString()}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            Analysis Report
          </h3>
          <p className="text-sm text-slate-300">{analysis.scoreBreakdown}</p>
        </div>

        <div className="flex shrink-0 items-center gap-4 rounded-xl border border-slate-800 bg-[#050d1f] px-5 py-4">
          <div className="text-right">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Risk Score
            </div>
            <div className={`text-3xl font-extrabold ${theme.ring}`}>
              {analysis.score}
              <span className="text-base font-medium text-slate-400">/100</span>
            </div>
          </div>
          <div className="h-12 w-2.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className={`w-full rounded-full bg-gradient-to-t ${theme.bar} transition-all duration-500`}
              style={{ height: `${Math.max(8, analysis.score)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Horizontal Risk Progress Bar */}
      <div>
        <div className="mb-1.5 flex justify-between text-xs text-slate-400">
          <span>0 — Low Risk Indicators</span>
          <span>50 — High Risk</span>
          <span>100 — Very High Risk</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800/90">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${theme.bar} transition-all duration-500`}
            style={{ width: `${Math.max(4, analysis.score)}%` }}
          />
        </div>
      </div>

      {/* Detected Indicators */}
      <div className="space-y-3">
        <h4 className="flex items-center gap-2 text-base font-semibold text-white">
          <ShieldAlert className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          Detected Suspicious Indicators ({analysis.indicators.length})
        </h4>

        {analysis.indicators.length === 0 ? (
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 text-sm text-slate-200">
            No known rule-based scam indicators were matched in this message. Keep in mind
            that a low score does not prove an opportunity is genuine — always verify the
            company independently.
          </div>
        ) : (
          <div className="grid gap-3.5 sm:grid-cols-2">
            {analysis.indicators.map((indicator) => (
              <div
                key={indicator.id}
                className="rounded-xl border border-slate-800 bg-[#050d1f]/90 p-4"
              >
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-white">
                    {indicator.title}
                  </span>
                  <span className="shrink-0 rounded-md bg-cyan-500/15 px-2 py-0.5 text-xs font-semibold text-cyan-300">
                    +{indicator.weight}
                  </span>
                </div>
                <div className="mb-2 text-xs font-medium text-blue-300">
                  Category: {indicator.category}
                </div>
                <p className="mb-3 text-xs leading-relaxed text-slate-300">
                  {indicator.explanation}
                </p>
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Matched Evidence:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {indicator.matchedSnippets.map((snippet, idx) => (
                      <code
                        key={`${indicator.id}-snip-${idx}`}
                        className="rounded border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-xs text-rose-200"
                      >
                        &ldquo;{snippet}&rdquo;
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gemini AI Contextual Insights */}
      <div className="rounded-xl border border-blue-500/25 bg-blue-950/25 p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Bot className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            AI Contextual Explanation
          </h4>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              aiInsights.status === "available"
                ? "bg-cyan-500/15 text-cyan-300"
                : "bg-slate-800 text-slate-300"
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {aiInsights.status === "available"
              ? "Gemini AI Active"
              : "Rule-Based Fallback Mode"}
          </span>
        </div>

        {aiInsights.status === "available" && aiInsights.summary ? (
          <div className="space-y-2.5 text-sm text-slate-200">
            <p className="leading-relaxed">{aiInsights.summary}</p>
            {aiInsights.contextualNotes.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
                {aiInsights.contextualNotes.map((note, idx) => (
                  <li key={`ai-note-${idx}`}>{note}</li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-slate-300">
            {aiInsights.reason ??
              "Gemini AI contextual insights are currently unavailable. The deterministic rule-based score above remains your primary source of truth."}
          </p>
        )}
      </div>

      {/* Safety Recommendations */}
      <div className="rounded-xl border border-slate-800 bg-[#050d1f] p-4 sm:p-5">
        <h4 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
          <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          Recommended Next Steps
        </h4>
        <ul className="space-y-2 text-sm text-slate-300">
          {analysis.recommendations.map((rec, idx) => (
            <li key={`rec-${idx}`} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-100/90">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
        <span>{analysis.disclaimer}</span>
      </div>
    </div>
  );
}
