import type { Metadata } from "next";
import { SolutionsGalleryClient } from "@/components/solutions/SolutionsGalleryClient";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore business solutions engineered by SHIVORA Technologies across AI automation, custom software, business dashboards, and web platforms.",
};

export default function SolutionsPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
          Digital Solutions
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Technology architectures tailored to solve operational bottlenecks.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
          Filter our solution capabilities by domain to see how SHIVORA
          Technologies helps organizations automate workflows, centralize
          records, and modernize customer experiences.
        </p>

        <SolutionsGalleryClient />
      </section>
    </div>
  );
}
