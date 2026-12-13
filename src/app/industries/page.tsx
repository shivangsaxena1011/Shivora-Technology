import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Layers,
  Rocket,
  ShoppingBag,
  Store,
  Wrench,
} from "lucide-react";
import { industriesData } from "@/config/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How SHIVORA Technologies serves SMBs, startups, local businesses, coaching institutes, educational organizations, entrepreneurs, retail, and service providers.",
};

const industryIcons = {
  Building2,
  Rocket,
  Store,
  GraduationCap,
  BookOpen,
  Briefcase,
  ShoppingBag,
  Wrench,
  Layers,
};

export default function IndustriesPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
          Industries We Serve
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Practical digital solutions across business sectors.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
          Every sector faces distinct operational hurdles. We adapt our
          websites, AI automation, and custom software to fit how your industry
          actually runs.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industriesData.map((industry) => {
            const Icon = industryIcons[industry.iconName];
            return (
              <article
                key={industry.slug}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#130B24] p-6 transition-colors hover:border-[#A855F7]/45"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1A0F2E] text-[#A855F7]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    <strong className="text-slate-200">Common Challenge: </strong>
                    {industry.challenge}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {industry.howWeHelp}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Recommended Systems
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {industry.recommendedSolutions.map((sol) => (
                      <span
                        key={sol}
                        className="rounded border border-white/10 bg-[#0B0716] px-2.5 py-1 text-[11px] text-slate-200"
                      >
                        {sol}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#A855F7]/30 bg-[#1A0F2E]/50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
              Do not see your exact niche listed?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Tell us about your operations and we will map a tailored digital
              approach.
            </p>
          </div>
          <Link
            href="/start-your-project"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-5 py-3 text-xs font-semibold text-white"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
