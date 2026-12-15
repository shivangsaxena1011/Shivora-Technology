"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { faqItems } from "@/config/site";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  limit?: number;
  showViewAllLink?: boolean;
}

export function FaqSection({
  limit,
  showViewAllLink = false,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = typeof limit === "number" ? faqItems.slice(0, limit) : faqItems;

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-white/10 bg-[#130B24] py-12 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
              Common Questions
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Clear answers before we begin.
            </h2>
          </div>

          {showViewAllLink && (
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A855F7] transition-colors hover:text-[#F472B6]"
            >
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl border border-white/10 bg-[#0B0716] transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#F8FAFC]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#A855F7] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
