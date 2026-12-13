"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useSky, type Quality } from "@/lib/store";
import { useDayScroll } from "@/lib/scroll";
import { hasWebGL2, initialQuality } from "./tiers";
import { DevTuning } from "./dev-tuning";

// three.js and the scene are a separate chunk, fetched only when we decide to render.
const Scene = dynamic(() => import("./scene"), { ssr: false });
type SceneContent = import("./scene").SceneContent;

/** `?sky=high|mid|low` pins the tier (for testing, e.g. headless screenshots on software GL). */
function forcedQuality(): Quality | null {
  const q = new URLSearchParams(window.location.search).get("sky");
  return q === "high" || q === "mid" || q === "low" ? q : null;
}

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(reducedQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * Decides whether the 3D sky runs at all, and loads it late:
 * only after load, on the first interaction (or 5 s later), so the hero HTML is the LCP;
 * never with reduced motion, résumé mode, the low tier or no WebGL2. In those cases
 * the painted CSS sky (and static hero image) remain, which is the designed fallback.
 */
export function SkyStage({ content }: { content: SceneContent }) {
  const resumeMode = useSky((s) => s.resumeMode);
  const quality = useSky((s) => s.quality);
  const setQuality = useSky((s) => s.setQuality);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => true);
  const [idle, setIdle] = useState(false);

  // The scroll driver (Lenis + GSAP) is only needed once the sky is live, so it loads with it.
  useDayScroll(idle, !reduced && !resumeMode);

  useEffect(() => {
    let cancelled = false;
    const go = () => {
      if (cancelled) return;
      if (!hasWebGL2()) return setQuality("low");
      setQuality(forcedQuality() ?? initialQuality());
      setIdle(true);
    };
    // Start on the first interaction (or 5 s after load). Until then the painted still,
    // a frame of this same scene, is on screen, so the hand-off is seamless and three.js
    // never competes with first paint or hydration.
    const events = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
    let timer = 0;
    const start = () => {
      events.forEach((e) => window.removeEventListener(e, start));
      clearTimeout(timer);
      ("requestIdleCallback" in window ? requestIdleCallback : setTimeout)(go);
    };
    const arm = () => {
      events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
      timer = window.setTimeout(start, 5000);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => { cancelled = true; events.forEach((e) => window.removeEventListener(e, start)); clearTimeout(timer); };
  }, [setQuality]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => useSky.setState({ pointer: { x: (e.clientX / window.innerWidth) * 2 - 1, y: -((e.clientY / window.innerHeight) * 2 - 1) } });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const on = idle && !reduced && !resumeMode && quality !== "low";
  useEffect(() => { if (!on) document.documentElement.classList.remove("webgl"); }, [on]);

  return (
    <>
      {on && (
        <Scene
          quality={quality as Exclude<Quality, "low">}
          onQuality={(q) => { if (!forcedQuality()) setQuality(q); }}
          onReady={() => document.documentElement.classList.add("webgl")}
          content={content}
        />
      )}
      <DevTuning />
    </>
  );
}
