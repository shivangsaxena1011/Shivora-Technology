import { NextRequest, NextResponse } from "next/server";
import { resolveAssistantReply } from "@/lib/assistant";
import { sanitizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const contentType = (request.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { ok: false, error: "Unsupported content type. Expected JSON." },
        { status: 415 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Request body must be a JSON object." },
        { status: 400 }
      );
    }

    const message = sanitizeText(
      (body as { message?: unknown }).message,
      400
    );
    if (message.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a question or brief note (at least 2 characters).",
        },
        { status: 400 }
      );
    }

    const result = await resolveAssistantReply(message);
    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch (err) {
    console.error("Assistant API error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your question right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
