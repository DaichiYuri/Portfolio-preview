"use client";
import { useEffect } from "react";
import { useSky } from "@/lib/store";

/** Hover or focus a project card → its islet in the 3D archipelago lifts and glows. */
export function IsletSync({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const pick = (e: Event) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-islet]");
      useSky.setState({ isletActive: el ? Number(el.dataset.islet) : null });
    };
    const clear = () => useSky.setState({ isletActive: null });
    root.addEventListener("pointerover", pick);
    root.addEventListener("focusin", pick);
    root.addEventListener("pointerleave", clear);
    root.addEventListener("focusout", clear);
    return () => {
      root.removeEventListener("pointerover", pick);
      root.removeEventListener("focusin", pick);
      root.removeEventListener("pointerleave", clear);
      root.removeEventListener("focusout", clear);
    };
  }, [rootId]);
  return null;
}
