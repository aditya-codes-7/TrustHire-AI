import type { GeminiInsightResult, RiskAnalysisResult } from "@/types/analysis";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export async function getGeminiContextualInsights(
  message: string,
  analysis: RiskAnalysisResult
): Promise<GeminiInsightResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return {
      status: "unavailable",
      summary: null,
      contextualNotes: [],
      reason:
        "Gemini AI contextual explanation is unavailable (GEMINI_API_KEY not configured). Rule-based analysis is active.",
    };
  }

  const indicatorsSummary =
    analysis.indicators.length > 0
      ? analysis.indicators
          .map(
            (ind) =>
              `- ${ind.title} (${ind.category}): matched [${ind.matchedSnippets.join(", ")}]`
          )
          .join("\n")
      : "None detected by rule engine.";

  const prompt = `You are a cybersecurity assistant for TrustHire AI helping college students evaluate job/internship messages.

STRICT RULES:
1. Do NOT invent or change the numerical risk score (it is fixed at ${analysis.score}/100: ${analysis.riskLevel}).
2. Do NOT invent indicators or quotes that are not in the submitted message.
3. Do NOT declare the opportunity genuine, verified, or safe.
4. Explain the context in simple, clear English for a college student.

Submitted category: ${analysis.category}
Deterministic Rule-Based Score: ${analysis.score}/100 (${analysis.riskLevel})
Detected Rule Indicators:
${indicatorsSummary}

Submitted Message:
"""
${message.slice(0, 2000)}
"""

Respond ONLY with valid JSON matching this exact structure:
{
  "summary": "2-3 sentence contextual explanation of why this message is risky or what to double-check.",
  "contextualNotes": ["short practical note 1", "short practical note 2", "short practical note 3"]
}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 350,
          responseMimeType: "application/json",
        },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const reason =
        response.status === 429
          ? "Gemini API quota limit reached. Showing deterministic rule-based analysis."
          : `Gemini API returned status ${response.status}. Showing deterministic rule-based analysis.`;
      return {
        status: "fallback",
        summary: null,
        contextualNotes: [],
        reason,
      };
    }

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) {
      return {
        status: "fallback",
        summary: null,
        contextualNotes: [],
        reason: "Gemini AI returned an empty response. Showing deterministic rule-based analysis.",
      };
    }

    const parsed = JSON.parse(rawText) as {
      summary?: unknown;
      contextualNotes?: unknown;
    };

    const summary =
      typeof parsed.summary === "string" && parsed.summary.trim().length > 0
        ? parsed.summary.trim()
        : null;

    const contextualNotes = Array.isArray(parsed.contextualNotes)
      ? parsed.contextualNotes
          .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
          .slice(0, 4)
      : [];

    if (!summary) {
      return {
        status: "fallback",
        summary: null,
        contextualNotes: [],
        reason: "Gemini AI output could not be parsed cleanly. Showing rule-based analysis.",
      };
    }

    return {
      status: "available",
      summary,
      contextualNotes,
    };
  } catch {
    return {
      status: "fallback",
      summary: null,
      contextualNotes: [],
      reason:
        "Gemini AI service could not be reached in time. Showing deterministic rule-based analysis.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
