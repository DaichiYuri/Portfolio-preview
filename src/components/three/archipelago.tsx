"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useSky } from "@/lib/store";
import { FloatingIsland } from "./hero-island";

/** Afternoon · one islet per project. The islet for the hovered/focused card lifts and swells. */
export function Archipelago({ count }: { count: number }) {
  const islets = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = i * 2.1;
    return {
      pos: [-20 + (i / Math.max(1, count - 1)) * 28 + Math.sin(a) * 2, Math.sin(a * 1.7) * 5, -6 - ((i * 7) % 5) * 4] as [number, number, number],
      scale: 0.24 + ((i * 0.37) % 1) * 0.12,
      tree: i % 3 === 0,
    };
  }), [count]);
  const refs = useRef<(Group | null)[]>([]);
  useFrame((s, dt) => {
    const { isletActive } = useSky.getState();
    const k = 1 - Math.exp(-dt * 5);
    islets.forEach((it, i) => {
      const g = refs.current[i];
      if (!g) return;
      const on = i === isletActive;
      const y = it.pos[1] + Math.sin(s.clock.elapsedTime * 0.6 + i) * 0.35 + (on ? 1.6 : 0);
      g.position.y += (y - g.position.y) * k;
      const sc = it.scale * (on ? 1.25 : 1);
      g.scale.setScalar(g.scale.x + (sc - g.scale.x) * k);
    });
  });
  return (
    <group>
      {islets.map((it, i) => (
        <group key={i} position={it.pos} scale={it.scale} ref={(g) => { refs.current[i] = g; }}>
          <FloatingIsland grass={260} tree={it.tree} seed={i + 2} />
        </group>
      ))}
    </group>
  );
}
