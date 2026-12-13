"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Check, Info } from "lucide-react";
import { pricingTiers } from "@/config/site";
import { servicesData } from "@/config/services";
import { cn, formatInr } from "@/lib/utils";

const complexityMultipliers = [
  { id: "essential", label: "Essential", factor: 1 },
  { id: "standard", label: "Standard", factor: 1.5 },
  { id: "advanced", label: "Advanced / Custom", factor: 2.2 },
] as const;

export function PricingAndEstimator() {
  const [selectedServiceId, setSelectedServiceId] = useState(
    servicesData[0].id
  );
  const [complexity, setComplexity] =
    useState<(typeof complexityMultipliers)[number]["id"]>("standard");
  const [needsAutomation, setNeedsAutomation] = useState(false);
  const [needsSupport, setNeedsSupport] = useState(false);

  const estimate = useMemo(() => {
    const service =
      servicesData.find((s) => s.id === selectedServiceId) ?? servicesData[0];
    const mult =
      complexityMultipliers.find((c) => c.id === complexity)?.factor ?? 1;
    let base = Math.round((service.startingPriceInr * mult) / 500) * 500;
    if (needsAutomation && service.id !== "workflow-automation") {
      base += 4000;
    }
    if (needsSupport && service.id !== "digital-support") {
      base += 2000;
    }
    const upper = Math.round((base * 1.35) / 500) * 500;
    return { low: base, high: upper, service };
  }, [selectedServiceId, complexity, needsAutomation, needsSupport]);

  return (
    <section
      id="pricing"
      className="border-t border-white/10 bg-[#080B16] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
            Indicative Starting Packages
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
            Transparent starting points. Scoped around your needs.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A0AAB9]">
            Every business requirement is different. The figures below are
            indicative starting points—not rigid subscriptions. Final pricing
            depends on agreed project scope.
          </p>
        </div>

        {/* 4 Indicative Packages */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricingTiers.map((tier, index) => (
            <div
              key={tier.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-6",
                index === 1
                  ? "border-[#72E4C3]/45 bg-[#141E2C]"
                  : "border-white/10 bg-[#101725]"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] text-[#72E4C3]">
                    {tier.name}
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-xs text-[#A0AAB9]">Starting at</span>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA]">
                    {tier.startingPrice}
                  </div>
                </div>
                <p className="mt-2 text-sm font-medium text-[#F4F7FA]">
                  {tier.summary}
                </p>
                <p className="mt-1 text-xs text-[#A0AAB9]">{tier.idealFor}</p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {tier.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#A0AAB9]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#72E4C3]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/contact?budget=${encodeURIComponent(tier.name)}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#080B16] px-4 py-2.5 text-xs font-semibold text-[#F4F7FA] transition-colors hover:border-[#72E4C3] hover:text-[#72E4C3]"
              >
                <span>Discuss {tier.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        {/* Scope & Third-Party Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-[#101725]/80 p-4 text-xs leading-relaxed text-[#A0AAB9]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C3A5FF]"
            aria-hidden="true"
          />
          <p>
            <strong className="text-[#F4F7FA]">Scope Note: </strong>
            Final pricing depends on project scope, pages, workflows, and custom
            integrations. Domain registration, paid hosting, premium
            integrations, and third-party services are separate unless
            explicitly included in the written proposal.
          </p>
        </div>

        {/* Interactive Project Budget Estimator */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#72E4C3]/30 bg-[#72E4C3]/10 text-[#72E4C3]">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F4F7FA]">
                  Indicative Project Budget Estimator
                </h3>
                <p className="text-xs text-[#A0AAB9]">
                  Explore a rough range before we prepare a formal proposal.
                </p>
              </div>
            </div>
            <span className="rounded border border-white/10 bg-[#080B16] px-3 py-1 text-[11px] text-[#A0AAB9]">
              Not a final quotation
            </span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div>
                <label
                  htmlFor="estimator-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]"
                >
                  1. Primary Service
                </label>
                <select
                  id="estimator-service"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm text-[#F4F7FA]"
                >
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#A0AAB9]">
                  2. Scope &amp; Complexity
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {complexityMultipliers.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setComplexity(item.id)}
                      className={cn(
                        "rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors",
                        complexity === item.id
                          ? "border-[#72E4C3] bg-[#72E4C3]/12 text-[#72E4C3]"
                          : "border-white/10 bg-[#080B16] text-[#A0AAB9] hover:text-[#F4F7FA]"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#F4F7FA]">
                  <input
                    type="checkbox"
                    checked={needsAutomation}
                    onChange={(e) => setNeedsAutomation(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-[#080B16] accent-[#72E4C3]"
                  />
                  <span>Add Workflow / Form Automation</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#F4F7FA]">
                  <input
                    type="checkbox"
                    checked={needsSupport}
                    onChange={(e) => setNeedsSupport(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-[#080B16] accent-[#72E4C3]"
                  />
                  <span>Include Initial Maintenance Setup</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#080B16] p-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C3A5FF]">
                  Indicative Range
                </p>
                <div className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F7FA] sm:text-3xl">
                  {formatInr(estimate.low)} &ndash; {formatInr(estimate.high)}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A0AAB9]">
                  This is an indicative planning range for{" "}
                  <strong className="text-[#F4F7FA]">
                    {estimate.service.title}
                  </strong>
                  , not a final quotation. We provide an exact breakdown after
                  understanding your requirements.
                </p>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(estimate.service.title)}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#72E4C3] px-4 py-3 text-xs font-semibold text-[#080B16] transition-opacity hover:opacity-90"
              >
                <span>Request Exact Proposal</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
