"use client";
import { useEffect } from "react";
import { useSky } from "./store";

/**
 * The single scroll source of truth for the home page.
 * Lenis smooths the native scroll; GSAP's ticker drives Lenis; ScrollTrigger reads the
 * same scroll for DOM animation; and one `day` value (0 = dawn … 1 = night) goes to
 * the store (for the 3D camera and sky) and to the `--day` CSS variable (for the DOM).
 * Section centres are the keyframes: the middle of section k on screen gives day = k/6.
 */
export function useDayScroll(enabled: boolean, smooth: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"), import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[data-phase]"));
      let centres: number[] = [];
      const measure = () => { centres = sections.map((s) => s.offsetTop + s.offsetHeight / 2); };
      const dayAt = (y: number) => {
        const mid = y + window.innerHeight / 2;
        const n = centres.length - 1;
        if (n < 1 || mid <= centres[0]!) return 0;
        for (let k = 0; k < n; k++) {
          if (mid < centres[k + 1]!) return (k + (mid - centres[k]!) / (centres[k + 1]! - centres[k]!)) / n;
        }
        return 1;
      };
      const root = document.documentElement;
      const update = () => {
        const day = dayAt(window.scrollY);
        useSky.setState({ day });
        root.style.setProperty("--day", day.toFixed(4));
      };

      const lenis = smooth ? new Lenis({ autoRaf: false, lerp: 0.11, anchors: true }) : null;
      const tick = (t: number) => lenis?.raf(t * 1000);
      if (lenis) {
        lenis.on("scroll", () => { ScrollTrigger.update(); update(); });
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }
      const onScroll = () => update();
      if (!lenis) window.addEventListener("scroll", onScroll, { passive: true });
      ScrollTrigger.addEventListener("refresh", () => { measure(); update(); });

      // DOM motion driven by the same scroll: the hero name drifts up and fades like morning mist.
      const heroTween = smooth
        ? gsap.to("#hero-title", { yPercent: -25, opacity: 0.25, ease: "none", scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } })
        : null;

      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(document.body);
      measure();
      update();

      cleanup = () => {
        ro.disconnect();
        heroTween?.scrollTrigger?.kill();
        heroTween?.kill();
        window.removeEventListener("scroll", onScroll);
        gsap.ticker.remove(tick);
        lenis?.destroy();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [enabled, smooth]);
}
