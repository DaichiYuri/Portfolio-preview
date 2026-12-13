"use client";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Vector3 } from "three";
import { useSky } from "@/lib/store";
import { buildPath } from "./world";

/** Moves the camera along the day path. Eased, with a little pointer parallax, so it floats. */
export function CameraRig() {
  const aspect = useThree((s) => s.size.width / s.size.height);
  const portrait = aspect < 0.85;
  const path = useMemo(() => buildPath(portrait), [portrait]);
  const target = useRef(new Vector3());
  const look = useRef(new Vector3());
  const tmp = useMemo(() => ({ p: new Vector3(), l: new Vector3() }), []);
  const first = useRef(true);

  useFrame((state, dt) => {
    const { day, pointer, artActive } = useSky.getState();
    // soft zoom-dolly towards the gallery while a painting is open
    const cam = state.camera as PerspectiveCamera;
    const fov = artActive !== null ? 28 : 38;
    if (Math.abs(cam.fov - fov) > 0.01) { cam.fov += (fov - cam.fov) * (1 - Math.exp(-dt * 3)); cam.updateProjectionMatrix(); }
    path.pos.getPoint(day, tmp.p);
    path.look.getPoint(day, tmp.l);
    tmp.p.x += pointer.x * 0.8;
    tmp.p.y += pointer.y * 0.5;
    const k = first.current ? 1 : 1 - Math.exp(-dt * 3.2);
    first.current = false;
    target.current.lerp(tmp.p, k);
    look.current.lerp(tmp.l, k);
    state.camera.position.copy(target.current);
    state.camera.lookAt(look.current);
  });
  return null;
}
