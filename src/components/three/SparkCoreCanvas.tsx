"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ModuleKey } from "@/components/three/SparkCoreScene";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { cn } from "@/lib/utils";

const SparkCoreScene = dynamic(
  () => import("@/components/three/SparkCoreScene"),
  {
    ssr: false,
    loading: () => <SparkCoreFallback />,
  }
);

const MODULE_OPTIONS: Array<{
  key: ModuleKey;
  mobileLabel: string;
  label: string;
  dot: string;
  summary: string;
  mobileSummary: string;
  href: string;
}> = [
  {
    key: "WEB",
    mobileLabel: "WEB",
    label: "WEB PLATFORMS",
    dot: "bg-[#A855F7]",
    summary: "Websites, portals & live analytics dashboards",
    mobileSummary: "Websites, portals & dashboards",
    href: "/services/website-development",
  },
  {
    key: "AI",
    mobileLabel: "AI & AUTO",
    label: "AI AUTOMATION",
    dot: "bg-[#F472B6]",
    summary: "Automated lead routing, support triage & AI workflows",
    mobileSummary: "AI workflows & lead automation",
    href: "/services/ai-workflow-automation",
  },
  {
    key: "SYSTEMS",
    mobileLabel: "SYSTEMS",
    label: "CUSTOM SYSTEMS",
    dot: "bg-[#38BDF8]",
    summary: "Custom CRMs, booking tools & API integrations",
    mobileSummary: "Custom CRMs, booking & APIs",
    href: "/services/custom-software-development",
  },
];

function SparkCoreFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="bg-violet-aura absolute inset-0 rounded-full" />
      <div className="relative flex w-56 scale-90 flex-col items-center gap-2 sm:w-72 sm:scale-100 sm:gap-3">
        {/* Layer 1: Web & Analytics */}
        <div className="w-full rounded-xl border border-[#A855F7]/40 bg-[#130B24]/90 p-3 shadow-[0_0_24px_rgba(168,85,247,0.18)]">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-16 rounded-full bg-[#A855F7]/60" />
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F472B6]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            </div>
          </div>
          <div className="mt-2.5 flex items-end gap-1.5">
            <span className="h-3 w-4 rounded-sm bg-[#A855F7]/70" />
            <span className="h-6 w-4 rounded-sm bg-[#C084FC]/80" />
            <span className="h-4 w-4 rounded-sm bg-[#F472B6]/80" />
            <span className="h-8 w-4 rounded-sm bg-[#38BDF8]/80" />
          </div>
        </div>

        {/* Layer 2: AI Workflow Core */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F472B6]/50 bg-[#1A0F2E] shadow-[0_0_28px_rgba(244,114,182,0.28)]">
          <div className="h-4 w-4 rotate-45 rounded-sm bg-gradient-to-br from-[#A855F7] to-[#F472B6]" />
        </div>

        {/* Layer 3: Custom Systems & APIs */}
        <div className="grid w-full grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0F091D] p-2.5">
          <div className="h-6 rounded border border-[#38BDF8]/40 bg-[#150D2A]" />
          <div className="h-6 rounded border border-[#A855F7]/40 bg-[#150D2A]" />
          <div className="h-6 rounded border border-[#38BDF8]/40 bg-[#150D2A]" />
        </div>
      </div>
    </div>
  );
}

export function SparkCoreCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mounted, isMobile, prefersReducedMotion, hasWebGL } =
    useDeviceCapabilities();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [activeModule, setActiveModule] = useState<ModuleKey>("AI");

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onScroll = () => {
      const progress = Math.min(window.scrollY / 700, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted, hasWebGL, prefersReducedMotion]);

  const activeMeta =
    MODULE_OPTIONS.find((opt) => opt.key === activeModule) ?? MODULE_OPTIONS[1];

  const interactiveControls = (
    <div className="mt-1 flex shrink-0 flex-col items-center gap-1.5">
      <div
        role="group"
        aria-label="Select 3D architecture layer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B0716]/90 p-1 backdrop-blur-md"
      >
        {MODULE_OPTIONS.map((opt) => {
          const active = activeModule === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setActiveModule(opt.key)}
              aria-pressed={active}
              className={cn(
                "inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap transition-colors sm:min-h-0 sm:py-1 sm:tracking-[0.14em]",
                active
                  ? "bg-[#1A0F2E] text-[#F8FAFC] ring-1 ring-[#A855F7]/60"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              <span
                className={cn("h-1.5 w-1.5 shrink-0 rounded-full", opt.dot)}
                aria-hidden="true"
              />
              <span className="sm:hidden">{opt.mobileLabel}</span>
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex max-w-full items-center gap-2.5 rounded-lg border border-white/10 bg-[#130B24]/85 px-3 py-1.5 text-xs backdrop-blur-sm">
        <span className="truncate text-slate-300 sm:hidden">
          {activeMeta.mobileSummary}
        </span>
        <span className="hidden text-slate-300 sm:inline">
          {activeMeta.summary}
        </span>
        <Link
          href={activeMeta.href}
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#F472B6] transition-colors hover:text-[#A855F7]"
        >
          <span>Explore</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );

  if (!mounted || !hasWebGL || prefersReducedMotion) {
    return (
      <div className="flex h-full w-full flex-col">
        <div className="relative min-h-0 flex-1">
          <SparkCoreFallback />
        </div>
        {interactiveControls}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full flex-col"
      aria-label="Interactive 3D Business Systems and AI Workflow Engine representing Web Platforms, AI Automation, and Custom Systems"
    >
      <div className="relative min-h-0 flex-1">
        <SparkCoreScene
          isMobile={isMobile}
          isInView={isInView}
          scrollProgress={scrollProgress}
          activeModule={activeModule}
          onSelectModule={setActiveModule}
        />
      </div>

      {interactiveControls}
    </div>
  );
}
