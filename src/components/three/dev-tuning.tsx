"use client";
import dynamic from "next/dynamic";
import { create } from "zustand";

/** Live overrides for tuning the scene. Empty (no overrides) unless the dev panel sets them. */
type Tuning = { kuwahara?: number; grass?: number };
export const useTuningStore = create<Tuning>(() => ({}));
export const useTuning = () => useTuningStore();

/**
 * Dev-only leva panel (add ?tune to the URL in `npm run dev`). NODE_ENV is inlined at
 * build time, so in production this is `() => null` and leva is never bundled.
 */
export const DevTuning =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./dev-panel"), { ssr: false })
    : () => null;
