import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/config/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, AI & workflow automation, custom software development, business dashboards & analytics, API integration, and technical consulting by SHIVORA Technologies.",
};

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
          Services &amp; Capabilities
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Digital engineering services built for modern businesses.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
          Explore our six core capabilities across web platforms, AI automation,
          custom internal software, dashboards, system integrations, and
          technical consulting.
        </p>

        <div className="mt-14 space-y-8">
          {servicesData.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#130B24] p-6 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] text-[#F472B6]">
                    SERVICE {service.code}
                  </span>
                  <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    {service.summary}
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0716] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">
                      Business Benefits
                    </p>
                    <ul className="mt-3 space-y-2">
                      {service.businessBenefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0716] p-6 lg:col-span-5">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Deliverables &amp; Scope
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[#F8FAFC]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#F472B6]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#1A0F2E]/70 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#A855F7]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/start-your-project?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-4 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <span>Start {service.shortTitle} Project</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
