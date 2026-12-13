import React from "react";
import { cn } from "@/lib/utils";

interface ShivoraLogoProps {
  className?: string;
}

/**
 * Original geometric SHIVORA Technologies emblem and wordmark.
 */
export function ShivoraLogo({ className }: ShivoraLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 2.5L34.5 10.5V29.5L20 37.5L5.5 29.5V10.5L20 2.5Z"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
          fill="#1A0F2E"
        />
        <path
          d="M20 7.5L28.5 20L20 32.5L11.5 20L20 7.5Z"
          stroke="#A855F7"
          strokeWidth="1.5"
          fill="rgba(168, 85, 247, 0.14)"
        />
        <path
          d="M20 12.5L24.5 20L20 27.5L15.5 20L20 12.5Z"
          fill="#F472B6"
          fillOpacity="0.28"
          stroke="#F472B6"
          strokeWidth="1.1"
        />
        <circle cx="20" cy="20" r="2.2" fill="#F8FAFC" />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-[0.12em] text-[#F8FAFC]">
          SHIVORA
        </span>
        <span className="mt-1 font-[family-name:var(--font-space-grotesk)] text-[10px] font-medium tracking-[0.22em] text-[#A855F7]">
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}
