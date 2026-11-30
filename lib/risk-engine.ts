import type {
  DetectedIndicator,
  IndicatorCategory,
  OpportunityCategory,
  RiskAnalysisResult,
  RiskLevel,
} from "@/types/analysis";

interface RulePattern {
  regex: RegExp;
  allowNegationCheck?: boolean;
}

interface DetectionRule {
  id: string;
  title: string;
  category: IndicatorCategory;
  weight: number;
  explanation: string;
  patterns: RulePattern[];
}

const NEGATION_PREFIX_REGEX =
  /\b(?:no|not|never|zero|without|free\s+of|don't|do\s+not|doesn't|does\s+not|nahi|nahin|mat|bina)\s+(?:any\s+)?$/i;

const DISCLAIMER_TEXT =
  "Important Disclaimer: A low score does not prove an opportunity is genuine, and a high score indicates warning signs rather than definitive proof of fraud. Always verify through official company career portals and college placement cells before sharing personal details or money.";

const DETECTION_RULES: DetectionRule[] = [
  // A. Financial warning signs
  {
    id: "fin-registration-training-fee",
    title: "Registration, Training, or Interview Fee Demand",
    category: "Financial",
    weight: 28,
    explanation:
      "Legitimate employers and internship providers do not charge candidates registration, training, onboarding, or interview fees.",
    patterns: [
      {
        regex:
          /\b(?:registration|training|onboarding|joining|processing|application|interview|seat\s*booking|documentation|form)\s*(?:fee|fees|charge|charges|amount|cost|paise|paisa)\b/gi,
        allowNegationCheck: true,
      },
      {
        regex:
          /\b(?:pay|send|transfer|deposit|bhejo|bhejna|jama\s*karo|dena\s*hoga)\s+(?:rs\.?|inr|₹)?\s*\d[\d,]*(?:\s*(?:rs\.?|inr|rupees?))?(?:\s+(?:for|as|ke\s+liye))?/gi,
        allowNegationCheck: true,
      },
      {
        regex:
          /(?:₹|rs\.?|inr)\s*\d[\d,]*\s*(?:registration|training|joining|processing|booking|security|fee|fees|charge|charges|bhejo|pay)/gi,
        allowNegationCheck: true,
      },
    ],
  },
  {
    id: "fin-security-deposit",
    title: "Security Deposit or Refundable Fee Request",
    category: "Financial",
    weight: 26,
    explanation:
      "Scammers often ask for a 'refundable' security deposit or caution money to build false trust before disappearing.",
    patterns: [
      {
        regex:
          /\b(?:refundable\s+)?(?:security\s+deposit|caution\s+(?:money|deposit)|laptop\s+deposit|kit\s+deposit|kit\s+fee)\b/gi,
        allowNegationCheck: true,
      },
    ],
  },
  {
    id: "fin-upi-payment",
    title: "UPI / Direct Payment Before Selection",
    category: "Financial",
    weight: 24,
    explanation:
      "Requests to pay via UPI, QR code, Paytm, PhonePe, or Google Pay before or to confirm selection are a major financial scam indicator.",
    patterns: [
      {
        regex:
          /\b(?:pay|send|transfer|bhejo|scan)\b[^.!?\n]{0,40}\b(?:upi|gpay|google\s*pay|phonepe|paytm|qr\s*code|bank\s*transfer)\b/gi,
        allowNegationCheck: true,
      },
      {
        regex:
          /\b(?:upi|gpay|google\s*pay|phonepe|paytm|qr\s*code)\b[^.!?\n]{0,40}\b(?:pay|payment|confirm|seat|fee|fees|deposit|bhejo)\b/gi,
        allowNegationCheck: true,
      },
      {
        regex: /\bpayment\s+(?:before|to\s+confirm|karo|karna\s+hoga|bhejo)\b/gi,
        allowNegationCheck: true,
      },
    ],
  },

  // B. Recruitment warning signs
  {
    id: "rec-unrealistic-income",
    title: "Unrealistic Income or No-Experience High Pay",
    category: "Recruitment",
    weight: 20,
    explanation:
      "Promises of unusually high monthly or daily earnings with zero experience, minimal work, or part-time hours are common bait in job scams.",
    patterns: [
      {
        regex:
          /\b(?:earn|make|salary|stipend|income|kamao|kamaye)\s*(?:up\s*to\s*)?(?:₹|rs\.?|inr)\s*(?:[5-9]\d,\d{3}|\d{3,},\d{3}|\d+\s*lakh)\b[^.!?\n]{0,45}\b(?:month|monthly|week|weekly|day|daily|per\s*month|without\s+experience|no\s+experience|from\s+home)\b/gi,
      },
      {
        regex:
          /\b(?:without\s+(?:any\s+)?experience|no\s+experience\s+(?:needed|required)|fresher\s+can\s+earn|zero\s+skills?)\b[^.!?\n]{0,45}\b(?:₹|rs\.?|inr|earn|salary|income|per\s*month)\b/gi,
      },
      {
        regex:
          /\b(?:earn|kamao)\s+(?:₹|rs\.?|inr)?\s*\d[\d,]*\s*(?:daily|per\s*day|rozana|every\s*month)\b/gi,
      },
    ],
  },
  {
    id: "rec-guaranteed-job",
    title: "Guaranteed Job or Selection Without Interview",
    category: "Recruitment",
    weight: 18,
    explanation:
      "Genuine hiring requires evaluation. Claims of 100% guaranteed job placement or instant selection without any interview are red flags.",
    patterns: [
      {
        regex:
          /\b(?:100%\s*)?(?:guaranteed|confirm(?:ed)?|pakka)\s+(?:job|internship|placement|selection|offer|work[- ]from[- ]home)\b/gi,
      },
      {
        regex:
          /\b(?:direct\s+(?:selection|joining)|no\s+interview(?:\s+required)?|without\s+(?:any\s+)?interview|bina\s+interview)\b/gi,
      },
      {
        regex:
          /\bcongratulations[!,\s]+you\s+(?:have\s+been|are)\s+(?:selected|shortlisted)\b[^.!?\n]{0,60}\b(?:confirm\s+your\s+seat|pay|fee|upi)\b/gi,
      },
    ],
  },

  // C. Urgency and pressure
  {
    id: "urg-pressure-deadline",
    title: "High-Pressure Urgency or Threat of Offer Cancellation",
    category: "Urgency & Pressure",
    weight: 18,
    explanation:
      "Scammers create artificial time pressure (e.g., pay within 2 hours or lose your seat) so students act quickly without verifying.",
    patterns: [
      {
        regex:
          /\b(?:within|in)\s+(?:\d+|one|two|three|few)\s*(?:hours?|hrs?|minutes?|mins?|ghante)\b[^.!?\n]{0,40}\b(?:pay|confirm|seat|deposit|register|payment)\b/gi,
      },
      {
        regex:
          /\b(?:offer|seat|slot|job)\s+(?:will\s+be\s+)?(?:cancel(?:led)?|expire|lost|rejected|hat\s+jayega|cancel\s+ho\s+jayega)\b/gi,
      },
      {
        regex:
          /\b(?:payment\s+nahi\s+kiya\s+toh|nahi\s+bheja\s+toh|abhi\s+(?:pay|bhejo|transfer)|turant\s+pay|today\s+only|last\s+chance|hurry\s+up|limited\s+(?:seats?|slots?))\b/gi,
      },
      {
        regex: /\b(?:pay|deposit|send)\b[^.!?\n]{0,45}\b(?:today|immediately|urgently|right\s+now|abhi)\b/gi,
        allowNegationCheck: true,
      },
    ],
  },

  // D. Security warning signs
  {
    id: "sec-sensitive-credentials",
    title: "Request for OTP, Passwords, or Sensitive Banking Info",
    category: "Security",
    weight: 30,
    explanation:
      "Never share OTPs, passwords, ATM PINs, CVV, Aadhaar/PAN copies, or bank credentials with unverified recruiters.",
    patterns: [
      {
        regex:
          /\b(?:share|send|provide|enter|bhejo|bataye)\b[^.!?\n]{0,35}\b(?:otp|password|pin|cvv|bank\s*(?:details?|credentials?|account\s*number|login)|aadhaar|pan\s*card)\b/gi,
        allowNegationCheck: true,
      },
      {
        regex: /\b(?:otp|password|cvv|netbanking\s*password|upi\s*pin)\b/gi,
        allowNegationCheck: true,
      },
    ],
  },

  // E. Contact warning signs
  {
    id: "con-free-email",
    title: "Free Personal Email Used for Corporate Recruitment",
    category: "Contact & Links",
    weight: 16,
    explanation:
      "Legitimate companies usually recruit from official corporate domains (e.g., @company.com) rather than free Gmail, Yahoo, or Outlook addresses.",
    patterns: [
      {
        regex:
          /\b[a-z0-9._%+-]+@(?:gmail\.com|yahoo\.com|yahoo\.in|hotmail\.com|outlook\.com|rediffmail\.com|proton\.me|protonmail\.com)\b/gi,
      },
    ],
  },
  {
    id: "con-suspicious-links",
    title: "Shortened or Suspicious External Links",
    category: "Contact & Links",
    weight: 14,
    explanation:
      "Shortened URLs or unusual free-hosting domains can hide phishing pages or unverified payment forms.",
    patterns: [
      {
        regex:
          /\bhttps?:\/\/(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|forms\.gle)\/[^\s]+/gi,
      },
      {
        regex: /\bhttps?:\/\/[^\s]+\.(?:xyz|top|buzz|click|tk|ml|ga|cf)\b[^\s]*/gi,
      },
    ],
  },
];

