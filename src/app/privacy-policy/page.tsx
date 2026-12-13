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
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
          Legal
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#A0AAB9]">
          {siteConfig.name} ({siteConfig.ecosystemNote}) respects your privacy.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#A0AAB9]">
          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              1. Information You Provide
            </h2>
            <p className="mt-2">
              When you use our Contact page, the details you enter (name,
              organization, email, phone/WhatsApp, service selection, and project
              description) are formatted locally in your browser so you can send
              them via WhatsApp or your email client. This website does not store
              your enquiry data in browser storage or a hidden backend database.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              2. Use of Enquiry Information
            </h2>
            <p className="mt-2">
              Information you choose to send to SHIVORA Technologies is used
              solely to evaluate your project requirements, prepare proposals,
              and communicate with you regarding your enquiry.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
              3. Third-Party Services
            </h2>
            <p className="mt-2">
              When you click a WhatsApp or email link, your interaction is
              governed by the respective service provider&apos;s privacy policy.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
