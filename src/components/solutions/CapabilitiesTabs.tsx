"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Cpu, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

type CapabilityTabKey = "ai" | "software" | "web";

const CAPABILITY_TABS: Array<{
  key: CapabilityTabKey;
  label: string;
  icon: typeof Bot;
  intro: string;
  ctaHref: string;
  ctaLabel: string;
  cards: Array<{ title: string; summary: string }>;
}> = [
  {
    key: "ai",
    label: "AI & Automation",
    icon: Bot,
    intro:
      "Save hours every week by automating lead capture, customer support triage, and repetitive spreadsheet work.",
    ctaHref: "/services/ai-workflow-automation",
    ctaLabel: "Explore AI & Workflow Automation",
    cards: [
      {
        title: "Customer Support Automation",
        summary:
          "Guided AI assistants grounded in your business knowledge to answer routine enquiries around the clock.",
      },
      {
        title: "Lead Capture & Routing",
        summary:
          "Automatically qualify incoming website enquiries, log them cleanly, and notify your team instantly.",
      },
      {
        title: "Document & Data Workflows",
        summary:
          "Turn PDFs, forms, and spreadsheet exports into structured, ready-to-use records without manual copy-paste.",
      },
    ],
  },
  {
    key: "software",
    label: "Custom Software",
    icon: Cpu,
    intro:
      "Replace scattered spreadsheets with internal applications built around how your business actually operates.",
    ctaHref: "/services/custom-software-development",
    ctaLabel: "Explore Custom Software",
    cards: [
      {
        title: "CRM & Enquiry Portals",
        summary:
          "Track leads, follow-ups, client notes, and status pipelines in one clean dashboard built for your team.",
      },
      {
        title: "Booking & Appointment Systems",
        summary:
          "Let clients request or schedule slots online with structured intake details and automated reminders.",
      },
      {
        title: "Inventory & Operations Tools",
        summary:
          "Manage stock, staff workflows, and ERP-style internal approvals without paying for bloated SaaS.",
      },
    ],
  },
  {
    key: "web",
    label: "Web & Dashboards",
    icon: Globe,
    intro:
      "Launch fast, credible websites and turn raw Excel/CSV files into clear business performance dashboards.",
    ctaHref: "/services/website-development",
    ctaLabel: "Explore Web & Dashboards",
    cards: [
      {
        title: "Business & Institute Websites",
        summary:
          "Mobile-first websites for companies, startups, clinics, and coaching institutes designed to win trust and enquiries.",
      },
      {
        title: "Sales & Excel/CSV Dashboards",
        summary:
          "Upload spreadsheets or connect databases to visualize revenue, stock health, and team metrics at a glance.",
      },
      {
        title: "Payment & API Integrations",
        summary:
          "Connect payment gateways, messaging tools, and existing databases so your systems stay synchronized.",
      },
    ],
  },
];

export function CapabilitiesTabs() {
  const [activeKey, setActiveKey] = useState<CapabilityTabKey>("ai");
  const active =
    CAPABILITY_TABS.find((t) => t.key === activeKey) ?? CAPABILITY_TABS[0];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % CAPABILITY_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + CAPABILITY_TABS.length) % CAPABILITY_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = CAPABILITY_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const targetTab = CAPABILITY_TABS[nextIndex];
      setActiveKey(targetTab.key);
      const targetEl = document.getElementById(`capability-tab-${targetTab.key}`);
      targetEl?.focus();
    }
  };

  return (
    <section className="border-t border-white/10 bg-[#130B24] py-12 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
              What We Can Build
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Practical solutions, grouped by what you need.
            </h2>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A855F7] transition-colors hover:text-[#F472B6]"
          >
            <span>Browse all solutions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Calm 3-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Solution categories"
          className="mt-8 inline-flex flex-wrap gap-2 rounded-xl border border-white/10 bg-[#0B0716] p-1.5"
        >
          {CAPABILITY_TABS.map((tab, index) => {
            const Icon = tab.icon;
            const isSelected = tab.key === active.key;
            return (
              <button
                key={tab.key}
                id={`capability-tab-${tab.key}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`capability-panel-${tab.key}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveKey(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
                  isSelected
                    ? "bg-[#1A0F2E] text-[#F8FAFC] ring-1 ring-[#A855F7]/60"
                    : "text-slate-400 hover:text-[#F8FAFC]"
                )}
              >
                <Icon
                  className={cn(
                    "h-3.5 w-3.5",
                    isSelected ? "text-[#A855F7]" : "text-slate-400"
                  )}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div
          id={`capability-panel-${active.key}`}
          role="tabpanel"
          aria-labelledby={`capability-tab-${active.key}`}
          className="mt-6 rounded-2xl border border-white/10 bg-[#0B0716] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {active.intro}
            </p>
            <Link
              href={active.ctaHref}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#F472B6] transition-colors hover:text-[#A855F7]"
            >
              <span>{active.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {active.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-white/10 bg-[#130B24]/70 p-5"
              >
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#F8FAFC]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {card.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
