import { ArrowDown, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { OpportunityScanner } from "@/components/OpportunityScanner";
import { CompanyVerifier } from "@/components/CompanyVerifier";
import { InfoSections } from "@/components/InfoSections";

const TRUST_INDICATORS = [
  "Deterministic 0–100 Rule Engine",
  "English + Hinglish Scam Detection",
  "No Login or Payment Required",
  "Transparent Evidence Snippets",
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-14 text-center sm:px-6 sm:pt-20">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Don&apos;t Trust Every Offer. Verify Before You Apply.
          </div>

          <h1 className="mx-auto mt-5 max-w-3xl bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
            Your Career Deserves Safe Opportunities.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            TrustHire AI helps college students, freshers, and job seekers detect
            suspicious internship offers, fake recruitment messages, UPI fee traps, and
            recruiter domain mismatches in seconds.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#scanner"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:from-blue-500 hover:to-cyan-400"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Scan an Offer Message
            </a>
            <a
              href="#company-check"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#08132a] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
            >
              <Lock className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              Check Company Domain
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Trust Indicators (no fake statistics) */}
          <div className="mx-auto mt-10 grid max-w-4xl gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_INDICATORS.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-800/90 bg-[#08132a]/80 px-3.5 py-2.5 text-xs font-medium text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <OpportunityScanner />
        <CompanyVerifier />
        <InfoSections />
      </main>
    </div>
  );
}
