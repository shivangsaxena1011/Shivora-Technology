"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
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
}> = [
  { key: "WEB", mobileLabel: "WEB", label: "WEB PLATFORMS", dot: "bg-[#A855F7]" },
  { key: "AI", mobileLabel: "AI & AUTO", label: "AI AUTOMATION", dot: "bg-[#F472B6]" },
  {
    key: "SYSTEMS",
    mobileLabel: "SYSTEMS",
    label: "CUSTOM SYSTEMS",
    dot: "bg-[#38BDF8]",
  },
];

function SparkCoreFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="bg-violet-aura absolute inset-0 rounded-full" />
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full border border-[#A855F7]/30" />
        <div className="absolute inset-6 rotate-45 rounded-full border border-[#F472B6]/30" />
        <div className="absolute inset-12 rounded-full border border-white/15 bg-[#1A0F2E]/60" />
        <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-[#A855F7]/50 bg-[#130B24] shadow-[0_0_40px_rgba(168,85,247,0.25)]">
          <div className="h-5 w-5 rotate-45 rounded-sm bg-gradient-to-br from-[#A855F7] to-[#F472B6]" />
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

  if (!mounted || !hasWebGL || prefersReducedMotion) {
    return <SparkCoreFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      aria-label="Interactive 3D Kinetic Monolith representing Web Platforms, AI Automation, and Custom Systems"
    >
      <SparkCoreScene
        isMobile={isMobile}
        isInView={isInView}
        scrollProgress={scrollProgress}
        activeModule={activeModule}
        onSelectModule={setActiveModule}
      />

      {/* Synchronized 3D mode dock */}
      <div
        role="group"
        aria-label="Select 3D Nexus focus module"
        className="absolute inset-x-0 bottom-1 flex justify-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B0716]/85 p-1 backdrop-blur-md">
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
      </div>
    </div>
  );
}
