"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { solutionBlueprints } from "@/config/solutions";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Web Platforms",
  "AI & Automation",
  "Custom Software",
  "Dashboards & APIs",
] as const;

export function SolutionsGalleryClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return solutionBlueprints;
    return solutionBlueprints.filter((b) => b.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter business solutions by category"
        className="mt-10 flex flex-wrap gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
              selectedCategory === cat
                ? "border-[#A855F7] bg-[#1A0F2E] text-[#A855F7]"
                : "border-white/10 bg-[#130B24] text-slate-300 hover:text-[#F8FAFC]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#130B24] p-6 transition-colors hover:border-[#A855F7]/50"
          >
            <div>
              <span className="inline-block rounded border border-[#A855F7]/30 bg-[#1A0F2E] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A855F7]">
                {item.category}
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F8FAFC]">
                {item.title}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                <strong className="text-slate-200">Challenge: </strong>
                {item.problem}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.solution}
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {item.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2 text-xs text-slate-200"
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

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <Link
                href={`/services/${item.relatedServiceSlug}`}
                className="text-xs font-medium text-slate-300 transition-colors hover:text-[#A855F7]"
              >
                Service Scope
              </Link>
              <Link
                href={`/start-your-project?service=${encodeURIComponent(item.relatedServiceSlug)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F472B6] transition-colors hover:text-[#A855F7]"
              >
                <span>Request Solution</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
