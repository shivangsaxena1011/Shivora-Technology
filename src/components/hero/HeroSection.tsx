"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SparkCoreCanvas } from "@/components/three/SparkCoreCanvas";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#080B16] pt-24 pb-8">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="bg-forge-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#080B16] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080B16] to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-md border border-white/10 bg-[#101725] px-3 py-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#72E4C3]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A0AAB9]">
              {siteConfig.parentBadge}
            </span>
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[1.08] tracking-tight text-[#F4F7FA] sm:text-5xl lg:text-6xl">
            Your Business Deserves{" "}
            <span className="text-[#72E4C3]">Better Digital Experiences.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0AAB9] sm:text-lg">
            We design and develop websites, custom software and intelligent
            business systems that help companies operate smarter and grow with
            confidence.
          </p>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-[#C3A5FF]">
            {siteConfig.secondaryTagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#72E4C3] px-6 py-3.5 text-sm font-semibold text-[#080B16] transition-transform hover:-translate-y-0.5 hover:bg-[#85ebd0]"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/work"
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#101725] px-6 py-3.5 text-sm font-medium text-[#F4F7FA] transition-colors hover:border-[#C3A5FF]/60 hover:text-[#C3A5FF]"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>

        {/* Right 3D Spark Core Column */}
        <div className="relative h-[360px] w-full sm:h-[440px] lg:col-span-6 lg:h-[540px]">
          <SparkCoreCanvas />
          <div className="pointer-events-none absolute bottom-2 right-2 hidden rounded border border-white/10 bg-[#080B16]/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#A0AAB9] sm:block">
            THE SPARK CORE &bull; INTERACTIVE 3D
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto flex flex-col items-center gap-1.5 pt-2">
        <a
          href="#introduction"
          aria-label="Scroll to introduction section"
          className="group flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-[#A0AAB9] transition-colors hover:text-[#72E4C3]"
        >
          <span>Scroll</span>
          <ChevronDown
            className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
