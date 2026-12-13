"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Color, DirectionalLight, Fog, HemisphereLight, Vector3 } from "three";
import { useSky, type Quality } from "@/lib/store";
import { SkyDome } from "./sky-dome";
import { Clouds } from "./clouds";
import { FloatingIsland } from "./hero-island";
import { GodRays } from "./god-rays";
import { CameraRig } from "./camera-rig";
import { Painterly } from "./effects/painterly";
import { newSkyColors, skyAt, starAmount, sunDirection } from "./sky-colors";
import { anchor, buildPath } from "./world";
import { SplitIsland } from "./split-island";
import { LanternPath } from "./lantern-path";
import { Archipelago } from "./archipelago";
import { GalleryCliff, type ArtThumb } from "./gallery-cliff";
import { Library } from "./library";
import { Constellations } from "./constellations";
import { TIERS } from "./tiers";
import { useTuning } from "./dev-tuning";

/** Sun, sky-fill light and fog, all following the day. */
function Atmosphere() {
  const sun = useRef<DirectionalLight>(null);
  const hemi = useRef<HemisphereLight>(null);
  const sky = useMemo(() => newSkyColors(), []);
  const dir = useMemo(() => new Vector3(), []);
  const fog = useMemo(() => new Fog("#ffffff", 70, 260), []);
  const night = useMemo(() => new Color("#8090d0"), []);
  useFrame((state) => {
    const { day } = useSky.getState();
    skyAt(day, sky);
    const stars = starAmount(day);
    sunDirection(day, dir);
    state.scene.fog = fog;
    fog.color.copy(sky.mid).lerp(sky.bottom, 0.4);
    if (sun.current) {
      sun.current.position.copy(state.camera.position).addScaledVector(dir, 50);
      sun.current.target.position.copy(state.camera.position);
      sun.current.target.updateMatrixWorld();
      sun.current.color.copy(sky.glow).lerp(night, stars);
      sun.current.intensity = 2.4 - stars * 1.6;
    }
    if (hemi.current) {
      hemi.current.color.copy(sky.top);
      hemi.current.groundColor.copy(sky.bottom);
      hemi.current.intensity = 1.5 - stars * 0.8;
    }
  });
  return (
    <>
      <directionalLight ref={sun} />
      <hemisphereLight ref={hemi} />
    </>
  );
}

/** The night sky's constellation board, turned to face the night viewpoint. */
function NightSky() {
  const ref = useRef<import("three").Group>(null);
  useLayoutEffect(() => {
    const { pos } = buildPath(false);
    ref.current?.lookAt(pos.getPoint(1));
  }, []);
  return <group ref={ref} position={anchor(6).add(new Vector3(-6, 14, -14))}><Constellations /></group>;
}

export type SceneContent = { art: ArtThumb[]; projects: number; lanterns: number };

export default function Scene({ quality, onQuality, onReady, content }: { quality: Exclude<Quality, "low">; onQuality: (q: Quality) => void; onReady: () => void; content: SceneContent }) {
  const tier = TIERS[quality];
  const tuning = useTuning();
  const hero = anchor(0).add(new Vector3(0, -3.5, 0));
  return (
    <Canvas
      className="sky-canvas"
      dpr={tier.dpr}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 38, near: 0.5, far: 2000, position: [0, 2, 20] }}
      onCreated={() => requestAnimationFrame(() => requestAnimationFrame(onReady))}
      aria-hidden="true"
      tabIndex={-1}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    >
      <PerformanceMonitor
        flipflops={3}
        onDecline={() => onQuality(quality === "high" ? "mid" : "low")}
        onIncline={() => quality === "mid" && onQuality("high")}
        onFallback={() => onQuality("low")}
      />
      <Atmosphere />
      <SkyDome />
      <Clouds count={tier.clouds} />
      <group position={hero}>
        <FloatingIsland grass={tuning.grass ?? tier.grass} />
      </group>
      <group position={anchor(1).add(new Vector3(0, -2.5, 0))}><SplitIsland /></group>
      <group position={anchor(2)}><LanternPath count={content.lanterns} /></group>
      <group position={anchor(3)}><Archipelago count={content.projects} /></group>
      <group position={anchor(4)}><GalleryCliff art={content.art} /></group>
      <group position={anchor(5).add(new Vector3(0, -3, 0))}><Library /></group>
      <NightSky />
      <GodRays />
      <CameraRig />
      <Painterly radius={tuning.kuwahara ?? tier.kuwahara} />
    </Canvas>
  );
}
