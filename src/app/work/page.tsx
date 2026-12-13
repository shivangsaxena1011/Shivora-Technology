import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/portfolio/WorkGalleryClient";

export const metadata: Metadata = {
  title: "Our Work — Concept Demonstrations",
  description:
    "Explore SHIVORA Technologies concept demonstrations across education websites, inventory dashboards, and hospitality experiences.",
};

export default function WorkPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
          Selected Work &bull; Concept Demonstrations
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA] sm:text-5xl">
          Interactive concept demonstrations built for real-world industries.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A0AAB9]">
          Each showcase below is an original SHIVORA Technologies concept
          demonstration—explicitly labeled as a demo—to illustrate how we
          structure user journeys, dashboards, and enquiry experiences.
        </p>

        <WorkGalleryClient />
      </section>
    </div>
  );
}
