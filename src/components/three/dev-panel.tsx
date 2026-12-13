"use client";
import { useEffect } from "react";
import { Leva, useControls } from "leva";
import { useSky } from "@/lib/store";
import { useTuningStore } from "./dev-tuning";

export default function DevPanel() {
  const show = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("tune");
  const v = useControls("Sky Atlas", {
    kuwahara: { value: 3, min: 0, max: 6, step: 1 },
    grass: { value: 5000, min: 0, max: 20000, step: 500 },
    quality: { value: "high", options: ["high", "mid", "low"] },
  });
  useEffect(() => {
    if (!show) return;
    useTuningStore.setState({ kuwahara: v.kuwahara, grass: v.grass });
    useSky.getState().setQuality(v.quality as "high" | "mid" | "low");
  }, [show, v.kuwahara, v.grass, v.quality]);
  return <Leva hidden={!show} collapsed={false} />;
}
