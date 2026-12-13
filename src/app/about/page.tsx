import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig, whyShivoraPoints } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SHIVORA Technologies, part of the Youth Forge ecosystem, building websites, custom software, and business systems in Bhopal, Madhya Pradesh, and across India.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
          {siteConfig.parentBadge}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA] sm:text-5xl">
          Transforming Ideas Into Technology.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[#A0AAB9]">
          SHIVORA Technologies is a modern digital solutions and software
          development studio within the{" "}
          <span className="text-[#F4F7FA]">Youth Forge</span> ecosystem. We
          exist to help businesses turn raw ideas and everyday operational
          bottlenecks into clean, reliable digital products.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
              Our Purpose &amp; Regional Focus
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A0AAB9]">
              Many growing institutes, clinics, restaurants, retail shops, and
              service businesses struggle with fragmented tools or outdated
              online presence. Starting from{" "}
              <strong className="text-[#F4F7FA]">
                Bhopal and Madhya Pradesh
              </strong>{" "}
              and serving clients across India, we bridge the gap between
              business practicality and modern software engineering.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#72E4C3]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.location.display}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
              Part of the Youth Forge Ecosystem
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A0AAB9]">
              SHIVORA Technologies operates as part of the Youth Forge
              ecosystem—bringing together disciplined engineering, contemporary
              product design, and a builder-first mindset focused on real-world
              utility rather than agency hype.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F7FA]">
            Principles We Build By
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyShivoraPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-white/10 bg-[#101725] p-5"
              >
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#F4F7FA]">
                  {point.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A0AAB9]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#141E2C] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#F4F7FA]">
              Ready to build something practical?
            </h2>
            <p className="mt-1 text-sm text-[#A0AAB9]">
              Tell us about your business goals and we will map a clear path
              forward.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#72E4C3] px-5 py-3 text-xs font-semibold text-[#080B16]"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
