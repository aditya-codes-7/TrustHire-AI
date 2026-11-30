"use client";

import { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Info,
  Loader2,
  ShieldQuestion,
} from "lucide-react";
import type { CompanyVerificationResult } from "@/types/analysis";

export function CompanyVerifier() {
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [recruiterEmail, setRecruiterEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompanyVerificationResult | null>(null);

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (companyName.trim().length < 2) {
      setError("Please enter a valid company name (at least 2 characters).");
      return;
    }
    if (!recruiterEmail.trim()) {
      setError("Please enter the recruiter email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/verify-company", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: companyName.trim(),
          websiteUrl: websiteUrl.trim(),
          recruiterEmail: recruiterEmail.trim(),
        }),
      });

      const data = (await response.json()) as CompanyVerificationResult & {
        error?: string;
      };

      if (!response.ok) {
        setResult(null);
        setError(data.error ?? "Unable to check company details.");
        return;
      }

      setResult(data);
    } catch {
      setResult(null);
      setError("Network error while checking company domain consistency.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="company-check" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-800 bg-[#08132a]/90 p-5 shadow-xl sm:p-8">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            Company &amp; Domain Consistency Check
          </span>
          <h2 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">
            Check Recruiter Email &amp; Website Domain
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Verify whether the recruiter&apos;s email domain matches the company&apos;s
            official website or uses a free consumer email provider.
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label
                htmlFor="company-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Company Name *
              </label>
              <input
                id="company-name"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g., Acme Technologies"
                className="w-full rounded-xl border border-slate-700 bg-[#050d1f] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="company-website"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Official Website URL
              </label>
              <input
                id="company-website"
                type="text"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="e.g., https://acmetech.com"
                className="w-full rounded-xl border border-slate-700 bg-[#050d1f] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="recruiter-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Recruiter Email Address *
              </label>
              <input
                id="recruiter-email"
                type="email"
                value={recruiterEmail}
                onChange={(e) => setRecruiterEmail(e.target.value)}
                placeholder="e.g., hr@gmail.com"
                className="w-full rounded-xl border border-slate-700 bg-[#050d1f] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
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

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Checking Consistency...
              </>
            ) : (
              <>
                <ShieldQuestion className="h-4 w-4" aria-hidden="true" />
                Verify Domain Consistency
              </>
            )}
          </button>
        </form>

        {result && (
          <div className="mt-6 space-y-4 border-t border-slate-800 pt-6">
            <h3 className="text-base font-semibold text-white">
              Checks Performed for {result.companyName}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {result.checks.map((check) => (
                <div
                  key={check.id}
                  className="rounded-xl border border-slate-800 bg-[#050d1f] p-3.5"
                >
                  <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-white">
                    {check.status === "pass" && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    )}
                    {check.status === "warning" && (
                      <AlertTriangle className="h-4 w-4 text-amber-400" />
                    )}
                    {check.status === "info" && (
                      <Info className="h-4 w-4 text-cyan-400" />
                    )}
                    <span>{check.label}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {check.detail}
                  </p>
                </div>
              ))}
            </div>

            {result.warnings.length > 0 && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Warnings &amp; Mismatches
                </div>
                <ul className="list-disc space-y-1 pl-5 text-xs text-amber-100">
                  {result.warnings.map((warn, idx) => (
                    <li key={`warn-${idx}`}>{warn}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Verification Limitations
              </div>
              <ul className="list-disc space-y-1 pl-5 text-xs text-slate-400">
                {result.limitations.map((item, idx) => (
                  <li key={`lim-${idx}`}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
