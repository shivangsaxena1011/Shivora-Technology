"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { processSteps } from "@/config/site";
import { cn } from "@/lib/utils";

export function PipelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processSteps[activeIndex];

  return (
    <section className="border-t border-white/10 bg-[#130B24] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
              Our Development Process
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              A disciplined 5-step path from business problem to reliable system.
            </h2>
          </div>
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A855F7] transition-colors hover:text-[#F472B6]"
          >
            <span>Explore full workflow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 5 Interactive Step Selectors */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex flex-col items-start rounded-xl border p-4 text-left transition-all",
                  isActive
                    ? "border-[#A855F7] bg-[#1A0F2E] shadow-[0_0_24px_rgba(168,85,247,0.16)]"
                    : "border-white/10 bg-[#0B0716]/70 hover:border-white/25"
                )}
              >
                <span
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-[0.18em]",
                    isActive ? "text-[#F472B6]" : "text-slate-400"
                  )}
                >
                  {item.step}
                </span>
                <span className="mt-2 font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F8FAFC]">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Card */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B0716] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A855F7]">
                {current.step} &mdash; {current.title}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
                {current.summary}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {current.details}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#1A0F2E]/50 p-4 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Key Outputs
              </p>
              <ul className="mt-3 space-y-2">
                {current.outputs.map((out) => (
                  <li
                    key={out}
                    className="flex items-center gap-2 text-xs text-[#F8FAFC]"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[#A855F7]"
                      aria-hidden="true"
                    />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
