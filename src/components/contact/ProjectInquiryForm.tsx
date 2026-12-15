"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  buildEnquirySummary,
  buildMailtoUrl,
  buildWhatsAppUrl,
  cn,
} from "@/lib/utils";
import { validateInquiryPayload } from "@/lib/validation";
import type { ProjectInquiryErrors, ProjectInquiryInput } from "@/types";

interface SubmissionSuccessState {
  referenceId: string;
  createdAt: string;
  message: string;
  submittedPayload: ProjectInquiryInput;
}

const STARTER_EXAMPLES = [
  "I need a website for my coaching institute.",
  "I want to automate my business operations.",
  "I need a custom dashboard for company data.",
];

export function ProjectInquiryForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");
  const initialDescriptionParam =
    searchParams.get("description")?.trim().slice(0, 600) || "";
  const matchedService = initialServiceParam
    ? servicesData.find(
        (s) => s.title === initialServiceParam || s.slug === initialServiceParam
      )
    : undefined;
  const initialService = matchedService
    ? matchedService.title
    : servicesData[0].title;

  const [step, setStep] = useState<1 | 2>(1);
  const [showOptional, setShowOptional] = useState(false);
  const [formStartedAt] = useState<number>(() => Date.now());
  const [formData, setFormData] = useState<ProjectInquiryInput>(() => ({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    businessType: siteConfig.businessTypes[0],
    requiredService: initialService,
    projectDescription: initialDescriptionParam,
    expectedTimeline: siteConfig.timelines[1],
    approximateBudget: "",
    referenceWebsite: "",
    companyWebsiteConfirm: "",
  }));

  const [errors, setErrors] = useState<ProjectInquiryErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successState, setSuccessState] =
    useState<SubmissionSuccessState | null>(null);
  const [syncedUrlService, setSyncedUrlService] = useState(
    matchedService?.title ?? ""
  );
  const [syncedUrlDescription, setSyncedUrlDescription] = useState(
    initialDescriptionParam
  );

  if (
    (matchedService && matchedService.title !== syncedUrlService) ||
    (initialDescriptionParam && initialDescriptionParam !== syncedUrlDescription)
  ) {
    if (matchedService && matchedService.title !== syncedUrlService) {
      setSyncedUrlService(matchedService.title);
    }
    if (
      initialDescriptionParam &&
      initialDescriptionParam !== syncedUrlDescription
    ) {
      setSyncedUrlDescription(initialDescriptionParam);
    }
    setFormData((prev) => ({
      ...prev,
      requiredService: matchedService?.title || prev.requiredService,
      projectDescription: initialDescriptionParam || prev.projectDescription,
    }));
  }

  const handleChange = (field: keyof ProjectInquiryInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        delete next.form;
        return next;
      });
    }
  };

  const handleNextStep = () => {
    const check = validateInquiryPayload({
      ...formData,
      // Provide placeholder contact values just to validate Step 1 fields cleanly
      fullName: "Placeholder Name",
      businessName: "Placeholder Business",
      email: "placeholder@example.com",
      phone: "9999999999",
    });

    const step1Errors: ProjectInquiryErrors = {};
    if (check.errors.requiredService) {
      step1Errors.requiredService = check.errors.requiredService;
    }
    if (check.errors.expectedTimeline) {
      step1Errors.expectedTimeline = check.errors.expectedTimeline;
    }
    if (check.errors.projectDescription) {
      step1Errors.projectDescription = check.errors.projectDescription;
    }
    if (check.errors.referenceWebsite) {
      step1Errors.referenceWebsite = check.errors.referenceWebsite;
    }

    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      if (step1Errors.referenceWebsite) {
        setShowOptional(true);
      }
      return;
    }

    setErrors({});
    setStep(2);
  };

  const revealStepForErrors = (fieldErrors: ProjectInquiryErrors) => {
    if (
      fieldErrors.projectDescription ||
      fieldErrors.requiredService ||
      fieldErrors.expectedTimeline ||
      fieldErrors.referenceWebsite
    ) {
      if (fieldErrors.referenceWebsite) {
        setShowOptional(true);
      }
      setStep(1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessState(null);

    const payload: ProjectInquiryInput = {
      ...formData,
      formStartedAt,
    };

    const clientCheck = validateInquiryPayload(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      revealStepForErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let result: {
        ok?: boolean;
        referenceId?: string;
        createdAt?: string;
        message?: string;
        error?: string;
        fieldErrors?: ProjectInquiryErrors;
      } = {};

      try {
        result = (await response.json()) as typeof result;
      } catch {
        result = {
          ok: false,
          error: "Unexpected server response. Please try again shortly.",
        };
      }

      if (!response.ok || !result.ok || !result.referenceId) {
        const fieldErrors = result.fieldErrors || {};
        setErrors({
          ...fieldErrors,
          form:
            result.error ||
            "Unable to submit your inquiry right now. Please review your details and try again.",
        });
        revealStepForErrors(fieldErrors);
        return;
      }

      setSuccessState({
        referenceId: result.referenceId,
        createdAt: result.createdAt || new Date().toISOString(),
        message:
          result.message ||
          "Your project inquiry has been securely recorded.",
        submittedPayload: clientCheck.sanitized,
      });

      setStep(1);
      setShowOptional(false);
      setFormData({
        fullName: "",
        businessName: "",
        email: "",
        phone: "",
        businessType: siteConfig.businessTypes[0],
        requiredService: initialService,
        projectDescription: "",
        expectedTimeline: siteConfig.timelines[1],
        approximateBudget: "",
        referenceWebsite: "",
        companyWebsiteConfirm: "",
      });
    } catch {
      setErrors({
        form: "Network error while submitting your inquiry. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappFollowUp = successState
    ? buildWhatsAppUrl(
        siteConfig.contact.whatsappNumber,
        `Reference ID: ${successState.referenceId}\n\n${buildEnquirySummary(successState.submittedPayload)}`
      )
    : null;

  const emailFollowUp = successState
    ? buildMailtoUrl(siteConfig.contact.email, successState.submittedPayload)
    : null;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8">
      {successState ? (
        <div
          role="status"
          className="rounded-xl border border-[#A855F7]/50 bg-[#0B0716] p-6 sm:p-8"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#A855F7]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
                Inquiry Recorded Successfully
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F8FAFC]">
                Reference ID: {successState.referenceId}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {successState.message}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-white/10 bg-[#1A0F2E]/50 p-4 text-xs text-slate-300">
            <p>
              <strong className="text-[#F8FAFC]">Business: </strong>
              {successState.submittedPayload.businessName} (
              {successState.submittedPayload.businessType})
            </p>
            <p className="mt-1">
              <strong className="text-[#F8FAFC]">Service: </strong>
              {successState.submittedPayload.requiredService} &bull;{" "}
              {successState.submittedPayload.expectedTimeline}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSuccessState(null)}
              className="rounded-lg border border-white/15 bg-[#1A0F2E] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#A855F7]"
            >
              Submit Another Inquiry
            </button>

            {whatsappFollowUp && (
              <a
                href={whatsappFollowUp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A855F7] px-4 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Also Message on WhatsApp</span>
              </a>
            )}

            {emailFollowUp && (
              <a
                href={emailFollowUp}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#1A0F2E] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Copy via Email</span>
              </a>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {/* Honeypot Anti-Spam Field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="companyWebsiteConfirm">Leave this field empty</label>
            <input
              id="companyWebsiteConfirm"
              name="companyWebsiteConfirm"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.companyWebsiteConfirm || ""}
              onChange={(e) =>
                handleChange("companyWebsiteConfirm", e.target.value)
              }
            />
          </div>

          {/* Clean 2-Step Progress Indicator */}
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-current={step === 1 ? "step" : undefined}
                onClick={() => setStep(1)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                  step === 1
                    ? "bg-[#A855F7]/20 text-[#A855F7]"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                1. Your Project
              </button>
              <span className="text-slate-600">/</span>
              <button
                type="button"
                aria-current={step === 2 ? "step" : undefined}
                onClick={() => {
                  if (step === 1) {
                    handleNextStep();
                  }
                }}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                  step === 2
                    ? "bg-[#A855F7]/20 text-[#A855F7]"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                2. Contact Details
              </button>
            </div>
            <span className="text-xs text-slate-400">Step {step} of 2</span>
          </div>

          {errors.form && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-400/50 bg-red-950/30 p-4 text-sm text-red-200"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{errors.form}</span>
            </div>
          )}

          {step === 1 ? (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="requiredService"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    What do you need? *
                  </label>
                  <select
                    id="requiredService"
                    value={formData.requiredService}
                    onChange={(e) =>
                      handleChange("requiredService", e.target.value)
                    }
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] sm:text-sm"
                  >
                    {servicesData.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="expectedTimeline"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Target Timeline *
                  </label>
                  <select
                    id="expectedTimeline"
                    value={formData.expectedTimeline}
                    onChange={(e) =>
                      handleChange("expectedTimeline", e.target.value)
                    }
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] sm:text-sm"
                  >
                    {siteConfig.timelines.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="projectDescription"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Briefly describe what you want to build *
                </label>
                <textarea
                  id="projectDescription"
                  rows={4}
                  required
                  value={formData.projectDescription}
                  onChange={(e) =>
                    handleChange("projectDescription", e.target.value)
                  }
                  placeholder="Tell us about your business goal or operational problem..."
                  aria-invalid={Boolean(errors.projectDescription)}
                  className={cn(
                    "mt-2 w-full rounded-lg border bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm",
                    errors.projectDescription
                      ? "border-red-400"
                      : "border-white/15"
                  )}
                />
                {errors.projectDescription && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.projectDescription}
                  </p>
                )}

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-400">Examples:</span>
                  {STARTER_EXAMPLES.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleChange("projectDescription", prompt)}
                      className="rounded-md border border-white/10 bg-[#0B0716] px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-[#A855F7]/60 hover:text-[#F8FAFC]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowOptional((prev) => !prev)}
                  className="text-xs font-medium text-[#A855F7] transition-colors hover:text-[#F472B6]"
                >
                  {showOptional
                    ? "− Hide optional budget & reference website"
                    : "+ Add approximate budget or reference website (optional)"}
                </button>

                {showOptional && (
                  <div className="mt-4 grid gap-5 rounded-xl border border-white/10 bg-[#0B0716]/60 p-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="approximateBudget"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Approximate Budget
                      </label>
                      <select
                        id="approximateBudget"
                        value={formData.approximateBudget || ""}
                        onChange={(e) =>
                          handleChange("approximateBudget", e.target.value)
                        }
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] sm:text-sm"
                      >
                        <option value="">Prefer to discuss later</option>
                        {siteConfig.budgetOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="referenceWebsite"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Reference Website
                      </label>
                      <input
                        id="referenceWebsite"
                        type="url"
                        value={formData.referenceWebsite || ""}
                        onChange={(e) =>
                          handleChange("referenceWebsite", e.target.value)
                        }
                        placeholder="https://example.com"
                        aria-invalid={Boolean(errors.referenceWebsite)}
                        className={cn(
                          "mt-2 w-full rounded-lg border bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm",
                          errors.referenceWebsite
                            ? "border-red-400"
                            : "border-white/15"
                        )}
                      />
                      {errors.referenceWebsite && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.referenceWebsite}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <span>Continue to Contact Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={cn(
                      "mt-2 w-full rounded-lg border bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm",
                      errors.fullName ? "border-red-400" : "border-white/15"
                    )}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Business / Company Name *
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) =>
                      handleChange("businessName", e.target.value)
                    }
                    placeholder="Company, startup, or institute name"
                    aria-invalid={Boolean(errors.businessName)}
                    className={cn(
                      "mt-2 w-full rounded-lg border bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm",
                      errors.businessName ? "border-red-400" : "border-white/15"
                    )}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      "mt-2 w-full rounded-lg border bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm",
                      errors.email ? "border-red-400" : "border-white/15"
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="Phone or WhatsApp number"
                    aria-invalid={Boolean(errors.phone)}
                    className={cn(
                      "mt-2 w-full rounded-lg border bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-slate-500 sm:text-sm",
                      errors.phone ? "border-red-400" : "border-white/15"
                    )}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="businessType"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Business Type *
                </label>
                <select
                  id="businessType"
                  value={formData.businessType}
                  onChange={(e) => handleChange("businessType", e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0716] px-3.5 py-2.5 text-base text-[#F8FAFC] sm:text-sm"
                >
                  {siteConfig.businessTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B0716] px-4 py-3 text-xs font-semibold text-slate-300 transition-colors hover:text-[#F8FAFC]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.28)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Project Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
