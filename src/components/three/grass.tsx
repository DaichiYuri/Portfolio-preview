"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, DoubleSide, InstancedMesh, Object3D, PlaneGeometry, ShaderMaterial } from "three";
import { useSky } from "@/lib/store";
import { newSkyColors, skyAt } from "./sky-colors";

/**
 * GPU-instanced grass. One tapered blade geometry, thousands of instances; the vertex
 * shader bends each blade with two sine waves (gusts + sway) that grow with height
 * squared, and leans the whole field away from the pointer.
 */
const vertex = /* glsl */ `
uniform float uTime;
uniform vec2 uPush;
varying float vH;
varying float vShade;
void main() {
  vec3 p = position;
  float h = uv.y;
  vH = h;
  p.x *= 1.0 - h * 0.9;
  vec4 world = modelMatrix * instanceMatrix * vec4(p, 1.0);
  vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float gust = sin(uTime * 1.3 + base.x * 0.45 + base.z * 0.3);
  float sway = sin(uTime * 2.7 + base.x * 2.1 + base.z * 1.7) * 0.35;
  float bend = (0.22 + 0.18 * gust + 0.06 * sway) * h * h;
  world.x += bend + uPush.x * 0.35 * h * h;
  world.z += bend * 0.35 - uPush.y * 0.2 * h * h;
  world.y -= bend * bend * 0.4;
  vShade = fract(sin(dot(base.xz, vec2(12.9898, 78.233))) * 43758.5453);
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const fragment = /* glsl */ `
uniform vec3 uBase, uTip, uLight;
varying float vH;
varying float vShade;
void main() {
  vec3 col = mix(uBase, uTip, smoothstep(0.0, 1.0, vH));
  col = mix(col, col * 0.82, step(0.66, vShade));       // two painted tones across the field
  col += uLight * pow(vH, 3.0) * 0.18;                    // sunlit tips
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export function Grass({ count, radius = 5.3, y = 0.3 }: { count: number; radius?: number; y?: number }) {
  const ref = useRef<InstancedMesh>(null);
  const sky = useMemo(() => newSkyColors(), []);
  const geometry = useMemo(() => new PlaneGeometry(0.11, 0.75, 1, 4).translate(0, 0.375, 0), []);
  const material = useMemo(() => new ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, side: DoubleSide,
    uniforms: { uTime: { value: 0 }, uPush: { value: [0, 0] }, uBase: { value: new Color("#3f6a3a") }, uTip: { value: new Color("#a9cf7a") }, uLight: { value: new Color() } },
  }), []);

  useLayoutEffect(() => {
    const o = new Object3D();
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996; // golden-angle spiral: even coverage
      const r = radius * Math.sqrt((i + 0.5) / count);
      o.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      o.rotation.set(0, (i * 1.7) % Math.PI, 0);
      o.scale.set(1, 0.6 + ((i * 0.618) % 1) * 0.9 * (1 - (r / radius) * 0.5), 1);
      o.updateMatrix();
      ref.current!.setMatrixAt(i, o.matrix);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [count, radius, y]);

  useFrame((state) => {
    const { day, pointer } = useSky.getState();
    skyAt(day, sky);
    const u = material.uniforms;
    u.uTime!.value = state.clock.elapsedTime;
    u.uPush!.value = [pointer.x, pointer.y];
    (u.uLight!.value as Color).copy(sky.glow);
  });

  return <instancedMesh ref={ref} args={[geometry, material, count]} />;
}
