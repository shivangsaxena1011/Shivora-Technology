import type { ProjectInquiryErrors, ProjectInquiryInput } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function sanitizeMultilineText(value: unknown, maxLength = 4000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function normalizeOptionalUrl(value: unknown): {
  valid: boolean;
  normalized: string;
} {
  const raw = sanitizeText(value, 300);
  if (!raw) {
    return { valid: true, normalized: "" };
  }

  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { valid: false, normalized: "" };
    }
    if (!parsed.hostname.includes(".")) {
      return { valid: false, normalized: "" };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return { valid: false, normalized: "" };
  }
}

export function validateInquiryPayload(raw: Partial<ProjectInquiryInput>): {
  valid: boolean;
  errors: ProjectInquiryErrors;
  sanitized: ProjectInquiryInput;
} {
  const errors: ProjectInquiryErrors = {};

  const fullName = sanitizeText(raw.fullName, 120);
  const businessName = sanitizeText(raw.businessName, 160);
  const email = sanitizeText(raw.email, 180).toLowerCase();
  const phone = sanitizeText(raw.phone, 30);
  const businessType = sanitizeText(raw.businessType, 100);
  const requiredService = sanitizeText(raw.requiredService, 120);
  const projectDescription = sanitizeMultilineText(raw.projectDescription, 3000);
  const expectedTimeline = sanitizeText(raw.expectedTimeline, 100);
  const approximateBudget = sanitizeText(raw.approximateBudget, 100);
  const referenceWebsiteResult = normalizeOptionalUrl(raw.referenceWebsite);

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!businessName || businessName.length < 2) {
    errors.businessName =
      "Please enter your business, startup, institute, or organization name.";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid business or personal email address.";
  }

  if (!phone || !PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid phone number (7–20 digits/characters).";
  }

  if (!businessType) {
    errors.businessType = "Please select your business type.";
  }

  if (!requiredService) {
    errors.requiredService = "Please select the required service.";
  }

  if (!expectedTimeline) {
    errors.expectedTimeline = "Please select your expected project timeline.";
  }

  if (!projectDescription || projectDescription.length < 20) {
    errors.projectDescription =
      "Please describe what you want to build (at least 20 characters).";
  }

  if (!referenceWebsiteResult.valid) {
    errors.referenceWebsite =
      "Please enter a valid website URL (e.g., https://example.com) or leave it blank.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      businessName,
      email,
      phone,
      businessType,
      requiredService,
      projectDescription,
      expectedTimeline,
      approximateBudget,
      referenceWebsite: referenceWebsiteResult.normalized,
      companyWebsiteConfirm: sanitizeText(raw.companyWebsiteConfirm, 120),
      formStartedAt:
        typeof raw.formStartedAt === "number" ? raw.formStartedAt : undefined,
    },
  };
}
