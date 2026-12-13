"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CatmullRomCurve3, Color, CylinderGeometry, Group, MeshBasicMaterial, PointLight, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { useSky } from "@/lib/store";
import { toon } from "./toon";

/**
 * Noon · a winding sky path of paper lanterns, one per milestone. Lanterns light as the
 * DOM list scrolls past (store.lanternsLit); the open milestone (hover/focus/click)
 * swells and carries the single moving point light.
 */
export function LanternPath({ count }: { count: number }) {
  const curve = useMemo(() => new CatmullRomCurve3([
    new Vector3(-26, -7, -8), new Vector3(-18, -2, -2), new Vector3(-10, -6, -10), new Vector3(-2, 0, -4),
    new Vector3(4, -4, -12), new Vector3(10, 3, -6), new Vector3(14, 8, -14),
  ]), []);
  const parts = useMemo(() => ({
    rope: new TubeGeometry(curve, 160, 0.05, 5),
    ropeMat: toon("#5b4636"),
    paper: new SphereGeometry(0.55, 16, 12).scale(1, 1.25, 1),
    cap: new CylinderGeometry(0.28, 0.32, 0.14, 10),
    capMat: toon("#3b2a2a"),
  }), [curve]);
  const lanterns = useMemo(() => Array.from({ length: count }, (_, i) => {
    const p = curve.getPointAt((i + 0.5) / count);
    return { pos: p.add(new Vector3(0, -0.9, 0)), mat: new MeshBasicMaterial({ color: "#7d6a58" }) };
  }), [count, curve]);
  const groups = useRef<(Group | null)[]>([]);
  const light = useRef<PointLight>(null);
  const dim = useMemo(() => new Color("#7d6a58"), []);
  const lit = useMemo(() => new Color("#ffcf7a"), []);
  const hot = useMemo(() => new Color("#fff1c9"), []);

  useFrame((s, dt) => {
    const { lanternsLit, lanternActive } = useSky.getState();
    const t = s.clock.elapsedTime;
    const k = 1 - Math.exp(-dt * 4);
    lanterns.forEach((l, i) => {
      const target = i === lanternActive ? hot : i < lanternsLit ? lit : dim;
      l.mat.color.lerp(target, k);
      const g = groups.current[i];
      if (g) {
        g.rotation.z = Math.sin(t * 1.1 + i) * 0.06;
        const sc = i === lanternActive ? 1.3 : 1;
        g.scale.setScalar(g.scale.x + (sc - g.scale.x) * k);
      }
    });
    if (light.current) {
      const a = lanternActive ?? -1;
      const to = lanterns[a]?.pos;
      if (to) light.current.position.lerp(to, k);
      light.current.intensity += ((a >= 0 ? 30 : 0) - light.current.intensity) * k;
    }
  });

  return (
    <group>
      <mesh geometry={parts.rope} material={parts.ropeMat} />
      {lanterns.map((l, i) => (
        <group key={i} position={l.pos} ref={(g) => { groups.current[i] = g; }}>
          <mesh geometry={parts.paper} material={l.mat} />
          <mesh geometry={parts.cap} material={parts.capMat} position={[0, 0.72, 0]} />
          <mesh geometry={parts.cap} material={parts.capMat} position={[0, -0.72, 0]} />
        </group>
      ))}
      <pointLight ref={light} color="#ffcf7a" intensity={0} distance={14} decay={1.5} />
    </group>
  );
}
