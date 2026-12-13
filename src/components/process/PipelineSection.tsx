"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { pipelineSteps } from "@/config/site";
import { cn } from "@/lib/utils";

export function PipelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = pipelineSteps[activeIndex];

  return (
    <section className="border-t border-white/10 bg-[#101725] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C3A5FF]">
            Interactive Capabilities
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
            From an idea to a working system.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A0AAB9] sm:text-base">
            Select any stage in our transformation pipeline to see how raw
            operational challenges become structured digital products.
          </p>
        </div>

        {/* Interactive Pipeline Nodes */}
        <div className="mt-12 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2">
          {pipelineSteps.map((node, index) => {
            const isActive = index === activeIndex;
            return (
              <React.Fragment key={node.step}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={cn(
                    "flex flex-1 flex-col items-start rounded-xl border p-4 text-left transition-all",
                    isActive
                      ? "border-[#72E4C3] bg-[#141E2C] shadow-[0_0_24px_rgba(114,228,195,0.12)]"
                      : "border-white/10 bg-[#080B16]/70 hover:border-white/25"
                  )}
                >
                  <span
                    className={cn(
                      "text-[11px] font-semibold tracking-[0.18em]",
                      isActive ? "text-[#72E4C3]" : "text-[#A0AAB9]"
                    )}
                  >
                    STAGE {node.step}
                  </span>
                  <span className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-wide text-[#F4F7FA]">
                    {node.label}
                  </span>
                </button>

                {index < pipelineSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-0.5 text-[#72E4C3]/60 lg:px-1"
                  >
                    <ArrowDown className="h-4 w-4 lg:hidden" />
                    <ArrowRight className="hidden h-4 w-4 lg:block" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Stage Readout */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#080B16] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72E4C3]">
                Stage {current.step} &mdash; {current.label}
              </span>
              <p className="mt-2 text-base leading-relaxed text-[#F4F7FA] sm:text-lg">
                {current.detail}
              </p>
            </div>
            <div className="shrink-0 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-white/10 sm:text-4xl">
              {current.step} / 05
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
