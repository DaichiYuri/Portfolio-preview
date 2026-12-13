"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { BoxGeometry, CylinderGeometry, Group, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, TextureLoader, type Texture } from "three";
import { useSky } from "@/lib/store";
import { toon, outlineMaterial } from "./toon";
import { roughen } from "./hero-island";

export type ArtThumb = { src: string; width: number; height: number };

/**
 * Golden hour · Mahi's paintings float as framed canvases around a cliff. Textures are only
 * fetched once the day nears golden hour. The open painting (lightbox) drifts forward.
 */
export function GalleryCliff({ art }: { art: ArtThumb[] }) {
  const [textures, setTextures] = useState<Texture[]>([]);
  const requested = useRef(false);
  const cliff = useMemo(() => ({
    geo: roughen(new CylinderGeometry(3.2, 5.5, 26, 16, 8), 0.12, 4).translate(0, -10, 0),
    mat: toon("#b0805e"),
    cap: roughen(new CylinderGeometry(3.4, 3.2, 0.6, 16), 0.05, 9).translate(0, 3.2, 0),
    capMat: toon("#c98f45"),
  }), []);
  const frame = useMemo(() => ({ box: new BoxGeometry(1, 1, 1), plane: new PlaneGeometry(1, 1), gold: toon("#c8a050"), back: toon("#5a3a22") }), []);
  const slots = useMemo(() => art.map((a, i) => {
    const h = 4.2, w = h * (a.width / a.height);
    return { w, h, pos: [-14 + i * 6.5, 1.5 + Math.sin(i * 1.9) * 2.5, -3 - (i % 2) * 4] as [number, number, number], rot: (i % 2 ? -1 : 1) * 0.12 };
  }), [art]);
  const groups = useRef<(Group | null)[]>([]);

  useFrame((s, dt) => {
    const { day, artActive } = useSky.getState();
    if (!requested.current && day > 0.42) {
      requested.current = true;
      const loader = new TextureLoader();
      Promise.all(art.map((a) => loader.loadAsync(a.src))).then((ts) => {
        ts.forEach((t) => { t.colorSpace = SRGBColorSpace; });
        setTextures(ts);
      }).catch(() => {});
    }
    const k = 1 - Math.exp(-dt * 4);
    slots.forEach((sl, i) => {
      const g = groups.current[i];
      if (!g) return;
      const on = artActive === i;
      g.position.y = sl.pos[1] + Math.sin(s.clock.elapsedTime * 0.5 + i * 1.3) * 0.3;
      g.position.z += ((on ? 8 : sl.pos[2]) - g.position.z) * k;
      g.rotation.y += ((on ? 0 : sl.rot) - g.rotation.y) * k;
    });
  });

  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  const materials = useMemo(() => textures.map((t) => new MeshBasicMaterial({ map: t })), [textures]);

  return (
    <group>
      <group position={[9, 0, -10]}>
        <mesh geometry={cliff.geo} material={cliff.mat} />
        <mesh geometry={cliff.geo} material={outlineMaterial} scale={1.03} />
        <mesh geometry={cliff.cap} material={cliff.capMat} />
      </group>
      {slots.map((sl, i) => (
        <group key={i} position={sl.pos} rotation={[0, sl.rot, 0]} ref={(g) => { groups.current[i] = g; }}>
          <mesh geometry={frame.box} material={frame.gold} scale={[sl.w + 0.5, sl.h + 0.5, 0.2]} />
          <mesh geometry={frame.box} material={outlineMaterial} scale={[sl.w + 0.6, sl.h + 0.6, 0.24]} />
          <mesh geometry={frame.plane} material={materials[i] ?? frame.back} position={[0, 0, 0.11]} scale={[sl.w, sl.h, 1]} />
        </group>
      ))}
    </group>
  );
}
