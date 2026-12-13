import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Submit your project brief to SHIVORA Technologies for websites, AI automation, custom software, dashboards, or API integrations.",
};

export default function StartYourProjectPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
          Project Kickoff Brief
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Start Your Project with SHIVORA.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          Tell us about your business, what you want to build or automate, and
          your timeline. We will review your submission and follow up with a
          clear technical roadmap.
        </p>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-white/10 bg-[#130B24] p-8 text-sm text-slate-400">
                Loading project inquiry form...
              </div>
            }
          >
            <ProjectInquiryForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
