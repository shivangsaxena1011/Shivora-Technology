import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/config/services";
import { formatInr } from "@/lib/utils";
import { PricingAndEstimator } from "@/components/common/PricingAndEstimator";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, business dashboards, custom software, workflow automation, and digital support by SHIVORA Technologies.",
};

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-12">
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
          Services &amp; Capabilities
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F4F7FA] sm:text-5xl">
          Digital systems engineered around how your business operates.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A0AAB9]">
          From high-clarity business websites to custom dashboards and internal
          workflow tools, every engagement is scoped around measurable
          operational outcomes.
        </p>

        <div className="mt-14 space-y-8">
          {servicesData.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] text-[#72E4C3]">
                      SERVICE {service.code}
                    </span>
                    <span className="rounded border border-white/10 bg-[#141E2C] px-2.5 py-0.5 text-[11px] text-[#A0AAB9]">
                      Starting at {formatInr(service.startingPriceInr)}
                    </span>
                  </div>

                  <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F7FA] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#A0AAB9]">
                    {service.summary}
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-[#080B16] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C3A5FF]">
                      Problem Addressed
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F4F7FA]/90">
                      {service.businessProblem}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#080B16] p-6 lg:col-span-5">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A0AAB9]">
                      Typical Deliverables
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[#F4F7FA]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#72E4C3]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="text-xs text-[#A0AAB9]">
                        <strong className="text-[#F4F7FA]">Ideal for: </strong>
                        {service.idealFor.join(" • ")}
                      </p>
                      <p className="mt-1.5 text-xs text-[#A0AAB9]">
                        <strong className="text-[#F4F7FA]">Timeline: </strong>
                        {service.estimatedTimeline}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#72E4C3] px-4 py-3 text-xs font-semibold text-[#080B16] transition-opacity hover:opacity-90"
                  >
                    <span>Start {service.shortTitle} Enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PricingAndEstimator />
    </div>
  );
}
