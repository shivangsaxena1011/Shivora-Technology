"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SparkCoreCanvas } from "@/components/three/SparkCoreCanvas";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B0716] pt-20 pb-5 sm:pt-24 sm:pb-6">
      <div
        aria-hidden="true"
        className="bg-agency-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="bg-violet-aura pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0716] to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-5 px-4 py-2 sm:gap-8 sm:px-6 sm:py-4 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1A0F2E]/80 px-2.5 py-1 backdrop-blur-sm sm:px-3 sm:py-1.5">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]"
              aria-hidden="true"
            />
            <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-300 sm:text-[11px] sm:tracking-[0.2em]">
              Digital Solutions &amp; AI Automation
            </span>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-[2rem] font-bold leading-[1.08] tracking-tight text-[#F8FAFC] sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
            Your Business Deserves{" "}
            <span className="bg-gradient-to-r from-[#A855F7] to-[#F472B6] bg-clip-text text-transparent">
              Smarter Technology.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
            {siteConfig.heroSubheadline}
          </p>

          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F472B6] sm:mt-3.5 sm:text-xs sm:tracking-[0.18em]">
            {siteConfig.positioning}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">
            <Link
              href="/start-your-project"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(168,85,247,0.3)] transition-transform hover:-translate-y-0.5 sm:px-6 sm:py-3.5"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#1A0F2E]/70 px-5 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#A855F7]/60 hover:text-[#A855F7] sm:px-6 sm:py-3.5"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>
        </div>

        {/* Right 3D Core Column */}
        <div className="relative h-[282px] w-full sm:h-[420px] lg:col-span-6 lg:h-[495px]">
          <SparkCoreCanvas />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto hidden flex-col items-center gap-1.5 pt-2 sm:flex">
        <a
          href="#services-overview"
          aria-label="Scroll to services overview"
          className="group flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-[#A855F7]"
        >
          <span>Explore</span>
          <ChevronDown
            className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
