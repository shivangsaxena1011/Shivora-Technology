"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/config/services";
import { cn } from "@/lib/utils";

export function ServicesShowcase() {
  const [selectedSlug, setSelectedSlug] = useState(servicesData[0].slug);
  const activeService =
    servicesData.find((s) => s.slug === selectedSlug) ?? servicesData[0];

  return (
    <section
      id="services-overview"
      className="border-t border-white/10 bg-[#0B0716] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
              Core Services
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Technology built around measurable business outcomes.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F472B6] transition-colors hover:text-[#A855F7]"
          >
            <span>View all 6 services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Service Selector */}
          <div
            role="tablist"
            aria-label="SHIVORA Technologies Core Services"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {servicesData.map((service) => {
              const isSelected = service.slug === activeService.slug;
              return (
                <button
                  key={service.slug}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(service.slug)}
                  className={cn(
                    "group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-[#A855F7]/70 bg-[#1A0F2E] shadow-[0_0_24px_rgba(168,85,247,0.14)]"
                      : "border-white/10 bg-[#130B24]/70 hover:border-white/25 hover:bg-[#1A0F2E]/50"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest",
                        isSelected ? "text-[#F472B6]" : "text-slate-400"
                      )}
                    >
                      {service.code}
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#F8FAFC]">
                        {service.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                        {service.tagline}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      isSelected
                        ? "translate-x-0.5 -translate-y-0.5 text-[#A855F7]"
                        : "text-slate-400 group-hover:text-[#F8FAFC]"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detail Card */}
          <div
            role="tabpanel"
            aria-label={activeService.title}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A855F7]">
                Service {activeService.code}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                {activeService.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeService.summary}
              </p>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0716]/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F472B6]">
                  Business Benefits
                </p>
                <ul className="mt-3 space-y-2">
                  {activeService.businessBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  What We Deliver
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeService.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-[#1A0F2E]/70 px-3 py-1.5 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F472B6] transition-colors hover:text-[#A855F7]"
              >
                <span>View {activeService.shortTitle} Details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                href={`/start-your-project?service=${encodeURIComponent(activeService.title)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <span>Start {activeService.shortTitle} Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
