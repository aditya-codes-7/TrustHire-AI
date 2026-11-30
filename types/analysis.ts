export type OpportunityCategory =
  | "internship"
  | "job"
  | "whatsapp_telegram"
  | "linkedin"
  | "scholarship"
  | "freelance";

export type RiskLevel =
  | "Low Risk Indicators"
  | "Moderate Risk"
  | "High Risk"
  | "Very High Risk";

export type IndicatorCategory =
  | "Financial"
  | "Recruitment"
  | "Urgency & Pressure"
  | "Security"
  | "Contact & Links";

export interface DetectedIndicator {
  id: string;
  title: string;
  category: IndicatorCategory;
  weight: number;
  explanation: string;
  matchedSnippets: string[];
}

export interface RiskAnalysisResult {
  score: number;
  riskLevel: RiskLevel;
  category: OpportunityCategory;
  indicators: DetectedIndicator[];
  recommendations: string[];
  scoreBreakdown: string;
  disclaimer: string;
  analyzedAt: string;
}

export interface GeminiInsightResult {
  status: "available" | "fallback" | "unavailable";
  summary: string | null;
  contextualNotes: string[];
  reason?: string;
}

export interface AnalyzeApiResponse {
  analysis: RiskAnalysisResult;
  aiInsights: GeminiInsightResult;
}

export interface CompanyCheckItem {
  id: string;
  label: string;
  status: "pass" | "warning" | "info";
  detail: string;
}

export interface CompanyVerificationResult {
  companyName: string;
  websiteUrl: string | null;
  websiteDomain: string | null;
  recruiterEmail: string;
  emailDomain: string | null;
  checks: CompanyCheckItem[];
  mismatches: string[];
  warnings: string[];
  limitations: string[];
  checkedAt: string;
}
