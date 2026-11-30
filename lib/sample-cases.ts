import type { OpportunityCategory } from "@/types/analysis";

export interface SampleCase {
  id: string;
  label: string;
  category: OpportunityCategory;
  message: string;
}

export const SAMPLE_CASES: SampleCase[] = [
  {
    id: "case-a",
    label: "Suspicious Internship (Fee + UPI + Gmail)",
    category: "internship",
    message:
      "Congratulations! You have been selected for a remote software engineering internship. Earn ₹25,000 per month. Pay ₹999 registration and training fees through UPI within 2 hours to confirm your seat. Contact us at company.hr@gmail.com.",
  },
  {
    id: "case-b",
    label: "Suspicious Job (Unrealistic Pay + Deposit)",
    category: "job",
    message:
      "Guaranteed work-from-home job. Earn ₹80,000 every month without experience. Pay a refundable security deposit today.",
  },
  {
    id: "case-c",
    label: "Normal Opportunity (Official Portal)",
    category: "job",
    message:
      "Thank you for applying. Our recruitment team will review your application. Shortlisted candidates will receive an interview invitation through our official recruitment portal. No payment is required.",
  },
  {
    id: "case-d",
    label: "Hinglish Scam (Fee + Urgency)",
    category: "whatsapp_telegram",
    message:
      "Job confirm karne ke liye abhi ₹1500 registration fee bhejo. Payment nahi kiya toh offer cancel ho jayega.",
  },
];
