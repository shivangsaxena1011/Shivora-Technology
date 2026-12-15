"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SparkCoreCanvas } from "@/components/three/SparkCoreCanvas";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B0716] pt-24 pb-6">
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

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 py-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-md border border-white/10 bg-[#1A0F2E]/80 px-3 py-1.5 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#A855F7]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Digital Solutions &amp; AI Automation Agency
            </span>
          </div>

          <h1 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[1.06] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.35rem]">
            Your Business Deserves{" "}
            <span className="bg-gradient-to-r from-[#A855F7] to-[#F472B6] bg-clip-text text-transparent">
              Smarter Technology.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {siteConfig.heroSubheadline}
          </p>

          <p className="mt-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F472B6]">
            {siteConfig.positioning}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/start-your-project"
              className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(168,85,247,0.3)] transition-transform hover:-translate-y-0.5"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#1A0F2E]/70 px-6 py-3.5 text-sm font-medium text-[#F8FAFC] backdrop-blur-sm transition-colors hover:border-[#A855F7]/60 hover:text-[#A855F7]"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>
        </div>

        {/* Right 3D Core Column */}
        <div className="relative h-[320px] w-full sm:h-[400px] lg:col-span-6 lg:h-[450px]">
          <SparkCoreCanvas />
          <div className="pointer-events-none absolute bottom-2 right-2 hidden rounded border border-white/10 bg-[#0B0716]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:block">
            INTERACTIVE 3D NEXUS &bull; HOVER OR CLICK MODULES
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto flex flex-col items-center gap-1.5 pt-2">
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
