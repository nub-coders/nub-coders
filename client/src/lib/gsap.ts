import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
} else {
  gsap.registerPlugin(useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

let refreshRafId: number | null = null;

export function scheduleScrollTriggerRefresh(): void {
  if (
    typeof window === "undefined" ||
    typeof requestAnimationFrame !== "function" ||
    prefersReducedMotion()
  ) {
    return;
  }
  if (refreshRafId !== null && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(refreshRafId);
  }
  refreshRafId = requestAnimationFrame(() => {
    refreshRafId = null;
    if (prefersReducedMotion()) return;
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });
}

export const MOTION_EASE = "expo.out";
export const MOTION_EASE_SOFT = "power3.out";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function prepStrokeDraw(paths: SVGPathElement[]): SVGPathElement[] {
  const prepared: SVGPathElement[] = [];
  for (const path of paths) {
    if (typeof path.getTotalLength !== "function") continue;
    const len = path.getTotalLength();
    if (!Number.isFinite(len) || len <= 0) continue;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    prepared.push(path);
  }
  return prepared;
}
