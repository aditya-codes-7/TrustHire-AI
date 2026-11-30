import assert from "node:assert/strict";
import { analyzeOpportunityMessage } from "../lib/risk-engine.ts";
import { verifyCompanyDetails } from "../lib/company-verifier.ts";
import { SAMPLE_CASES } from "../lib/sample-cases.ts";

function runTests() {
  console.log("Running TrustHire AI automated tests...\n");

  // Test Case A: Suspicious Internship
  const caseA = SAMPLE_CASES.find((c) => c.id === "case-a")!;
  const resA = analyzeOpportunityMessage(caseA.message, caseA.category);
  assert.ok(resA.score >= 50, `Expected Case A score >= 50, got ${resA.score}`);
  const titlesA = resA.indicators.map((i) => i.id);
  assert.ok(titlesA.includes("fin-registration-training-fee"), "Case A should detect fee");
  assert.ok(titlesA.includes("fin-upi-payment"), "Case A should detect UPI");
  assert.ok(titlesA.includes("urg-pressure-deadline"), "Case A should detect urgency");
  assert.ok(titlesA.includes("con-free-email"), "Case A should detect Gmail");
  console.log(`PASS Test Case A: score=${resA.score} (${resA.riskLevel})`);

  // Test Case B: Suspicious Job
  const caseB = SAMPLE_CASES.find((c) => c.id === "case-b")!;
  const resB = analyzeOpportunityMessage(caseB.message, caseB.category);
  assert.ok(resB.score >= 50, `Expected Case B score >= 50, got ${resB.score}`);
  const titlesB = resB.indicators.map((i) => i.id);
  assert.ok(titlesB.includes("rec-guaranteed-job"), "Case B should detect guaranteed job");
  assert.ok(titlesB.includes("rec-unrealistic-income"), "Case B should detect unrealistic income");
  assert.ok(titlesB.includes("fin-security-deposit"), "Case B should detect security deposit");
  console.log(`PASS Test Case B: score=${resB.score} (${resB.riskLevel})`);

  // Test Case C: Normal Opportunity (Negation awareness)
  const caseC = SAMPLE_CASES.find((c) => c.id === "case-c")!;
  const resC = analyzeOpportunityMessage(caseC.message, caseC.category);
  assert.ok(resC.score <= 24, `Expected Case C score <= 24, got ${resC.score}`);
  assert.equal(resC.indicators.length, 0, "Case C should have 0 warning indicators");
  assert.equal(resC.riskLevel, "Low Risk Indicators");
  console.log(`PASS Test Case C: score=${resC.score} (${resC.riskLevel})`);

  // Test Case D: Hinglish Scam
  const caseD = SAMPLE_CASES.find((c) => c.id === "case-d")!;
  const resD = analyzeOpportunityMessage(caseD.message, caseD.category);
  assert.ok(resD.score >= 25, `Expected Case D score >= 25, got ${resD.score}`);
  const titlesD = resD.indicators.map((i) => i.id);
  assert.ok(titlesD.includes("fin-registration-training-fee"), "Case D should detect Hinglish fee");
  assert.ok(titlesD.includes("urg-pressure-deadline"), "Case D should detect Hinglish urgency");
  console.log(`PASS Test Case D (Hinglish): score=${resD.score} (${resD.riskLevel})`);

  // Edge Case: Repeated warnings should not be counted multiple times & score capped at 100
  const repeatedMsg =
    "Pay ₹999 registration fee via UPI within 2 hours. Also pay ₹999 training fee via UPI within 2 hours! Guaranteed job! Share OTP and password! Contact hr@gmail.com https://bit.ly/fake123";
  const resRepeated = analyzeOpportunityMessage(repeatedMsg, "internship");
  assert.ok(resRepeated.score <= 100, "Score must be capped at 100");
  const uniqueIds = new Set(resRepeated.indicators.map((i) => i.id));
  assert.equal(uniqueIds.size, resRepeated.indicators.length, "Duplicate indicators must not occur");
  console.log(`PASS Edge Case (Deduplication & Cap): score=${resRepeated.score}`);

  // Company Verifier: Mismatch + Free Email
  const companyWarn = verifyCompanyDetails({
    companyName: "Infosys",
    websiteUrl: "https://infosys.com",
    recruiterEmail: "infosys.hr@gmail.com",
  });
  assert.ok(companyWarn.mismatches.length > 0, "Should flag domain mismatch");
  assert.ok(
    companyWarn.warnings.some((w) => w.toLowerCase().includes("free email")),
    "Should flag free email provider"
  );
  console.log("PASS Company Verifier (Mismatch + Free Email)");

  // Company Verifier: Consistent domain
  const companyMatch = verifyCompanyDetails({
    companyName: "Acme Corp",
    websiteUrl: "https://www.acmecorp.com/careers",
    recruiterEmail: "talent@acmecorp.com",
  });
  assert.equal(companyMatch.mismatches.length, 0, "Consistent domains should have 0 mismatches");
  console.log("PASS Company Verifier (Consistent Domain)");

  console.log("\nAll 7 automated test assertions passed!");
}

runTests();
