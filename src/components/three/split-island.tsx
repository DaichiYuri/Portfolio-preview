"use client";
import { useMemo } from "react";
import { BoxGeometry, ConeGeometry, CylinderGeometry, DoubleSide, MeshBasicMaterial, PlaneGeometry } from "three";
import { toon, outlineMaterial } from "./toon";
import { roughen } from "./hero-island";

/** Morning · "Logic + Art": one island split in two, a circuit workshop on one half and an easel on the other. */
function HalfIsland({ start, colour }: { start: number; colour: string }) {
  const g = useMemo(() => {
    const cap = roughen(new CylinderGeometry(4, 3.8, 0.6, 24, 1, false, start, Math.PI), 0.03, start + 2);
    const rock = roughen(new ConeGeometry(3.8, 5.5, 20, 6, false, start, Math.PI).rotateX(Math.PI).translate(0, -3.05, 0), 0.08, start + 5);
    const rockMat = toon("#a3826a");
    rockMat.side = DoubleSide;
    return { cap, rock, capMat: toon(colour), rockMat };
  }, [start, colour]);
  return (
    <group>
      <mesh geometry={g.rock} material={g.rockMat} />
      <mesh geometry={g.cap} material={g.capMat} />
      <mesh geometry={g.cap} material={outlineMaterial} scale={[1.02, 1.1, 1.02]} />
    </group>
  );
}

function Workshop() {
  const m = useMemo(() => ({
    board: toon("#2f6b4f"), copper: new MeshBasicMaterial({ color: "#f2c46d" }), case: toon("#3a3550"),
    screen: new MeshBasicMaterial({ color: "#9fe0c8" }), code: new MeshBasicMaterial({ color: "#2b5e52" }),
    slab: new BoxGeometry(1, 1, 1), plane: new PlaneGeometry(1, 1),
  }), []);
  const traces: [number, number, number, number][] = [[-1.2, 0.2, 1.4, 0.06], [-0.2, -0.4, 0.06, 1.0], [0.6, 0.5, 0.9, 0.06], [0.2, -0.1, 0.8, 0.06], [1.0, -0.6, 0.06, 0.7]];
  return (
    <group>
      <mesh geometry={m.slab} material={m.board} scale={[3.2, 0.14, 2.2]} position={[0, 0.38, 0]} />
      {traces.map(([x, z, w, d], i) => <mesh key={i} geometry={m.slab} material={m.copper} position={[x, 0.46, z]} scale={[w, 0.02, d]} />)}
      {[-1, 0.2, 1.2].map((x, i) => <mesh key={i} geometry={m.slab} material={m.case} position={[x, 0.6, 0.75]} scale={[0.4, 0.3, 0.3]} />)}
      <group position={[-0.4, 0.45, -1.4]}>
        <mesh geometry={m.slab} material={m.case} position={[0, 0.9, 0]} scale={[2.0, 1.4, 0.16]} />
        <mesh geometry={m.plane} material={m.screen} position={[0, 0.9, 0.09]} scale={[1.75, 1.15, 1]} />
        {[0.25, 0.05, -0.15, -0.35].map((y, i) => <mesh key={i} geometry={m.plane} material={m.code} position={[-0.2 + (i % 2) * 0.15, 0.9 + y, 0.1]} scale={[1.0 - i * 0.18, 0.07, 1]} />)}
        <mesh geometry={m.slab} material={m.case} position={[0, 0.1, 0]} scale={[0.25, 0.3, 0.25]} />
      </group>
    </group>
  );
}

function Easel() {
  const m = useMemo(() => ({
    wood: toon("#8a5a3a"), canvas: toon("#f6efe3"), leg: new CylinderGeometry(0.05, 0.07, 3.2, 6), plane: new PlaneGeometry(1, 1),
    strokes: ["#e07a5f", "#3d6fa5", "#f2c46d", "#7fae67"].map((c) => new MeshBasicMaterial({ color: c })), pot: new CylinderGeometry(0.18, 0.15, 0.3, 10),
  }), []);
  return (
    <group rotation={[0, -0.35, 0]}>
      <mesh geometry={m.leg} material={m.wood} position={[-0.6, 1.9, 0.2]} rotation={[0.12, 0, 0.18]} />
      <mesh geometry={m.leg} material={m.wood} position={[0.6, 1.9, 0.2]} rotation={[0.12, 0, -0.18]} />
      <mesh geometry={m.leg} material={m.wood} position={[0, 1.9, -0.5]} rotation={[-0.3, 0, 0]} />
      <mesh geometry={m.plane} material={m.canvas} position={[0, 2.4, 0.28]} rotation={[-0.12, 0, 0]} scale={[1.8, 1.4, 1]} />
      {m.strokes.map((mat, i) => (
        <mesh key={i} geometry={m.plane} material={mat} position={[-0.45 + i * 0.3, 2.3 + Math.sin(i * 2) * 0.3, 0.31]} rotation={[-0.12, 0, 0.5 - i * 0.3]} scale={[0.7, 0.12, 1]} />
      ))}
      {m.strokes.map((mat, i) => <mesh key={`p${i}`} geometry={m.pot} material={mat} position={[1.2 + (i % 2) * 0.4, 0.5, 0.6 + i * 0.25]} />)}
    </group>
  );
}

export function SplitIsland() {
  return (
    <group>
      <group position={[-2.6, 0, 0]}>
        <HalfIsland start={Math.PI} colour="#7aa7a0" />
        <group position={[-1.6, 0, 0]}><Workshop /></group>
      </group>
      <group position={[2.6, 0.6, 0]}>
        <HalfIsland start={0} colour="#86b067" />
        <group position={[1.5, 0, 0]}><Easel /></group>
      </group>
    </group>
  );
}
