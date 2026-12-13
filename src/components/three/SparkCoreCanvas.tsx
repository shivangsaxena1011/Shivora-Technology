"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const SparkCoreScene = dynamic(
  () => import("@/components/three/SparkCoreScene"),
  {
    ssr: false,
    loading: () => <SparkCoreFallback />,
  }
);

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
        <span className="absolute -top-2 rounded border border-white/15 bg-[#0B0716]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#A855F7]">
          WEB
        </span>
        <span className="absolute -bottom-2 left-2 rounded border border-white/15 bg-[#0B0716]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#F472B6]">
          AI &amp; AUTO
        </span>
        <span className="absolute -bottom-2 right-2 rounded border border-white/15 bg-[#0B0716]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#A855F7]">
          SYSTEMS
        </span>
      </div>
    </div>
  );
}

export function SparkCoreCanvas() {
  const { mounted, isMobile, prefersReducedMotion, hasWebGL } =
    useDeviceCapabilities();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onScroll = () => {
      const progress = Math.min(window.scrollY / 700, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReducedMotion]);

  if (!mounted || !hasWebGL || prefersReducedMotion) {
    return <SparkCoreFallback />;
  }

  return (
    <div
      className="h-full w-full"
      aria-label="Interactive 3D Digital Core visualization representing Web, AI Automation, and Systems"
    >
      <SparkCoreScene isMobile={isMobile} scrollProgress={scrollProgress} />
    </div>
  );
}
