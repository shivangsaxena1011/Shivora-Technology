import React from "react";
import { cn } from "@/lib/utils";

interface ShivoraLogoProps {
  showSubLabel?: boolean;
  className?: string;
}

/**
 * Original geometric SHIVORA Technologies symbol:
 * Stylized digital core & spark facets enclosed in a precision octagonal frame.
 */
export function ShivoraLogo({
  showSubLabel = false,
  className,
}: ShivoraLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        width="38"
        height="38"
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
          fill="#101725"
        />
        <path
          d="M20 7.5L28.5 20L20 32.5L11.5 20L20 7.5Z"
          stroke="#72E4C3"
          strokeWidth="1.5"
          fill="rgba(114, 228, 195, 0.08)"
        />
        <path
          d="M20 12.5L24.5 20L20 27.5L15.5 20L20 12.5Z"
          fill="#C3A5FF"
          fillOpacity="0.28"
          stroke="#C3A5FF"
          strokeWidth="1.1"
        />
        <circle cx="20" cy="20" r="2.2" fill="#72E4C3" />
        <path
          d="M8.5 13L13.5 15.8M31.5 13L26.5 15.8M8.5 27L13.5 24.2M31.5 27L26.5 24.2"
          stroke="rgba(244,247,250,0.35)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span className="font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-[0.12em] text-[#F4F7FA]">
            SHIVORA
          </span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium tracking-[0.18em] text-[#72E4C3]">
            TECHNOLOGIES
          </span>
        </div>
        {showSubLabel && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-[#A0AAB9]">
            A YOUTH FORGE COMPANY
          </span>
        )}
      </div>
    </div>
  );
}
