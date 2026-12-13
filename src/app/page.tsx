import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  ShoppingBag,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import {
  capabilitiesIntro,
  industriesData,
  processSteps,
  whyShivoraPoints,
} from "@/config/site";
import { HeroSection } from "@/components/hero/HeroSection";
import { Reveal } from "@/components/common/Reveal";
import { ServicesShowcase } from "@/components/services/ServicesShowcase";
import { PipelineSection } from "@/components/process/PipelineSection";
import { SelectedWorkSection } from "@/components/portfolio/SelectedWorkSection";
import { PricingAndEstimator } from "@/components/common/PricingAndEstimator";
import { FaqSection } from "@/components/common/FaqSection";

const industryIcons = {
  GraduationCap,
  Stethoscope,
  UtensilsCrossed,
  ShoppingBag,
  Building2,
  Briefcase,
};

export default function HomePage() {
  return (
    <>
      {/* SECTION A: HERO */}
      <HeroSection />

      {/* SECTION B: INTRODUCTION */}
      <section
        id="introduction"
        className="border-t border-white/10 bg-[#101725] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
                  Digital Forge &bull; Practical Engineering
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold leading-tight text-[#F4F7FA] sm:text-4xl lg:text-5xl">
                  Technology should solve problems. Not create more of them.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-[#A0AAB9]">
                  We help businesses improve their digital presence, simplify
                  operations and build better customer experiences through
                  thoughtful design and practical engineering.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {capabilitiesIntro.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#080B16] p-6 sm:p-7">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.22em] text-[#72E4C3]">
                    {item.code}
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A0AAB9]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C: WHAT WE BUILD */}
      <ServicesShowcase />

      {/* SECTION D: INTERACTIVE CAPABILITIES */}
      <PipelineSection />

      {/* SECTION E: INDUSTRIES */}
      <section className="border-t border-white/10 bg-[#080B16] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
                Industries We Serve
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
                Focused on real operational bottlenecks across sectors.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((industry, idx) => {
              const Icon = industryIcons[industry.iconName];
              return (
                <Reveal key={industry.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#101725] p-6 transition-colors hover:border-[#72E4C3]/35">
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141E2C] text-[#72E4C3]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
                        {industry.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A0AAB9]">
                        {industry.problem}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-white/10 pt-4 text-xs text-[#C3A5FF]">
                      <strong className="font-semibold">Approach: </strong>
                      {industry.solution}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION F: SELECTED WORK (CONCEPT DEMONSTRATIONS) */}
      <SelectedWorkSection />

      {/* SECTION G: WHY SHIVORA */}
      <section className="border-t border-white/10 bg-[#101725] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C3A5FF]">
                Why SHIVORA Technologies
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
                Built around your business. Engineered for what&apos;s next.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyShivoraPoints.map((point, idx) => (
              <Reveal key={point.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#080B16] p-6">
                  <div className="h-1.5 w-8 rounded-full bg-[#72E4C3]" />
                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0AAB9]">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H: HOW WE WORK */}
      <section className="border-t border-white/10 bg-[#080B16] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
                How We Work
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
                A structured path from first call to launch.
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C3A5FF] transition-colors hover:text-[#72E4C3]"
            >
              <span>See detailed delivery process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#101725] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] text-[#72E4C3]">
                      STEP {item.step}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#C3A5FF]" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#F4F7FA]/90">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#A0AAB9]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I: PRICING & ESTIMATOR */}
      <PricingAndEstimator />

      {/* SECTION J: FAQ */}
      <FaqSection />

      {/* SECTION K: FINAL CTA */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#080B16] py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="bg-core-aura pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="bg-forge-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
            SHIVORA Technologies &bull; Youth Forge Ecosystem
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold leading-tight text-[#F4F7FA] sm:text-5xl">
            Your next digital transformation starts with one conversation.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A0AAB9] sm:text-lg">
            Have a business challenge, product idea or website requirement?
            Let&apos;s build something meaningful.
          </p>
          <div className="mt-9 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#72E4C3] px-7 py-4 text-sm font-semibold text-[#080B16] transition-transform hover:-translate-y-0.5 hover:bg-[#85ebd0]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
