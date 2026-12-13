"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BoxGeometry, Color, InstancedMesh, MeshBasicMaterial, Object3D, PlaneGeometry, type PointLight } from "three";
import { toon, outlineMaterial } from "./toon";
import { FloatingIsland } from "./hero-island";

/** Dusk · a floating, lantern-lit study: a bookshelf, a desk, and an open book drifting above it. */
export function Library() {
  const books = useRef<InstancedMesh>(null);
  const lamp = useRef<PointLight>(null);
  const m = useMemo(() => ({
    box: new BoxGeometry(1, 1, 1), page: new PlaneGeometry(1, 1),
    wood: toon("#6b4530"), paper: toon("#f3e6cf"), glow: new MeshBasicMaterial({ color: "#ffcf7a" }), bookMat: toon("#ffffff"),
  }), []);
  const N = 42;
  useLayoutEffect(() => {
    const o = new Object3D();
    const palette = ["#8c3b4a", "#3d5a80", "#c98f45", "#5c7f5a", "#6d4a7a", "#b5654a"].map((c) => new Color(c));
    for (let i = 0; i < N; i++) {
      const shelf = Math.floor(i / 14), slot = i % 14;
      const h = 0.75 + ((i * 0.37) % 1) * 0.35;
      o.position.set(-2.4 + slot * 0.36, 0.55 + shelf * 1.25 + h / 2, 0);
      o.rotation.z = slot === 13 ? 0.25 : 0;
      o.scale.set(0.3, h, 0.8);
      o.updateMatrix();
      books.current!.setMatrixAt(i, o.matrix);
      books.current!.setColorAt(i, palette[i % palette.length]!);
    }
    books.current!.instanceMatrix.needsUpdate = true;
  }, []);
  useFrame((s) => {
    if (lamp.current) lamp.current.intensity = 26 + Math.sin(s.clock.elapsedTime * 7) * 1.5 + Math.sin(s.clock.elapsedTime * 13) * 1;
  });
  return (
    <group>
      <group scale={0.75}><FloatingIsland grass={1200} tree={false} seed={11} /></group>
      <group position={[-1, 0.25, -1.6]}>
        <mesh geometry={m.box} material={m.wood} position={[0, 2.2, -0.45]} scale={[5.4, 4.2, 0.15]} />
        <mesh geometry={m.box} material={outlineMaterial} position={[0, 2.2, -0.45]} scale={[5.5, 4.3, 0.2]} />
        {[0.5, 1.75, 3.0].map((y) => <mesh key={y} geometry={m.box} material={m.wood} position={[0, y, 0]} scale={[5.4, 0.1, 0.9]} />)}
        <instancedMesh ref={books} args={[m.box, m.bookMat, N]} />
      </group>
      <group position={[2.4, 0.25, 1.2]}>
        <mesh geometry={m.box} material={m.wood} position={[0, 0.8, 0]} scale={[2.2, 0.12, 1.1]} />
        {[[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]].map(([x, z], i) => <mesh key={i} geometry={m.box} material={m.wood} position={[x!, 0.4, z!]} scale={[0.1, 0.8, 0.1]} />)}
        <mesh geometry={m.box} material={m.glow} position={[0.6, 1.1, -0.1]} scale={[0.3, 0.45, 0.3]} />
        <pointLight ref={lamp} color="#ffb870" position={[0.6, 1.6, 0.2]} distance={12} decay={1.6} />
      </group>
      <group position={[2.2, 3.2, 1.5]} rotation={[-0.5, -0.3, 0]}>
        <mesh geometry={m.page} material={m.paper} position={[-0.42, 0, 0]} rotation={[0, 0.25, 0]} scale={[0.85, 1.1, 1]} />
        <mesh geometry={m.page} material={m.paper} position={[0.42, 0, 0]} rotation={[0, -0.25, 0]} scale={[0.85, 1.1, 1]} />
      </group>
    </group>
  );
}
