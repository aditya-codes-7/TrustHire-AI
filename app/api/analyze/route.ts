import { NextResponse } from "next/server";
import { analyzeOpportunityMessage } from "@/lib/risk-engine";
import { getGeminiContextualInsights } from "@/lib/gemini";
import type { AnalyzeApiResponse, OpportunityCategory } from "@/types/analysis";

const VALID_CATEGORIES = new Set<OpportunityCategory>([
  "internship",
  "job",
  "whatsapp_telegram",
  "linkedin",
  "scholarship",
  "freelance",
]);

const MIN_MESSAGE_LENGTH = 15;
const MAX_MESSAGE_LENGTH = 5000;

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Request body must be a JSON object." },
        { status: 400 }
      );
    }

    const { message, category } = body as {
      message?: unknown;
      category?: unknown;
    };

    if (typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Please paste an opportunity message to analyze." },
        { status: 400 }
      );
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Message is too short (${trimmedMessage.length} characters). Please enter at least ${MIN_MESSAGE_LENGTH} characters for reliable analysis.`,
        },
        { status: 400 }
      );
    }

    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Message exceeds the ${MAX_MESSAGE_LENGTH}-character limit. Please shorten the text and try again.`,
        },
        { status: 400 }
      );
    }

    if (
      typeof category !== "string" ||
      !VALID_CATEGORIES.has(category as OpportunityCategory)
    ) {
      return NextResponse.json(
        { error: "Please select a valid opportunity category." },
        { status: 400 }
      );
    }

    const analysis = analyzeOpportunityMessage(
      trimmedMessage,
      category as OpportunityCategory
    );

    const aiInsights = await getGeminiContextualInsights(trimmedMessage, analysis);

    const payload: AnalyzeApiResponse = {
      analysis,
      aiInsights,
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "An unexpected server error occurred while analyzing the message." },
      { status: 500 }
    );
  }
}
