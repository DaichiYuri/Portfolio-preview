"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, type BufferGeometry } from "three";
import { toon, outlineMaterial } from "./toon";
import { Grass } from "./grass";

/** Cheap deterministic wobble so rocks and foliage look hand-shaped rather than perfect. */
export function roughen(g: BufferGeometry, amount: number, seed = 1) {
  const p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(x * 1.7 + seed) * Math.cos(z * 1.3 - seed) + Math.sin(y * 2.1 + x * 0.7 + seed * 2);
    const k = 1 + n * amount;
    p.setXYZ(i, x * k, y, z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A floating island: grassy cap, rocky underside, and a lone wind-swept tree. */
export function FloatingIsland({ radius = 6, depth = 7, grass, tree = true, seed = 1 }: {
  radius?: number; depth?: number; grass: number; tree?: boolean; seed?: number;
}) {
  const g = useMemo(() => {
    const cap = roughen(new CylinderGeometry(radius, radius * 0.94, 0.7, 48, 2), 0.035, seed);
    const rock = roughen(new ConeGeometry(radius * 0.94, depth, 40, 10).rotateX(Math.PI).translate(0, -depth / 2 - 0.3, 0), 0.09, seed + 3);
    return { cap, rock, capMat: toon("#78a861"), rockMat: toon("#a07e66") };
  }, [radius, depth, seed]);

  return (
    <group>
      <mesh geometry={g.rock} material={g.rockMat} />
      <mesh geometry={g.rock} material={outlineMaterial} scale={1.025} />
      <mesh geometry={g.cap} material={g.capMat} />
      <mesh geometry={g.cap} material={outlineMaterial} scale={[1.012, 1.08, 1.012]} />
      {grass > 0 && <Grass count={grass} radius={radius * 0.9} y={0.32} />}
      {tree && <Tree position={[radius * 0.15, 0.3, -radius * 0.2]} />}
    </group>
  );
}

function Tree(props: { position: [number, number, number] }) {
  const crown = useRef<Group>(null);
  const parts = useMemo(() => {
    const trunk = new CylinderGeometry(0.16, 0.36, 3.6, 8, 4).translate(0, 1.8, 0);
    const pos = trunk.attributes.position!;
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); pos.setX(i, pos.getX(i) + (y / 3.6) ** 2 * 0.9); } // wind-swept lean
    trunk.computeVertexNormals();
    const blob = roughen(new IcosahedronGeometry(1, 1), 0.12, 7);
    return { trunk, blob, bark: toon("#5b4636"), leafA: toon("#6c9c55"), leafB: toon("#8fbf6a"), leafC: toon("#4f7f47") };
  }, []);
  const blobs: [number, number, number, number, "leafA" | "leafB" | "leafC"][] = [
    [0.9, 3.9, 0, 1.45, "leafA"], [0.0, 3.5, 0.3, 1.15, "leafC"], [1.8, 3.5, -0.2, 1.05, "leafA"],
    [1.1, 4.7, 0.1, 1.0, "leafB"], [0.4, 4.4, -0.6, 0.9, "leafB"], [1.9, 4.3, 0.5, 0.8, "leafB"],
  ];
  useFrame((s) => {
    if (crown.current) {
      crown.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.9) * 0.025 - 0.03;
      crown.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.6 + 1) * 0.015;
    }
  });
  return (
    <group {...props}>
      <mesh geometry={parts.trunk} material={parts.bark} />
      <mesh geometry={parts.trunk} material={outlineMaterial} scale={[1.18, 1.0, 1.18]} />
      <group ref={crown}>
        {blobs.map(([x, y, z, s, m], i) => (
          <group key={i} position={[x, y, z]} scale={s}>
            <mesh geometry={parts.blob} material={parts[m]} />
            <mesh geometry={parts.blob} material={outlineMaterial} scale={1.06} />
          </group>
        ))}
      </group>
    </group>
  );
}
