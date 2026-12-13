import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
          Legal
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-slate-400">
          Terms governing the use of the {siteConfig.name} website and inquiry
          process.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              1. Informational Scope &amp; Proposals
            </h2>
            <p className="mt-2">
              Service descriptions, capability blueprints, and process stages on
              this website explain how {siteConfig.name} approaches digital
              projects. Submitting an inquiry initiates discovery and does not
              create a binding service contract until a written project proposal
              and scope are mutually agreed.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              2. Third-Party Services &amp; Infrastructure
            </h2>
            <p className="mt-2">
              Domain registration, cloud hosting, AI API usage fees, payment
              gateway charges, and external SaaS subscriptions are governed by
              their respective providers and billed separately unless explicitly
              specified in an agreed written proposal.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All website content, branding, visual assets, and software
              architecture on this site belong to {siteConfig.name}. Client
              deliverable ownership and licensing terms are defined explicitly
              in each project agreement.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
