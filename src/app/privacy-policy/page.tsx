import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
          Legal
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-slate-400">
          How {siteConfig.name} collects, stores, and protects business project
          inquiry data.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry through our website, we collect
              the business contact and project details you explicitly provide:
              full name, business or company name, email address, phone number,
              business type, required service, project description, expected
              timeline, and optional approximate budget or reference website.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              2. How Your Data Is Used &amp; Stored
            </h2>
            <p className="mt-2">
              Submitted inquiries are validated and stored securely in our
              application database solely to evaluate your project requirements,
              prepare technical proposals, and communicate with you. We do not
              sell, rent, or distribute your inquiry details to third-party
              marketers.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F8FAFC]">
              3. Spam Prevention &amp; Security
            </h2>
            <p className="mt-2">
              To prevent automated spam and abuse, our inquiry API applies
              input validation, automated bot checks, and temporary rate
              limiting using one-way cryptographic hashes rather than storing
              unmasked client IP addresses.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
