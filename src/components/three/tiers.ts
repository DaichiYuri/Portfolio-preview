import type { Quality } from "@/lib/store";

/** What each quality tier renders. "low" renders nothing: the static painted image is shown instead. */
export const TIERS: Record<Exclude<Quality, "low">, { dpr: [number, number]; kuwahara: number; grass: number; clouds: number }> = {
  high: { dpr: [1, 1.5], kuwahara: 3, grass: 5000, clouds: 46 },
  mid: { dpr: [1, 1], kuwahara: 2, grass: 2000, clouds: 30 },
};

/** Starting guess before PerformanceMonitor has measured anything. */
export function initialQuality(): Quality {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return "low";
  if ((nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2) return "low";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return coarse || (nav.hardwareConcurrency ?? 8) < 6 ? "mid" : "high";
}

export function hasWebGL2(): boolean {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}
