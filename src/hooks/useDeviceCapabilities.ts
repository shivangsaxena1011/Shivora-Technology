"use client";

import { useEffect, useState } from "react";

interface DeviceCapabilities {
  mounted: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  hasWebGL: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [state, setState] = useState<DeviceCapabilities>({
    mounted: false,
    isMobile: false,
    prefersReducedMotion: false,
    hasWebGL: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const update = () => {
      setState({
        mounted: true,
        isMobile: mobileQuery.matches,
        prefersReducedMotion: motionQuery.matches,
        hasWebGL: detectWebGL(),
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  return state;
}
