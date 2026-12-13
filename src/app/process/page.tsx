import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { processSteps } from "@/config/site";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How SHIVORA Technologies takes projects from discovery and proposals to milestones, testing, deployment, and handover.",
};

const deliveryMilestones = [
  {
    phase: "01. Discovery & Requirement Mapping",
    details:
      "We review your current business workflow, target customers, content readiness, and operational pain points.",
    outputs: ["Scope summary", "Feature priority list", "Technical feasibility check"],
  },
  {
    phase: "02. Proposal & Milestone Plan",
    details:
      "You receive a clear written proposal outlining deliverables, indicative timeline, third-party requirements (domain/hosting), and milestone structure.",
    outputs: ["Transparent scope document", "Milestone schedule", "Pricing breakdown"],
  },
  {
    phase: "03. Experience & Architecture Design",
    details:
      "We structure page hierarchy, data models, and responsive layouts so both desktop and mobile users experience clarity.",
    outputs: ["Information architecture", "Visual direction", "Component blueprint"],
  },
  {
    phase: "04. Iterative Engineering & Testing",
    details:
      "We build with modular TypeScript and modern web standards—verifying responsiveness, keyboard navigation, form validation, and performance.",
    outputs: ["Responsive UI build", "Cross-device testing", "Performance & SEO checks"],
  },
  {
    phase: "05. Deployment, Handover & Support",
    details:
      "Once approved, we deploy to production, walk you through how to manage or update your system, and offer ongoing Digital Support if needed.",
    outputs: ["Production launch", "Walkthrough & documentation", "Post-launch support options"],
  },
];

export default function ProcessPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C3A5FF]">
          Delivery Process
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA] sm:text-5xl">
          Predictable execution from discovery to handover.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A0AAB9]">
          Great software and websites come from clear communication at every
          milestone—not guesswork.
        </p>

        {/* Core 4 Steps */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-xl border border-white/10 bg-[#101725] p-5"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-[#72E4C3]">
                {step.step}
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
                {step.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A0AAB9]">
                {step.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Delivery Milestones */}
        <div className="mt-14 space-y-6">
          {deliveryMilestones.map((item) => (
            <div
              key={item.phase}
              className="rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8"
            >
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
                {item.phase}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A0AAB9]">
                {item.details}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {item.outputs.map((out) => (
                  <span
                    key={out}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080B16] px-3 py-1.5 text-xs text-[#F4F7FA]"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#72E4C3]"
                      aria-hidden="true"
                    />
                    <span>{out}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-start">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#72E4C3] px-6 py-3.5 text-sm font-semibold text-[#080B16]"
          >
            <span>Start Discovery for Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
