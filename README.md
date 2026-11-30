# TrustHire AI

**Tagline:** Don't Trust Every Offer. Verify Before You Apply.

TrustHire AI is a cybersecurity-focused career and opportunity protection platform built for college students, freshers, and job seekers. It detects suspicious internship offers, fake job messages, WhatsApp/Telegram scams, and recruiter domain mismatches using a deterministic rule engine paired with optional Gemini AI contextual explanations.

## Features

- **Opportunity Message Scanner:** Supports Internship, Job, WhatsApp/Telegram, LinkedIn, Scholarship, and Freelance messages with one-click sample test cases.
- **Deterministic Rule Engine (`lib/risk-engine.ts`):** Transparent 0–100 scoring across Financial, Recruitment, Urgency & Pressure, Security, and Contact & Links indicators (English + Hinglish).
- **Gemini AI Integration (`lib/gemini.ts`):** Adds student-friendly contextual explanations on the server without ever altering the deterministic score or inventing evidence. Automatically falls back if `GEMINI_API_KEY` is missing or quota is exceeded.
- **Company & Domain Consistency Checker (`lib/company-verifier.ts`):** Validates URLs, email syntax, free email providers, and domain mismatches with explicit verification limitations.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` (optional, for Gemini AI):
   ```bash
   cp .env.example .env.local
   ```
   Add your `GEMINI_API_KEY` inside `.env.local`.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build production bundle
- `npm run typecheck` — Run TypeScript compiler checks
- `npm test` — Run automated risk-engine and company-verifier tests

## API Documentation

### `POST /api/analyze`
Analyzes a recruitment or opportunity message.

Request JSON:
```json
{
  "message": "string (15 - 5000 chars)",
  "category": "internship | job | whatsapp_telegram | linkedin | scholarship | freelance"
}
```

Response JSON:
- `analysis`: Deterministic `score` (0–100), `riskLevel`, `indicators` (with `matchedSnippets`), `recommendations`, `scoreBreakdown`, `disclaimer`, `analyzedAt`.
- `aiInsights`: `status` (`available` | `fallback` | `unavailable`), `summary`, `contextualNotes`, `reason`.

### `POST /api/verify-company`
Checks company website and recruiter email domain consistency.

Request JSON:
```json
{
  "companyName": "string",
  "websiteUrl": "string (optional)",
  "recruiterEmail": "string"
}
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Add `GEMINI_API_KEY` under **Project Settings → Environment Variables** (optional; app works in rule-based fallback mode without it).
4. Deploy with default Next.js build settings (`npm run build`).

## Known Limitations

- A low risk score does not guarantee an opportunity is genuine; a high score indicates warning signs, not legal proof of fraud.
- Company domain checks inspect syntax and domain consistency only — they do not query government registries or verify legal incorporation.
