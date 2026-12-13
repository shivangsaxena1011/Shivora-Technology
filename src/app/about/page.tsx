import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig, whyShivoraPoints } from "@/config/site";

export const metadata: Metadata = {
  title: "About SHIVORA",
  description:
    "SHIVORA Technologies is a B2B digital solutions agency building websites, AI automation, custom software, dashboards, and system integrations for growing businesses.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
          About SHIVORA Technologies
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          {siteConfig.positioning}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">
          SHIVORA Technologies is an independent digital solutions and software
          engineering company focused on helping businesses, startups,
          institutes, and growing organizations modernize how they operate and
          serve customers.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
              Our Focus
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Many capable businesses are held back by slow websites, manual
              enquiry follow-ups, disconnected Excel sheets, and repetitive
              administrative tasks. We combine web engineering, AI workflow
              automation, and custom software design to turn those friction
              points into dependable digital systems.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
              Practical Over Hype
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              We do not push unnecessary complexity or inflated promises. Every
              architecture decision—from a focused business website to an
              AI-assisted support workflow or internal CRM—is chosen for clarity,
              reliability, and long-term maintainability.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F8FAFC]">
            How We Work With Clients
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyShivoraPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-white/10 bg-[#130B24] p-5"
              >
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#F8FAFC]">
                  {point.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#A855F7]/30 bg-[#1A0F2E]/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
              Planning a website, automation workflow, or custom system?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Share your requirements and let&apos;s explore the cleanest path
              forward.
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
