"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye, X } from "lucide-react";
import { projectsData } from "@/config/projects";
import type { ProjectConcept } from "@/types";
import { TiltCard } from "@/components/common/TiltCard";
import { ConceptPreview } from "@/components/portfolio/ConceptPreview";

export function SelectedWorkSection() {
  const [modalProject, setModalProject] = useState<ProjectConcept | null>(null);

  return (
    <section
      id="work"
      className="border-t border-white/10 bg-[#080B16] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
              Selected Work &bull; Concept Demonstrations
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
              Built to show how real business problems are solved.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#A0AAB9]">
              The showcases below are original SHIVORA Technologies concept
              demonstrations illustrating our design and engineering standards.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C3A5FF] transition-colors hover:text-[#72E4C3]"
          >
            <span>View all concept demos</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {projectsData.map((project) => (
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

                  <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#72E4C3]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#A0AAB9]">
                    <p>
                      <strong className="text-[#F4F7FA]">Problem: </strong>
                      {project.problem}
                    </p>
                    <p>
                      <strong className="text-[#F4F7FA]">Concept: </strong>
                      {project.solution}
                    </p>
                  </div>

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

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setModalProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F7FA] transition-colors hover:text-[#72E4C3]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Quick Preview</span>
                  </button>

                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#72E4C3] transition-colors hover:text-[#C3A5FF]"
                  >
                    <span>Case Concept</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Quick Preview Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setModalProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#101725] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded border border-[#C3A5FF]/35 bg-[#C3A5FF]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C3A5FF]">
                  {modalProject.badge}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F7FA]"
                >
                  {modalProject.title}
                </h3>
                <p className="mt-1 text-sm text-[#72E4C3]">
                  {modalProject.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close concept preview"
                className="rounded-lg border border-white/10 bg-[#141E2C] p-2 text-[#A0AAB9] hover:text-[#F4F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <ConceptPreview type={modalProject.previewType} />
            </div>

            <div className="mt-5 space-y-3 text-sm text-[#A0AAB9]">
              <p>
                <strong className="text-[#F4F7FA]">Problem Addressed: </strong>
                {modalProject.problem}
              </p>
              <p>
                <strong className="text-[#F4F7FA]">Solution Concept: </strong>
                {modalProject.solution}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <Link
                href={`/work/${modalProject.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#72E4C3] px-4 py-2.5 text-xs font-semibold text-[#080B16]"
              >
                <span>Open Full Concept Page</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
