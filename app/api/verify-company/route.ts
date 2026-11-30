import { NextResponse } from "next/server";
import { verifyCompanyDetails } from "@/lib/company-verifier";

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

    const { companyName, websiteUrl, recruiterEmail } = body as {
      companyName?: unknown;
      websiteUrl?: unknown;
      recruiterEmail?: unknown;
    };

    if (typeof companyName !== "string" || companyName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid company name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (typeof recruiterEmail !== "string" || recruiterEmail.trim().length === 0) {
      return NextResponse.json(
        { error: "Please enter the recruiter email address." },
        { status: 400 }
      );
    }

    if (websiteUrl !== undefined && typeof websiteUrl !== "string") {
      return NextResponse.json(
        { error: "Website URL must be a valid text string." },
        { status: 400 }
      );
    }

    const result = verifyCompanyDetails({
      companyName: companyName.trim(),
      websiteUrl: typeof websiteUrl === "string" ? websiteUrl.trim() : "",
      recruiterEmail: recruiterEmail.trim(),
    });

    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "An unexpected server error occurred while checking company details." },
      { status: 500 }
    );
  }
}
