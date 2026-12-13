import { siteConfig } from "@/config/site";
import type { ContactFormData } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildEnquiryMessage(data: ContactFormData): string {
  const lines = [
    `Hello ${siteConfig.name} Team,`,
    "",
    "I would like to discuss a digital project:",
    `• Name: ${data.fullName.trim()}`,
    `• Business / Organization: ${data.businessName.trim()}`,
    `• Email: ${data.email.trim()}`,
    `• Phone / WhatsApp: ${data.phone.trim()}`,
    `• Required Service: ${data.service}`,
    `• Indicative Budget: ${data.budgetRange}`,
    "",
    "Project Details:",
    data.description.trim(),
  ];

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
  data: ContactFormData
): string | null {
  const trimmed = email.trim();
  if (!trimmed) return null;
  const subject = `Project Enquiry: ${data.service} — ${data.businessName.trim() || data.fullName.trim()}`;
  const body = buildEnquiryMessage(data);
  return `mailto:${trimmed}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
