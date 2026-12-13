import React, { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Rocket,
  ShoppingBag,
  Store,
  Wrench,
} from "lucide-react";
import {
  industriesData,
  siteConfig,
  whyShivoraPoints,
} from "@/config/site";
import {
  aiCapabilitiesHighlights,
  customSoftwareModules,
  solutionBlueprints,
} from "@/config/solutions";
import { HeroSection } from "@/components/hero/HeroSection";
import { Reveal } from "@/components/common/Reveal";
import { ServicesShowcase } from "@/components/services/ServicesShowcase";
import { PipelineSection } from "@/components/process/PipelineSection";
import { FaqSection } from "@/components/common/FaqSection";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";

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

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <HeroSection />

      {/* 1. SERVICES OVERVIEW */}
      <ServicesShowcase />

      {/* 2. WHAT WE CAN BUILD FOR YOUR BUSINESS */}
      <section className="border-t border-white/10 bg-[#130B24] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
                What We Can Build
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Practical digital systems tailored to real business needs.
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#A855F7] transition-colors hover:text-[#F472B6]"
            >
              <span>Explore solution blueprints</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutionBlueprints.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0716] p-6 transition-colors hover:border-[#A855F7]/50">
                  <div>
                    <span className="inline-block rounded border border-[#A855F7]/30 bg-[#1A0F2E] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A855F7]">
                      {item.category}
                    </span>
                    <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.solution}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                      {item.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-xs text-slate-300"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#F472B6]"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/services/${item.relatedServiceSlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7] transition-colors hover:text-[#F472B6]"
                    >
                      <span>Related service</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AI AUTOMATION CAPABILITIES */}
      <section className="border-t border-white/10 bg-[#0B0716] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#A855F7]/35 bg-[#1A0F2E] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#A855F7]">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI Automation Capabilities</span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Automate repetitive workflows without losing human control.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                We integrate AI where it delivers clear operational leverage—turning
                manual lead routing, document processing, and customer support
                into dependable automated pipelines.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/services/ai-workflow-automation"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1A0F2E] border border-[#A855F7]/50 px-5 py-3 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#A855F7]"
                >
                  <span>Explore AI Automation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {aiCapabilitiesHighlights.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#130B24] p-6">
                    <span className="text-xs font-bold tracking-[0.18em] text-[#F472B6]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CUSTOM SOFTWARE SOLUTIONS */}
      <section className="border-t border-white/10 bg-[#1A0F2E]/35 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="order-2 grid gap-5 sm:grid-cols-2 lg:order-1 lg:col-span-7">
              {customSoftwareModules.map((mod, idx) => (
                <Reveal key={mod.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#0B0716] p-6">
                    <div className="h-1 w-8 rounded-full bg-gradient-to-r from-[#A855F7] to-[#F472B6]" />
                    <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {mod.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#F472B6]/35 bg-[#130B24] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Custom Software Solutions</span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Software designed for your team&apos;s exact workflow.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                When spreadsheets slow down your operations or off-the-shelf SaaS
                does not fit, SHIVORA Technologies builds focused CRM,
                inventory, booking, and internal management applications.
              </p>
              <div className="mt-7">
                <Link
                  href="/services/custom-software-development"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B0716] px-5 py-3 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#F472B6]"
                >
                  <span>Explore Custom Software</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR DEVELOPMENT PROCESS */}
      <PipelineSection />

      {/* 6. INDUSTRIES WE SERVE */}
      <section className="border-t border-white/10 bg-[#0B0716] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
                Industries We Serve
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Built for growing businesses, institutes, and organizations.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F472B6] transition-colors hover:text-[#A855F7]"
            >
              <span>View all industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, idx) => {
              const Icon = industryIcons[industry.iconName];
              return (
                <Reveal key={industry.slug} delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#130B24] p-6 transition-colors hover:border-[#A855F7]/45">
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1A0F2E] text-[#A855F7]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
                        {industry.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {industry.howWeHelp}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {industry.recommendedSolutions.map((sol) => (
                        <span
                          key={sol}
                          className="rounded border border-white/10 bg-[#0B0716] px-2 py-0.5 text-[11px] text-slate-300"
                        >
                          {sol}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE SHIVORA */}
      <section className="border-t border-white/10 bg-[#1A0F2E]/30 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
              Why Choose SHIVORA
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              {siteConfig.positioning}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyShivoraPoints.map((point, idx) => (
              <Reveal key={point.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#0B0716] p-6">
                  <div className="h-1 w-8 rounded-full bg-gradient-to-r from-[#A855F7] to-[#F472B6]" />
                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 9. CONTACT & PROJECT INQUIRY SECTION */}
      <section
        id="project-inquiry"
        className="border-t border-white/10 bg-[#0B0716] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
              Start Your Project
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Tell us what you want to build.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
              Share your business goals, required service, and timeline. Your
              inquiry is validated and recorded directly so we can prepare a
              focused technical roadmap.
            </p>
          </div>

          <div className="mt-12">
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
