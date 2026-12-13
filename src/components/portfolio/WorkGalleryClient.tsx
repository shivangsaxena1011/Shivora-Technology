"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/config/projects";
import { cn } from "@/lib/utils";
import { ConceptPreview } from "@/components/portfolio/ConceptPreview";
import { TiltCard } from "@/components/common/TiltCard";

const categories = ["All", "Websites", "Dashboards", "Hospitality"] as const;

export function WorkGalleryClient() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="group"
        aria-label="Filter concept demonstrations by category"
        className="mt-10 flex flex-wrap gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
              activeCategory === cat
                ? "border-[#72E4C3] bg-[#72E4C3]/15 text-[#72E4C3]"
                : "border-white/10 bg-[#101725] text-[#A0AAB9] hover:text-[#F4F7FA]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtered Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {filtered.map((project) => (
          <TiltCard key={project.slug} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#101725] p-6 transition-colors hover:border-[#72E4C3]/40">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A0AAB9]">
                    {project.category}
                  </span>
                  <span className="rounded border border-[#C3A5FF]/35 bg-[#C3A5FF]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C3A5FF]">
                    {project.badge}
                  </span>
                </div>

                <div className="mt-4">
                  <ConceptPreview type={project.previewType} />
                </div>

                <h2 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#72E4C3]">
                  {project.tagline}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#A0AAB9]">
                  {project.problem}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/10 bg-[#141E2C] px-2.5 py-1 text-[11px] text-[#A0AAB9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#72E4C3] transition-colors hover:text-[#C3A5FF]"
                >
                  <span>Explore Concept Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
