import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, projectsData } from "@/config/projects";
import { ConceptPreview } from "@/components/portfolio/ConceptPreview";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Concept Not Found" };
  }
  return {
    title: `${project.title} — Concept Demonstration`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#A0AAB9] transition-colors hover:text-[#72E4C3]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Our Work</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded border border-[#C3A5FF]/35 bg-[#C3A5FF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C3A5FF]">
            {project.badge}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A0AAB9]">
            {project.category}
          </span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-[#72E4C3]">{project.tagline}</p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8">
          <ConceptPreview type={project.previewType} />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101725] p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              Problem Being Addressed
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A0AAB9]">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101725] p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              Solution Concept
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A0AAB9]">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101725] p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              Key Functional Modules
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 text-sm text-[#A0AAB9]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#72E4C3]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101725] p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              Target Operational Outcomes
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-center gap-2.5 text-sm text-[#A0AAB9]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#C3A5FF]"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#141E2C] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
              Need a tailored system like {project.title}?
            </h2>
            <p className="mt-1 text-sm text-[#A0AAB9]">
              We customize every build around your exact workflow and branding.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#72E4C3] px-5 py-3 text-xs font-semibold text-[#080B16] transition-opacity hover:opacity-90"
          >
            <span>Discuss Similar Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
