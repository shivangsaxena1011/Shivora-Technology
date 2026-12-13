import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C3A5FF]">
          Legal
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA]">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-[#A0AAB9]">
          General terms governing the use of the {siteConfig.name} website.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#A0AAB9]">
          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              1. Indicative Information &amp; Concept Demonstrations
            </h2>
            <p className="mt-2">
              Packages, timelines, and budget estimates displayed on this website
              are indicative starting points and do not constitute a binding
              quotation. Portfolio items marked as Concept Demonstrations
              showcase studio capabilities and are not represented as past
              client engagements.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              2. Project Proposals &amp; Third-Party Costs
            </h2>
            <p className="mt-2">
              All client engagements are governed by a mutually agreed written
              proposal. Domain registration, paid hosting, premium APIs, and
              third-party integrations are billed separately unless explicitly
              included in the written proposal.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All original branding, geometric symbols, copy, and concept
              demonstrations on this website belong to {siteConfig.name} within
              the {siteConfig.parentOrg} ecosystem.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