function isNegatedMatch(text: string, matchIndex: number): boolean {
  const lookbackStart = Math.max(0, matchIndex - 32);
  const prefix = text.slice(lookbackStart, matchIndex);
  return NEGATION_PREFIX_REGEX.test(prefix);
}

function classifyScore(score: number): RiskLevel {
  if (score <= 24) return "Low Risk Indicators";
  if (score <= 49) return "Moderate Risk";
  if (score <= 74) return "High Risk";
  return "Very High Risk";
}

function buildRecommendations(
  indicators: DetectedIndicator[],
  score: number
): string[] {
  const recommendations: string[] = [];
  const categories = new Set(indicators.map((item) => item.category));

  if (categories.has("Financial")) {
    recommendations.push(
      "Do not pay any registration, training, security deposit, or seat-confirmation fee via UPI or bank transfer."
    );
  }
  if (categories.has("Security")) {
    recommendations.push(
      "Never share OTPs, passwords, UPI PINs, or sensitive identity/bank details over chat or unverified forms."
    );
  }
  if (categories.has("Urgency & Pressure")) {
    recommendations.push(
      "Ignore artificial deadlines or threats of offer cancellation; legitimate employers give reasonable time to verify."
    );
  }
  if (categories.has("Contact & Links")) {
    recommendations.push(
      "Verify the recruiter's email domain against the company's official website and avoid clicking shortened payment links."
    );
  }
  if (categories.has("Recruitment")) {
    recommendations.push(
      "Cross-check the role on the company's official career page or with your college placement cell."
    );
  }

  if (recommendations.length === 0 || score < 25) {
    recommendations.push(
      "Even when few warning signs appear, verify the sender's official domain and confirm the interview via the company's official portal."
    );
  }

  return recommendations;
}

