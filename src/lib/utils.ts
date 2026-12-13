import { siteConfig } from "@/config/site";
import type { ProjectInquiryInput } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function buildEnquirySummary(data: ProjectInquiryInput): string {
  const lines = [
    `Project Inquiry for ${siteConfig.name}`,
    `• Name: ${data.fullName}`,
    `• Business / Organization: ${data.businessName}`,
    `• Business Type: ${data.businessType}`,
    `• Email: ${data.email}`,
    `• Phone: ${data.phone}`,
    `• Required Service: ${data.requiredService}`,
    `• Expected Timeline: ${data.expectedTimeline}`,
  ];

  if (data.approximateBudget) {
    lines.push(`• Approximate Budget: ${data.approximateBudget}`);
  }
  if (data.referenceWebsite) {
    lines.push(`• Reference Website: ${data.referenceWebsite}`);
  }

  lines.push("", "Project Description:", data.projectDescription);
  return lines.join("\n");
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string | null {
  const cleaned = whatsappNumber.replace(/[^\d]/g, "");
  if (!cleaned) return null;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(
  email: string,
  data: ProjectInquiryInput
): string | null {
  const trimmed = email.trim();
  if (!trimmed) return null;
  const subject = `Project Inquiry: ${data.requiredService} — ${data.businessName || data.fullName}`;
  const body = buildEnquirySummary(data);
  return `mailto:${trimmed}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
