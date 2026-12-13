import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { processSteps } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How SHIVORA Technologies executes projects across 5 clear stages: Understand Your Business, Plan the Solution, Design & Development, Testing & Delivery, and Ongoing Support.",
};

export default function ProcessPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
          Our Process
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Structured delivery from discovery to ongoing support.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
          Every website, AI automation workflow, and custom application follows
          a clear five-step engineering process so you always know what is being
          built and why.
        </p>

        <div className="mt-14 space-y-6">
          {processSteps.map((step) => (
            <article
              key={step.step}
              className="rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded border border-[#A855F7]/40 bg-[#1A0F2E] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#A855F7]">
                  {step.step}
                </span>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {step.title}
                </h2>
              </div>

              <p className="mt-3 text-base font-medium text-[#F472B6]">
                {step.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {step.details}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                {step.outputs.map((out) => (
                  <span
                    key={out}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B0716] px-3 py-1.5 text-xs text-slate-200"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#A855F7]"
                      aria-hidden="true"
                    />
                    <span>{out}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-start">
          <Link
            href="/start-your-project"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-6 py-3.5 text-sm font-semibold text-white"
          >
            <span>Start Step 1 &mdash; Share Your Requirements</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