export function analyzeOpportunityMessage(
  rawMessage: string,
  category: OpportunityCategory
): RiskAnalysisResult {
  const message = rawMessage.trim();
  const detectedIndicators: DetectedIndicator[] = [];

  for (const rule of DETECTION_RULES) {
    const snippets = new Set<string>();

    for (const pattern of rule.patterns) {
      const regex = new RegExp(pattern.regex.source, pattern.regex.flags);
      let match: RegExpExecArray | null;

      while ((match = regex.exec(message)) !== null) {
        if (pattern.allowNegationCheck && isNegatedMatch(message, match.index)) {
          continue;
        }
        const cleaned = match[0].trim();
        if (cleaned.length > 0) {
          snippets.add(cleaned);
        }
        if (match.index === regex.lastIndex) {
          regex.lastIndex++;
        }
      }
    }

    if (snippets.size > 0) {
      detectedIndicators.push({
        id: rule.id,
        title: rule.title,
        category: rule.category,
        weight: rule.weight,
        explanation: rule.explanation,
        matchedSnippets: Array.from(snippets).slice(0, 4),
      });
    }
  }

  const rawScore = detectedIndicators.reduce((sum, item) => sum + item.weight, 0);
  const score = Math.min(100, rawScore);
  const riskLevel = classifyScore(score);

  const scoreBreakdown =
    detectedIndicators.length === 0
      ? "0 points: No rule-based scam indicators matched the submitted text."
      : `${score}/100 points from ${detectedIndicators.length} unique indicator(s): ` +
        detectedIndicators.map((ind) => `${ind.title} (+${ind.weight})`).join(", ") +
        (rawScore > 100 ? " (capped at 100)." : ".");

  return {
    score,
    riskLevel,
    category,
    indicators: detectedIndicators,
    recommendations: buildRecommendations(detectedIndicators, score),
    scoreBreakdown,
    disclaimer: DISCLAIMER_TEXT,
    analyzedAt: new Date().toISOString(),
  };
}
