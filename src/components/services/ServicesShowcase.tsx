"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/config/services";
import { cn, formatInr } from "@/lib/utils";

function ServiceGeometricIllustration({ serviceId }: { serviceId: string }) {
  switch (serviceId) {
    case "website-development":
      return (
        <svg viewBox="0 0 180 120" className="h-28 w-full" aria-hidden="true">
          <rect
            x="16"
            y="14"
            width="148"
            height="92"
            rx="6"
            fill="#101725"
            stroke="rgba(255,255,255,0.16)"
          />
          <line
            x1="16"
            y1="32"
            x2="164"
            y2="32"
            stroke="rgba(255,255,255,0.1)"
          />
          <circle cx="28" cy="23" r="2.5" fill="#72E4C3" />
          <circle cx="38" cy="23" r="2.5" fill="#C3A5FF" />
          <rect
            x="28"
            y="44"
            width="64"
            height="10"
            rx="2"
            fill="#72E4C3"
            fillOpacity="0.35"
          />
          <rect
            x="28"
            y="62"
            width="50"
            height="6"
            rx="2"
            fill="rgba(244,247,250,0.22)"
          />
          <rect
            x="28"
            y="74"
            width="42"
            height="6"
            rx="2"
            fill="rgba(244,247,250,0.14)"
          />
          <polygon
            points="126,44 148,68 126,92 104,68"
            fill="rgba(195,165,255,0.16)"
            stroke="#C3A5FF"
            strokeWidth="1.2"
          />
          <circle cx="126" cy="68" r="4" fill="#72E4C3" />
        </svg>
      );
    case "business-dashboards":
      return (
        <svg viewBox="0 0 180 120" className="h-28 w-full" aria-hidden="true">
          <rect
            x="16"
            y="14"
            width="148"
            height="92"
            rx="6"
            fill="#101725"
            stroke="rgba(255,255,255,0.16)"
          />
          <rect
            x="28"
            y="64"
            width="14"
            height="28"
            rx="2"
            fill="#72E4C3"
            fillOpacity="0.45"
          />
          <rect
            x="50"
            y="48"
            width="14"
            height="44"
            rx="2"
            fill="#72E4C3"
            fillOpacity="0.7"
          />
          <rect
            x="72"
            y="56"
            width="14"
            height="36"
            rx="2"
            fill="#C3A5FF"
            fillOpacity="0.55"
          />
          <rect x="94" y="34" width="14" height="58" rx="2" fill="#72E4C3" />
          <path
            d="M118 76 L132 54 L144 62 L156 36"
            fill="none"
            stroke="#C3A5FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="156" cy="36" r="3" fill="#72E4C3" />
        </svg>
      );
    case "custom-software":
      return (
        <svg viewBox="0 0 180 120" className="h-28 w-full" aria-hidden="true">
          <rect
            x="24"
            y="22"
            width="54"
            height="34"
            rx="4"
            fill="#101725"
            stroke="#72E4C3"
            strokeWidth="1.2"
          />
          <rect
            x="102"
            y="22"
            width="54"
            height="34"
            rx="4"
            fill="#101725"
            stroke="rgba(255,255,255,0.22)"
          />
          <rect
            x="63"
            y="72"
            width="54"
            height="30"
            rx="4"
            fill="#101725"
            stroke="#C3A5FF"
            strokeWidth="1.2"
          />
          <path
            d="M78 39 H102 M51 56 V66 H90 V72 M129 56 V66 H90"
            stroke="rgba(244,247,250,0.35)"
            strokeWidth="1.2"
            fill="none"
          />
          <circle cx="90" cy="66" r="3" fill="#72E4C3" />
        </svg>
      );
    case "workflow-automation":
      return (
        <svg viewBox="0 0 180 120" className="h-28 w-full" aria-hidden="true">
          <circle
            cx="40"
            cy="60"
            r="14"
            fill="#101725"
            stroke="#72E4C3"
            strokeWidth="1.4"
          />
          <circle
            cx="90"
            cy="60"
            r="18"
            fill="#141E2C"
            stroke="#C3A5FF"
            strokeWidth="1.4"
          />
          <circle
            cx="140"
            cy="60"
            r="14"
            fill="#101725"
            stroke="#72E4C3"
            strokeWidth="1.4"
          />
          <path
            d="M54 60 H72 M108 60 H126"
            stroke="#72E4C3"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <polygon points="90,51 97,60 90,69 83,60" fill="#72E4C3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 120" className="h-28 w-full" aria-hidden="true">
          <path
            d="M90 18 L138 36 V64 C138 86 116 99 90 106 C64 99 42 86 42 64 V36 L90 18 Z"
            fill="#101725"
            stroke="#72E4C3"
            strokeWidth="1.3"
          />
          <path
            d="M74 62 L85 73 L108 49"
            fill="none"
            stroke="#C3A5FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ServicesShowcase() {
  const [selectedId, setSelectedId] = useState(servicesData[0].id);
  const activeService =
    servicesData.find((s) => s.id === selectedId) ?? servicesData[0];

  return (
    <section
      id="services"
      className="border-t border-white/10 bg-[#080B16] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#72E4C3]">
              What We Build
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F4F7FA] sm:text-4xl">
              Practical digital capabilities, engineered to fit.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C3A5FF] transition-colors hover:text-[#72E4C3]"
          >
            <span>Explore full service specifications</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Selector + Detail Panel */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Service Tabs */}
          <div
            role="tablist"
            aria-label="SHIVORA Technologies Services"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {servicesData.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(service.id)}
                  className={cn(
                    "group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-[#72E4C3]/60 bg-[#141E2C]"
                      : "border-white/10 bg-[#101725]/60 hover:border-white/25 hover:bg-[#101725]"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-widest",
                        isSelected ? "text-[#72E4C3]" : "text-[#A0AAB9]"
                      )}
                    >
                      {service.code}
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-wide text-[#F4F7FA]">
                        {service.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A0AAB9]">
                        From {formatInr(service.startingPriceInr)}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 transition-transform",
                      isSelected
                        ? "translate-x-0.5 -translate-y-0.5 text-[#72E4C3]"
                        : "text-[#A0AAB9] group-hover:text-[#F4F7FA]"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div
            role="tabpanel"
            aria-label={activeService.title}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101725] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="grid items-center gap-6 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72E4C3]">
                    Service {activeService.code}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F4F7FA]">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A0AAB9]">
                    {activeService.summary}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080B16] p-3 sm:col-span-5">
                  <ServiceGeometricIllustration serviceId={activeService.id} />
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#141E2C]/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C3A5FF]">
                  Operational Problem Solved
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F4F7FA]/90">
                  {activeService.businessProblem}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A0AAB9]">
                  Key Deliverables
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeService.deliverables.map((item) => (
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
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="text-xs text-[#A0AAB9]">
                Typical timeline:{" "}
                <span className="font-medium text-[#F4F7FA]">
                  {activeService.estimatedTimeline}
                </span>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#72E4C3] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#080B16] transition-opacity hover:opacity-90"
              >
                <span>Enquire About {activeService.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
