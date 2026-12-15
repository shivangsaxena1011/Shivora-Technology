import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface ShivoraLogoProps {
  className?: string;
}

/**
 * Geometric SHIVORA Technologies emblem & wordmark:
 * Isometric cyan-to-violet hexagonal S-ribbon with orbital node,
 * paired with futuristic SHIVORA wordmark (sparkle A) and cyan TECHNOLOGIES subtitle.
 */
export function ShivoraLogo({ className }: ShivoraLogoProps) {
  const uid = useId().replace(/:/g, "");
  const cyanGradId = `shv-cyan-${uid}`;
  const violetGradId = `shv-violet-${uid}`;
  const bevelGradId = `shv-bevel-${uid}`;
  const orbitGradId = `shv-orbit-${uid}`;
  const orbGradId = `shv-orb-${uid}`;
  const textGradId = `shv-text-${uid}`;

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Isometric Hexagonal S + Orbital Node Emblem */}
      <svg
        width="44"
        height="40"
        viewBox="0 0 120 108"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-10 shrink-0 sm:h-10 sm:w-11"
      >
        <defs>
          <linearGradient id={cyanGradId} x1="24" y1="12" x2="96" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="45%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id={violetGradId} x1="24" y1="54" x2="96" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#C026D3" />
          </linearGradient>
          <linearGradient id={bevelGradId} x1="24" y1="30" x2="96" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0891B2" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id={orbitGradId} x1="10" y1="84" x2="110" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="55%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <radialGradient id={orbGradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="45%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
        </defs>

        {/* Orbit ring back half (passes behind top-right of hexagon) */}
        <path
          d="M 11.4 79.9 A 55 15.5 -28 0 1 108.6 28.1"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Subtle dark core backing inside hexagon cavities */}
        <polygon
          points="60,12 96,32 96,76 60,96 24,76 24,32"
          fill="#0B0716"
          fillOpacity="0.55"
        />

        {/* Upper Ribbon Inner 3D Bevel Edge */}
        <path
          d="M 36 35 L 60 22 L 86 36.5 L 86 41 L 60 27 L 36 40 Z"
          fill={`url(#${bevelGradId})`}
          fillOpacity="0.9"
        />

        {/* Upper Cyan Hexagonal S-Ribbon */}
        <path
          d="M 96 32 L 60 12 L 24 32 L 24 41.5 L 85 59 L 85 48.5 L 36 34.5 L 60 22 L 85 36.5 Z"
          fill={`url(#${cyanGradId})`}
          stroke="#A5F3FC"
          strokeOpacity="0.55"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />

        {/* Lower Ribbon Inner 3D Bevel Edge */}
        <path
          d="M 84 73 L 60 86 L 34 71.5 L 34 67 L 60 81 L 84 68 Z"
          fill={`url(#${bevelGradId})`}
          fillOpacity="0.9"
        />

        {/* Lower Cyan-to-Violet Hexagonal S-Ribbon */}
        <path
          d="M 24 76 L 60 96 L 96 76 L 96 66.5 L 35 49 L 35 59.5 L 84 73.5 L 60 86 L 35 71.5 Z"
          fill={`url(#${violetGradId})`}
          stroke="#E9D5FF"
          strokeOpacity="0.45"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />

        {/* Orbit ring front half (passes across bottom-left face) */}
        <path
          d="M 108.6 28.1 A 55 15.5 -28 0 1 11.4 79.9"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Luminous Orbit Node */}
        <circle cx="101.5" cy="36.5" r="4.5" fill={`url(#${orbGradId})`} />
        <circle cx="100.2" cy="35.1" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />
      </svg>

      {/* Hairline divider matching brand lockup */}
      <span
        aria-hidden="true"
        className="hidden h-7 w-px bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent sm:block"
      />

      {/* Bespoke Metallic Wordmark with Sparkle 'A' + Cyan TECHNOLOGIES */}
      <div className="flex flex-col leading-none">
        <span className="inline-flex items-center font-[family-name:var(--font-space-grotesk)] text-[17px] font-bold tracking-[0.16em] text-[#F8FAFC] sm:text-lg">
          <span className="bg-gradient-to-b from-[#FFFFFF] via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent">
            SHIVOR
          </span>
          {/* Custom delta 'A' housing the cyan 4-point sparkle */}
          <svg
            width="16"
            height="14"
            viewBox="0 0 22 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="A"
            className="-ml-0.5 h-[13px] w-[15px] sm:h-[14px] sm:w-[16px]"
          >
            <defs>
              <linearGradient id={textGradId} x1="0" y1="0" x2="0" y2="19" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
            <path
              d="M11 1.5L1.2 17.5H5.2L11 7.6L16.8 17.5H20.8L11 1.5Z"
              fill={`url(#${textGradId})`}
            />
            <path
              d="M11 10.6L12.1 13.5L15 14.6L12.1 15.7L11 18.6L9.9 15.7L7 14.6L9.9 13.5L11 10.6Z"
              fill="#22D3EE"
            />
          </svg>
        </span>
        <span className="mt-1 font-[family-name:var(--font-space-grotesk)] text-[9.5px] font-semibold tracking-[0.3em] text-[#22D3EE] sm:text-[10px]">
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}
