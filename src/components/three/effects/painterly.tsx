"use client";
import { forwardRef, useMemo } from "react";
import { EffectComposer } from "@react-three/postprocessing";
import { KuwaharaEffect } from "./kuwahara";

const Kuwahara = forwardRef<KuwaharaEffect, { radius: number }>(function Kuwahara({ radius }, ref) {
  const effect = useMemo(() => new KuwaharaEffect({ radius }), [radius]);
  return <primitive ref={ref} object={effect} dispose={null} />;
});

/** The only post-processing pass: Kuwahara. Paper grain is a CSS overlay (free, and it covers the HTML too). */
export function Painterly({ radius }: { radius: number }) {
  if (radius <= 0) return null;
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Kuwahara radius={radius} />
    </EffectComposer>
  );
}
