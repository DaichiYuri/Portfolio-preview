"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color, Group, PlaneGeometry, ShaderMaterial } from "three";
import { useSky } from "@/lib/store";
import { newSkyColors, skyAt } from "./sky-colors";

/**
 * Soft god rays: a few additive gradient blades that ride with the camera, strongest at
 * dawn and golden hour. Far cheaper than a screen-space light-scattering pass.
 */
const material = () => new ShaderMaterial({
  transparent: true, depthWrite: false, blending: AdditiveBlending,
  uniforms: { uColor: { value: new Color() }, uAmount: { value: 0 }, uTime: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor; uniform float uAmount, uTime; varying vec2 vUv;
    void main(){
      float across = smoothstep(0.0, 0.5, vUv.x) * smoothstep(1.0, 0.5, vUv.x);
      float along = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.3, vUv.y);
      float flicker = 0.85 + 0.15 * sin(uTime * 0.6 + vUv.y * 3.0);
      gl_FragColor = vec4(uColor * across * along * uAmount * flicker * 0.22, 1.0);
    }`,
});

const peak = (x: number, at: number, width: number) => Math.max(0, 1 - Math.abs(x - at) / width);

export function GodRays() {
  const group = useRef<Group>(null);
  const sky = useMemo(() => newSkyColors(), []);
  const mat = useMemo(() => material(), []);
  const geo = useMemo(() => new PlaneGeometry(1, 1), []);
  const rays = [[-6, 0.9, 3.2], [-2.5, 0.75, 2.0], [1.5, 0.82, 4.2], [5, 0.7, 1.6]] as const;

  useFrame((state) => {
    const { day } = useSky.getState();
    skyAt(day, sky);
    mat.uniforms.uColor!.value.copy(sky.glow);
    mat.uniforms.uAmount!.value = Math.max(peak(day, 0, 0.22), peak(day, 0.66, 0.14) * 0.9, peak(day, 0.33, 0.2) * 0.35);
    mat.uniforms.uTime!.value = state.clock.elapsedTime;
    // ride along with the camera, a little in front of it
    const cam = state.camera;
    group.current?.position.copy(cam.position);
    group.current?.quaternion.copy(cam.quaternion);
  });

  return (
    <group ref={group}>
      {rays.map(([x, tilt, w], i) => (
        <mesh key={i} geometry={geo} material={mat} position={[x, 4, -14]} rotation={[0, 0, tilt]} scale={[w, 30, 1]} />
      ))}
    </group>
  );
}
