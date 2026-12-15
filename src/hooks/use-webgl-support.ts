"use client";

import { useEffect, useState } from "react";

export interface WebGLCapability {
  checked: boolean;
  supported: boolean;
  reducedMotion: boolean;
}

export function useWebGLSupport(): WebGLCapability {
  const [capability, setCapability] = useState<WebGLCapability>({
    checked: false,
    supported: false,
    reducedMotion: false,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const checkWebGL = (): boolean => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
          canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
          canvas.getContext("experimental-webgl");

        if (!gl) return false;
        const lowCoreDevice =
          typeof navigator.hardwareConcurrency === "number" &&
          navigator.hardwareConcurrency <= 2;
        return !lowCoreDevice;
      } catch {
        return false;
      }
    };

    const update = () => {
      setCapability({
        checked: true,
        supported: checkWebGL(),
        reducedMotion: mediaQuery.matches,
      });
    };

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return capability;
}