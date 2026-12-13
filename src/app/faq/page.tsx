import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqItems } from "@/config/site";
import { FaqSection } from "@/components/common/FaqSection";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about working with SHIVORA Technologies for website development, AI automation, custom software, and support.",
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
          Everything you need to know about our services, inquiry workflow,
          custom software engineering, and ongoing support.
        </p>
      </div>

      <FaqSection />

      <div className="bg-[#0B0716] py-16 text-center">
        <p className="text-sm text-slate-300">
          Have a specific technical question for your business?
        </p>
        <Link
          href="/start-your-project"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-6 py-3 text-xs font-semibold text-white"
        >
          <span>Start Your Project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
