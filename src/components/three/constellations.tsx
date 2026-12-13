"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BoxGeometry, Color, InstancedMesh, MeshBasicMaterial, Object3D, RingGeometry, Vector3 } from "three";
import { useSky } from "@/lib/store";

/**
 * Night · easter egg. Stars joined into constellations slowly re-route into PCB traces
 * (45° bends, vias at every star), a nod to ECE, then run off as a bus towards the
 * contact links. Segments are instanced boxes (thick enough to survive the Kuwahara pass)
 * re-laid every frame from a morph value.
 */
const STARS: [number, number][] = [
  [-12, 4], [-8, 6.5], [-4.5, 3.5], [-6, -0.5], [-1, 1], [2.5, 5], [5.5, 2], [3, -2.5], [8, -1], [10.5, 3.5], [-9.5, -3.5], [0, -5],
];
const EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [3, 10], [7, 11]];
// The bus: from the right-most stars off towards the links.
const BUS: [number, Vector3][] = [[9, new Vector3(22, 3.5, 0)], [8, new Vector3(22, -1, 0)], [11, new Vector3(22, -5, 0)], [5, new Vector3(22, 8, 0)]];

const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Route A→B as a PCB trace: a 45° run until one axis lines up, then straight. Returns the bend point. */
function bend(a: Vector3, b: Vector3, out: Vector3) {
  const dx = b.x - a.x, dy = b.y - a.y, k = Math.min(Math.abs(dx), Math.abs(dy));
  return out.set(a.x + Math.sign(dx) * k, a.y + Math.sign(dy) * k, a.z);
}

export function Constellations() {
  const segs = useRef<InstancedMesh>(null);
  const pads = useRef<InstancedMesh>(null);
  const stars = useMemo(() => STARS.map(([x, y]) => new Vector3(x, y, 0)), []);
  const links = useMemo(() => [...EDGES.map(([a, b]) => [stars[a]!, stars[b]!] as const), ...BUS.map(([a, end]) => [stars[a]!, end] as const)], [stars]);
  const nSegs = links.length * 2;
  const geo = useMemo(() => ({ seg: new BoxGeometry(1, 1, 1), pad: new RingGeometry(0.22, 0.42, 16) }), []);
  const mat = useMemo(() => ({ seg: new MeshBasicMaterial({ color: "#dfe6ff", transparent: true, opacity: 0 }), pad: new MeshBasicMaterial({ color: "#ffc06b", transparent: true, opacity: 0 }) }), []);
  const tmp = useMemo(() => ({ o: new Object3D(), mid: new Vector3(), knee: new Vector3(), p: new Vector3(), d: new Vector3() }), []);
  const starColor = useMemo(() => new Color("#dfe6ff"), []);
  const traceColor = useMemo(() => new Color("#ffc06b"), []);

  useLayoutEffect(() => {
    stars.forEach((s, i) => { tmp.o.position.copy(s); tmp.o.scale.setScalar(1); tmp.o.updateMatrix(); pads.current!.setMatrixAt(i, tmp.o.matrix); });
    pads.current!.instanceMatrix.needsUpdate = true;
  }, [stars, tmp]);

  const place = (i: number, a: Vector3, b: Vector3, width: number) => {
    const { o, d } = tmp;
    d.subVectors(b, a);
    o.position.addVectors(a, b).multiplyScalar(0.5);
    o.rotation.set(0, 0, Math.atan2(d.y, d.x));
    o.scale.set(Math.max(d.length(), 0.001), width, width);
    o.updateMatrix();
    segs.current!.setMatrixAt(i, o.matrix);
  };

  useFrame((s) => {
    const { day } = useSky.getState();
    const appear = smooth(0.8, 0.9, day);       // constellation lines fade in
    const morph = smooth(0.9, 0.985, day);       // …then become traces
    const bus = smooth(0.95, 1.0, day);          // …and the bus runs out to the links
    mat.seg.opacity = appear * 0.9;
    mat.seg.color.copy(starColor).lerp(traceColor, morph);
    mat.pad.opacity = morph;
    links.forEach(([a, b], i) => {
      const isBus = i >= EDGES.length;
      const { mid, knee, p } = tmp;
      const end = isBus ? p.lerpVectors(a, b, bus) : b;
      mid.lerpVectors(a, end, 0.5);
      bend(a, end, knee);
      knee.lerp(mid, 1 - morph);
      const w = isBus ? 0.16 * bus : 0.12 + morph * 0.06;
      place(i * 2, a, knee, w);
      place(i * 2 + 1, knee, end, w);
    });
    segs.current!.instanceMatrix.needsUpdate = true;
    mat.pad.opacity = morph * (0.85 + Math.sin(s.clock.elapsedTime * 2) * 0.15); // vias glow softly
  });

  return (
    <group>
      <instancedMesh ref={segs} args={[geo.seg, mat.seg, nSegs]} frustumCulled={false} />
      <instancedMesh ref={pads} args={[geo.pad, mat.pad, stars.length]} frustumCulled={false} />
    </group>
  );
}
