import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  DatabaseNotConfiguredError,
  countRecentSubmissionsByIpHash,
  getRuntimeEnv,
  hashClientIp,
  insertProjectInquiry,
  listProjectInquiries,
} from "@/lib/db";
import { validateInquiryPayload } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_SUBMISSIONS_PER_WINDOW = 5;

function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) {
    return cfIp.trim();
  }
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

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

    const { valid, errors, sanitized } = validateInquiryPayload(
      body as Record<string, unknown>
    );

    if (sanitized.companyWebsiteConfirm) {
      return NextResponse.json(
        { ok: false, error: "Automated submission rejected." },
        { status: 400 }
      );
    }

    if (
      typeof sanitized.formStartedAt === "number" &&
      sanitized.formStartedAt > 0
    ) {
      const elapsedMs = Date.now() - sanitized.formStartedAt;
      // Ignore negative skew if client clock is slightly ahead of server UTC
      if (elapsedMs >= 0 && elapsedMs < 1200) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Please take a moment to review your details before submitting.",
          },
          { status: 429 }
        );
      }
    }

    if (!valid) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields and try again.",
          fieldErrors: errors,
        },
        { status: 400 }
      );
    }

    const ipHash = await hashClientIp(getClientIp(request));
    const recentCount = await countRecentSubmissionsByIpHash(
      ipHash,
      RATE_LIMIT_WINDOW_MS
    );

    if (recentCount >= MAX_SUBMISSIONS_PER_WINDOW) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many project inquiries submitted in a short period. Please try again later.",
        },
        { status: 429 }
      );
    }

    const { referenceId, createdAt } = await insertProjectInquiry({
      fullName: sanitized.fullName,
      businessName: sanitized.businessName,
      email: sanitized.email,
      phone: sanitized.phone,
      businessType: sanitized.businessType,
      requiredService: sanitized.requiredService,
      projectDescription: sanitized.projectDescription,
      expectedTimeline: sanitized.expectedTimeline,
      approximateBudget: sanitized.approximateBudget,
      referenceWebsite: sanitized.referenceWebsite,
      ipHash,
    });

    const runtimeEnv = await getRuntimeEnv();
    const webhookUrl = (
      runtimeEnv.INQUIRY_WEBHOOK_URL ||
      process.env.INQUIRY_WEBHOOK_URL ||
      ""
    ).trim();

    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            createdAt,
            businessName: sanitized.businessName,
            businessType: sanitized.businessType,
            requiredService: sanitized.requiredService,
            expectedTimeline: sanitized.expectedTimeline,
            approximateBudget: sanitized.approximateBudget || null,
          }),
          signal: AbortSignal.timeout(3000),
        });
      } catch {
        // Inquiry is already persisted.
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        createdAt,
        message:
          "Your project inquiry has been securely recorded. Our team will review your requirements and reach out to plan the next steps.",
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof DatabaseNotConfiguredError) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Project inquiry storage is not connected yet. Please configure the Cloudflare D1 'DB' binding.",
        },
        { status: 503 }
      );
    }
    console.error("Error saving project inquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "An unexpected server error occurred while recording your inquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const runtimeEnv = await getRuntimeEnv();
  const adminKey = (
    runtimeEnv.ADMIN_API_KEY ||
    process.env.ADMIN_API_KEY ||
    ""
  ).trim();
  const providedKey = request.headers.get("x-admin-key")?.trim();

  if (!adminKey || !providedKey || !timingSafeEqualStr(providedKey, adminKey)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  const limitParam = Number(request.nextUrl.searchParams.get("limit") || "50");
  const records = await listProjectInquiries(limitParam);
  return NextResponse.json({ ok: true, count: records.length, records });
}
