import type { CompanyCheckItem, CompanyVerificationResult } from "@/types/analysis";

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "yahoo.in",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "rediffmail.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
]);

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function extractHostname(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      return null;
    }
    return parsed.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
}

function getRegistrableBase(domain: string): string {
  const parts = domain.split(".");
  if (parts.length <= 2) return domain;
  const lastTwo = parts.slice(-2).join(".");
  if (lastTwo === "co.in" || lastTwo === "ac.in" || lastTwo === "org.in") {
    return parts.slice(-3).join(".");
  }
  return lastTwo;
}

export function verifyCompanyDetails(input: {
  companyName: string;
  websiteUrl?: string;
  recruiterEmail: string;
}): CompanyVerificationResult {
  const companyName = input.companyName.trim();
  const websiteUrl = (input.websiteUrl ?? "").trim();
  const recruiterEmail = input.recruiterEmail.trim().toLowerCase();

  const checks: CompanyCheckItem[] = [];
  const mismatches: string[] = [];
  const warnings: string[] = [];

  const isValidEmail = EMAIL_REGEX.test(recruiterEmail);
  const emailDomain = isValidEmail ? recruiterEmail.split("@")[1] : null;

  if (isValidEmail && emailDomain) {
    checks.push({
      id: "email-format",
      label: "Recruiter Email Format",
      status: "pass",
      detail: `Valid email syntax detected (${recruiterEmail}).`,
    });
  } else {
    checks.push({
      id: "email-format",
      label: "Recruiter Email Format",
      status: "warning",
      detail: "The entered recruiter email does not appear to be a valid email address.",
    });
    warnings.push("Invalid recruiter email format.");
  }

  let websiteDomain: string | null = null;
  if (websiteUrl) {
    websiteDomain = extractHostname(websiteUrl);
    if (websiteDomain) {
      checks.push({
        id: "url-validity",
        label: "Website URL Format",
        status: "pass",
        detail: `Valid URL structure pointing to domain "${websiteDomain}".`,
      });
    } else {
      checks.push({
        id: "url-validity",
        label: "Website URL Format",
        status: "warning",
        detail: "The entered website URL is invalid or incomplete.",
      });
      warnings.push("Provided official website URL could not be parsed as a valid domain.");
    }
  } else {
    checks.push({
      id: "url-validity",
      label: "Website URL Format",
      status: "info",
      detail: "No official website URL was provided for domain comparison.",
    });
  }

  if (emailDomain) {
    if (FREE_EMAIL_DOMAINS.has(emailDomain)) {
      checks.push({
        id: "free-email-check",
        label: "Corporate vs. Free Email Provider",
        status: "warning",
        detail: `Recruiter is using a free consumer email provider (${emailDomain}) instead of a corporate domain.`,
      });
      warnings.push(
        `Free email provider (${emailDomain}) used for corporate recruitment.`
      );
    } else {
      checks.push({
        id: "free-email-check",
        label: "Corporate vs. Free Email Provider",
        status: "pass",
        detail: `Email uses a custom domain (${emailDomain}) rather than a common free email provider.`,
      });
    }
  }

  if (websiteDomain && emailDomain) {
    const webBase = getRegistrableBase(websiteDomain);
    const emailBase = getRegistrableBase(emailDomain);

    if (webBase === emailBase) {
      checks.push({
        id: "domain-consistency",
        label: "Website & Recruiter Email Domain Consistency",
        status: "pass",
        detail: `Recruiter email domain (${emailDomain}) matches the entered website domain (${websiteDomain}).`,
      });
    } else {
      const mismatchMsg = `Domain mismatch: entered website is "${websiteDomain}" while recruiter email uses "${emailDomain}".`;
      checks.push({
        id: "domain-consistency",
        label: "Website & Recruiter Email Domain Consistency",
        status: "warning",
        detail: mismatchMsg,
      });
      mismatches.push(mismatchMsg);
      warnings.push(mismatchMsg);
    }
  }

  const normalizedCompanyToken = companyName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  if (
    websiteDomain &&
    normalizedCompanyToken.length >= 4 &&
    !websiteDomain.replace(/[^a-z0-9]/g, "").includes(normalizedCompanyToken.slice(0, 4))
  ) {
    checks.push({
      id: "company-name-hint",
      label: "Company Name & Website Domain Similarity",
      status: "info",
      detail: `Website domain "${websiteDomain}" does not obviously contain "${companyName}". Double-check that this is the company's real domain.`,
    });
  }

  const limitations = [
    "This check only inspects URL syntax, email format, free email usage, and domain consistency.",
    "Domain consistency does not prove a company is legally registered or trustworthy.",
    "A website loading successfully does not guarantee it is safe or legitimate.",
    "Always verify companies via official MCA/LinkedIn records or your college placement cell.",
  ];

  return {
    companyName,
    websiteUrl: websiteUrl || null,
    websiteDomain,
    recruiterEmail,
    emailDomain,
    checks,
    mismatches,
    warnings,
    limitations,
    checkedAt: new Date().toISOString(),
  };
}
