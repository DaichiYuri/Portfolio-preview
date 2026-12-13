"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Quality = "high" | "mid" | "low";

type SkyState = {
  /** 0 = dawn … 1 = night. Written every frame by the scroll driver: read it with useSky.getState() inside useFrame, not as React state. */
  day: number;
  /** Pointer in normalised device coordinates (-1..1), for wind and clouds. */
  pointer: { x: number; y: number };
  /** Résumé mode: no WebGL, no motion, plain reading. Persisted. */
  resumeMode: boolean;
  quality: Quality;
  /** DOM → 3D links: how many lanterns have been reached, which one is open, which islet or painting is in focus. */
  lanternsLit: number;
  lanternActive: number | null;
  isletActive: number | null;
  artActive: number | null;
  setResumeMode: (on: boolean) => void;
  setQuality: (q: Quality) => void;
};

export const useSky = create<SkyState>()(
  persist(
    (set) => ({
      day: 0,
      pointer: { x: 0, y: 0 },
      resumeMode: false,
      quality: "high",
      lanternsLit: 0,
      lanternActive: null,
      isletActive: null,
      artActive: null,
      setResumeMode: (resumeMode) => set({ resumeMode }),
      setQuality: (quality) => set({ quality }),
    }),
    { name: "sky-atlas", partialize: (s) => ({ resumeMode: s.resumeMode }) },
  ),
);
