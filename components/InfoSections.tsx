import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle,
  FileSearch,
  GlobeLock,
  Lock,
  Shield,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileSearch,
    title: "Explainable Scam Detection",
    description:
      "Detects registration fees, UPI payment demands, urgency threats, OTP/password requests, and free recruiter emails with exact evidence snippets.",
  },
  {
    icon: Terminal,
    title: "English + Hinglish Support",
    description:
      "Built for Indian college students — catches both formal English offers and Hinglish WhatsApp/Telegram pressure tactics.",
  },
  {
    icon: BrainCircuit,
    title: "Gemini AI Contextual Insights",
    description:
      "Adds plain-English context on top of our deterministic 0–100 rule engine without ever letting AI fabricate scores or evidence.",
  },
  {
    icon: GlobeLock,
    title: "Domain & Email Consistency",
    description:
      "Compares recruiter email domains against official company websites and flags free Gmail/Yahoo corporate impersonation.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Paste the Offer Message",
    description:
      "Copy any suspicious internship, job, scholarship, WhatsApp, or LinkedIn recruiter message and pick its category.",
  },
  {
    step: "02",
    title: "Deterministic Rule Scan",
    description:
      "Our fixed-weight risk engine checks 5 warning categories and extracts the exact matched phrases from your text.",
  },
  {
    step: "03",
    title: "AI Context & Safety Actions",
    description:
      "Review your 0–100 risk score, Gemini contextual summary (when enabled), and practical next steps before replying.",
  },
];

const WHY_TRUSTHIRE = [
  "Transparent 0–100 scoring — never random, never black-box.",
  "Negation-aware rules so legitimate phrases like 'No payment is required' don't trigger false alarms.",
  "Graceful fallback — works 100% offline/locally even if Gemini AI quota is unavailable.",
  "Zero fake statistics, zero fabricated company badges, and honest verification limitations.",
];

const SAFETY_TIPS = [
  {
    title: "Never Pay for Selection or Training",
    detail:
      "Genuine companies pay interns and employees — they never ask for ₹500–₹2,000 registration, laptop, or security deposits via UPI.",
  },
  {
    title: "Inspect the Recruiter's Email Domain",
    detail:
      "An HR offer claiming to be from a major tech firm but sent from @gmail.com or @outlook.com is a strong red flag.",
  },
  {
    title: "Resist Artificial 2-Hour Deadlines",
    detail:
      "Scammers use 'offer will be cancelled' urgency so you pay before consulting your friends, seniors, or placement cell.",
  },
  {
    title: "Protect OTPs & Identity Documents",
    detail:
      "Never share bank login details, UPI PINs, OTPs, or unredacted Aadhaar/PAN copies over Telegram or WhatsApp.",
  },
];

export function InfoSections() {
  return (
    <>
      {/* Main Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Built Like a Real Cybersecurity Defense Layer
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-300">
            Every indicator is traceable back to your message text so students understand
            exactly why an offer looks risky.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-800 bg-[#08132a]/85 p-5 transition hover:border-cyan-500/35"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-white">{feat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-800 bg-[#071126] p-6 sm:p-10">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              How TrustHire AI Works
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Three fast steps from suspicious message to clear safety decision.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-800/90 bg-[#050d1f] p-5"
              >
                <span className="text-xs font-bold tracking-widest text-cyan-400">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why TrustHire AI */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#091734] to-[#050d1f] p-6 sm:p-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Shield className="h-4 w-4" aria-hidden="true" />
              Why TrustHire AI
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Honest Risk Signals, Zero Hype
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Instead of guessing with black-box AI scores, TrustHire AI anchors every
              evaluation to deterministic cybersecurity rules and clearly explains what it
              can and cannot verify.
            </p>
          </div>
          <ul className="space-y-3">
            {WHY_TRUSTHIRE.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-[#040b1a]/80 p-3.5 text-sm text-slate-200"
              >
                <CheckCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cyber Safety Tips */}
      <section id="safety-tips" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Cyber Safety Tips for Students
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Quick habits that stop 90%+ of internship and fresher recruitment scams.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-cyan-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Stay Alert, Verify First
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SAFETY_TIPS.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-slate-800 bg-[#08132a]/85 p-5"
            >
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <AlertTriangle
                  className="h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                {tip.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {tip.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-800/90 bg-[#030814]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              <span className="font-bold text-white">TrustHire AI</span>
              <span className="text-xs text-slate-400">
                — Don&apos;t Trust Every Offer. Verify Before You Apply.
              </span>
            </div>
            <div className="text-xs text-slate-400">
              Built for students, freshers &amp; job seekers
            </div>
          </div>
          <p className="mt-4 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-400">
            Disclaimer: TrustHire AI provides automated rule-based risk indicators and
            optional AI contextual explanations for educational and safety awareness
            purposes. A low risk score does not guarantee an opportunity is genuine, and a
            high risk score indicates warning signs rather than legal proof of fraud.
          </p>
        </div>
      </footer>
    </>
  );
}
