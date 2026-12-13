"use client";
import { useEffect } from "react";
import { IS_CANONICAL_DEPLOY } from "@/lib/paths";

const GA_ID = "G-22Y15GT22M";

/**
 * GA4 only. Loaded after the page is interactive: on the visitor's first interaction, or
 * 8 s after load, whichever comes first, so it never competes with first paint or
 * hydration. Production site only; never on previews.
 */
export function Analytics() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !IS_CANONICAL_DEPLOY) return;
    const load = () => {
      const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() { w.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
      w.gtag("js", new Date());
      w.gtag("config", GA_ID);
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };
    let done = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    let timer = 0;
    const once = () => {
      if (done) return;
      done = true;
      events.forEach((e) => window.removeEventListener(e, once));
      clearTimeout(timer);
      ("requestIdleCallback" in window ? requestIdleCallback : setTimeout)(load);
    };
    events.forEach((e) => window.addEventListener(e, once, { once: true, passive: true }));
    const arm = () => { timer = window.setTimeout(once, 8000); };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => { events.forEach((e) => window.removeEventListener(e, once)); clearTimeout(timer); };
  }, []);
  return null;
}
