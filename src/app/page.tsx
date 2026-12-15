import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/config/services";
import {
  industriesData,
  processSteps,
  siteConfig,
  whyShivoraPoints,
} from "@/config/site";
import { HeroSection } from "@/components/hero/HeroSection";
import { CapabilitiesTabs } from "@/components/solutions/CapabilitiesTabs";
import { FaqSection } from "@/components/common/FaqSection";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <HeroSection />

      {/* 1. CLEAN SERVICES GRID */}
      <section
        id="services-overview"
        className="scroll-mt-20 border-t border-white/10 bg-[#0B0716] py-12 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
                Our Services
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Everything your business needs to work smarter.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F472B6] transition-colors hover:text-[#A855F7]"
            >
              <span>Compare all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#130B24] p-6 transition-colors hover:border-[#A855F7]/60"
              >
                <div>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] text-[#F472B6]">
                    {service.code}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#A855F7]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {service.tagline}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors group-hover:text-[#F8FAFC]">
                  <span>View details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHAT WE BUILD — UNIFIED 3-TAB SHOWCASE */}
      <CapabilitiesTabs />

      {/* 3. HOW WE WORK — SCANNABLE 5-STEP STRIP */}
      <section className="border-t border-white/10 bg-[#0B0716] py-12 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
                Our Process
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Simple, transparent delivery in 5 steps.
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F472B6] transition-colors hover:text-[#A855F7]"
            >
              <span>See detailed workflow</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-white/10 bg-[#130B24] p-5"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F472B6]">
                  {step.step}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHO WE HELP & WHY SHIVORA (CALM 2-COLUMN BAND) */}
      <section className="border-t border-white/10 bg-[#1A0F2E]/30 py-12 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
              Who We Help
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              Built for growing businesses, startups, and institutes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              We partner with teams who want reliable software and practical
              automation without agency complexity.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {industriesData.map((industry) => (
                <span
                  key={industry.slug}
                  className="rounded-lg border border-white/10 bg-[#0B0716] px-3 py-1.5 text-xs text-slate-200"
                >
                  {industry.title}
                </span>
              ))}
            </div>

            <Link
              href="/industries"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7] transition-colors hover:text-[#F472B6]"
            >
              <span>See how we help each industry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0B0716] p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
              Why Choose SHIVORA
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
              {siteConfig.positioning}
            </h3>

            <ul className="mt-6 space-y-4">
              {whyShivoraPoints.slice(0, 4).map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F472B6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {point.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. TOP 4 FAQS */}
      <FaqSection limit={4} showViewAllLink />

      {/* 6. GUIDED 2-STEP PROJECT INQUIRY */}
      <section
        id="project-inquiry"
        className="scroll-mt-20 border-t border-white/10 bg-[#0B0716] py-12 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
              Start Your Project
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Tell us what you want to build.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Two quick steps to share your project goals and receive a clear
              roadmap.
            </p>
          </div>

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
      </section>
    </>
  );
}
