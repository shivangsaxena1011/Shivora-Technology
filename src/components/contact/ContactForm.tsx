"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from "lucide-react";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  buildEnquiryMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  cn,
} from "@/lib/utils";
import { validateContactForm } from "@/lib/validation";
import type { ContactFormData, ContactFormErrors } from "@/types";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");
  const initialService =
    initialServiceParam &&
    servicesData.some((s) => s.title === initialServiceParam)
      ? initialServiceParam
      : servicesData[0].title;

  const [formData, setFormData] = useState<ContactFormData>(() => ({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    service: initialService,
    budgetRange: siteConfig.budgetRanges[0],
    description: "",
  }));

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handlePrepareEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMessage(null);
      return;
    }
    setErrors({});
    setPreparedMessage(buildEnquiryMessage(formData));
  };

  const whatsappUrl = preparedMessage
    ? buildWhatsAppUrl(siteConfig.contact.whatsappNumber, preparedMessage)
    : null;
  const mailtoUrl = preparedMessage
    ? buildMailtoUrl(siteConfig.contact.email, formData)
    : null;

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handlePrepareEnquiry}
      noValidate
      className="rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={formData.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA] placeholder:text-[#A0AAB9]/50",
              errors.fullName ? "border-red-400" : "border-white/15"
            )}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
          >
            Business / Organization *
          </label>
          <input
            id="businessName"
            type="text"
            value={formData.businessName}
            onChange={(e) => handleChange("businessName", e.target.value)}
            placeholder="Company, institute, or clinic name"
            aria-invalid={Boolean(errors.businessName)}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA] placeholder:text-[#A0AAB9]/50",
              errors.businessName ? "border-red-400" : "border-white/15"
            )}
          />
          {errors.businessName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.businessName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@organization.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA] placeholder:text-[#A0AAB9]/50",
              errors.email ? "border-red-400" : "border-white/15"
            )}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA] placeholder:text-[#A0AAB9]/50",
              errors.phone ? "border-red-400" : "border-white/15"
            )}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
          >
            Required Service *
          </label>
          <select
            id="service"
            value={formData.service}
            onChange={(e) => handleChange("service", e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA]"
          >
            {servicesData.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="budgetRange"
            className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
          >
            Project Budget Range *
          </label>
          <select
            id="budgetRange"
            value={formData.budgetRange}
            onChange={(e) => handleChange("budgetRange", e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA]"
          >
            {siteConfig.budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="description"
          className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          rows={4}
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Describe your business, what you want to build, and any timeline or workflow goals..."
          aria-invalid={Boolean(errors.description)}
          className={cn(
            "mt-2 w-full rounded-lg border bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA] placeholder:text-[#A0AAB9]/50",
            errors.description ? "border-red-400" : "border-white/15"
          )}
        />
        {errors.description && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#A0AAB9]">
          No data is stored in your browser. Validate your brief to launch
          WhatsApp or Email.
        </p>
        <button
          type="submit"
          className="rounded-lg bg-[#72E4C3] px-6 py-3 text-sm font-semibold text-[#080B16] transition-opacity hover:opacity-90"
        >
          Prepare Enquiry Message
        </button>
      </div>

      {/* Prepared Enquiry Dispatch Panel */}
      {preparedMessage && (
        <div className="mt-8 rounded-xl border border-[#72E4C3]/40 bg-[#080B16] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#72E4C3]">
            Enquiry Ready to Send
          </p>
          <p className="mt-1.5 text-xs text-[#A0AAB9]">
            Your enquiry has not been automatically transmitted. Choose a
            channel below to send it directly to SHIVORA Technologies:
          </p>

          <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#101725] p-3.5 font-mono text-xs text-[#F4F7FA]/90">
            {preparedMessage}
          </pre>

          <div className="mt-4 flex flex-wrap gap-3">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#72E4C3] px-4 py-2.5 text-xs font-semibold text-[#080B16]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#141E2C] px-4 py-2.5 text-xs text-[#A0AAB9]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  WhatsApp dispatch requires{" "}
                  <code>NEXT_PUBLIC_WHATSAPP_NUMBER</code>
                </span>
              </span>
            )}

            {mailtoUrl ? (
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#101725] px-4 py-2.5 text-xs font-semibold text-[#F4F7FA] hover:border-[#C3A5FF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#141E2C] px-4 py-2.5 text-xs text-[#A0AAB9]">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>
                  Email fallback requires{" "}
                  <code>NEXT_PUBLIC_CONTACT_EMAIL</code>
                </span>
              </span>
            )}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#101725] px-4 py-2.5 text-xs font-medium text-[#F4F7FA] hover:border-[#72E4C3]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#72E4C3]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Enquiry Text</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
