"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, DoubleSide, InstancedBufferAttribute, InstancedMesh, Object3D, PlaneGeometry, ShaderMaterial } from "three";
import { useSky } from "@/lib/store";
import { NOISE } from "./glsl";
import { newSkyColors, skyAt } from "./sky-colors";

/**
 * Painted clouds: camera-facing instanced cards. Each card's shape is a few soft blobs cut
 * by fbm, lit warm on top and shaded with the sky's own colours underneath, with visible
 * stroke texture. Cheaper than raymarched volumes and more "painted". The pointer pushes them.
 */
const vertex = /* glsl */ `
attribute float aSeed;
uniform float uTime;
uniform vec2 uWind;
varying vec2 vUv;
varying float vSeed;
void main() {
  vUv = uv; vSeed = aSeed;
  vec3 centre = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float scale = length(instanceMatrix[0].xyz);
  float depth = clamp((60.0 - centre.z) / 120.0, 0.2, 1.0);
  centre.x += uTime * (0.25 + aSeed * 0.3) + uWind.x * 3.0 * depth;
  centre.y += uWind.y * 1.2 * depth + sin(uTime * 0.2 + aSeed * 6.28) * 0.3;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 world = centre + (right * position.x * (1.6 + aSeed * 1.4) + up * position.y) * scale;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;

const fragment = /* glsl */ `
uniform vec3 uLight, uShade, uRim;
uniform float uOpacity;
varying vec2 vUv;
varying float vSeed;
${NOISE}
void main() {
  vec2 p = vUv - 0.5;
  p.x *= 1.8;
  // six soft blobs of varied size make a cumulus silhouette: big in the middle, wispy at the ends
  float d = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float x = (fi / 5.0 - 0.5) * 1.25 + (hash12(vec2(vSeed, fi)) - 0.5) * 0.25;
    float r = (0.12 + hash12(vec2(vSeed * 3.1, fi)) * 0.2) * (1.0 - abs(x) * 0.9);
    vec2 c = vec2(x, -0.08 + r * 0.6 + (hash12(vec2(fi, vSeed)) - 0.5) * 0.12);
    d = max(d, smoothstep(r, r * 0.2, length(p - c)));
  }
  float n = fbm(vUv * vec2(5.0, 3.0) + vSeed * 10.0);
  d *= smoothstep(-0.26, -0.1, p.y + (n - 0.5) * 0.12); // ragged, not ruler-flat, base
  float a = smoothstep(0.3, 0.62, d + (n - 0.5) * 0.45);
  if (a < 0.01) discard;
  // painterly light: soft-banded top-light, sky-coloured shade, warm rim
  float light = clamp(p.y * 2.0 + 0.5 + (n - 0.5) * 0.5, 0.0, 1.0);
  light = mix(light, floor(light * 4.0 + 0.5) / 4.0, 0.55);
  vec3 col = mix(uShade, uLight, light);
  col = mix(col, uRim, smoothstep(0.55, 0.35, d) * 0.35);
  // dry-brush streaks
  col += (vnoise(vec2(vUv.x * 40.0, vUv.y * 6.0 + vSeed)) - 0.5) * 0.05;
  gl_FragColor = vec4(col, a * uOpacity);
  #include <colorspace_fragment>
}`;

const WHITE = new Color("#ffffff");

export function Clouds({ count = 46, spanX = [-40, 300] as [number, number] }) {
  const ref = useRef<InstancedMesh>(null);
  const sky = useMemo(() => newSkyColors(), []);
  const geometry = useMemo(() => {
    const g = new PlaneGeometry(1, 1);
    const seeds = new Float32Array(count).map((_, i) => ((i * 0.6180339) % 1));
    g.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 1));
    return g;
  }, [count]);
  const material = useMemo(() => new ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, side: DoubleSide,
    uniforms: { uTime: { value: 0 }, uWind: { value: [0, 0] }, uLight: { value: new Color() }, uShade: { value: new Color() }, uRim: { value: new Color() }, uOpacity: { value: 1 } },
  }), []);

  useLayoutEffect(() => {
    const o = new Object3D();
    for (let i = 0; i < count; i++) {
      const r = (k: number) => ((Math.sin(i * 91.7 + k * 13.3) * 43758.5453) % 1 + 1) % 1;
      const layer = i % 3; // near, middle, far
      o.position.set(spanX[0] + ((i + r(1) * 0.9) / count) * (spanX[1] - spanX[0]), -10 + r(2) * 30 - layer * 6, -14 - layer * 50 - r(3) * 30);
      o.scale.setScalar(6 + layer * 7 + r(4) * 8);
      o.updateMatrix();
      ref.current!.setMatrixAt(i, o.matrix);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [count, spanX]);

  const wind = useRef({ x: 0, y: 0 });
  useFrame((state, dt) => {
    const { day, pointer } = useSky.getState();
    skyAt(day, sky);
    const u = material.uniforms;
    u.uTime!.value = state.clock.elapsedTime;
    // ease the wind towards the pointer so clouds drift, not snap
    wind.current.x += (pointer.x - wind.current.x) * Math.min(1, dt * 1.5);
    wind.current.y += (pointer.y - wind.current.y) * Math.min(1, dt * 1.5);
    u.uWind!.value = [wind.current.x, wind.current.y];
    (u.uLight!.value as Color).copy(sky.bottom).lerp(WHITE, 0.55);
    (u.uShade!.value as Color).copy(sky.mid).lerp(sky.top, 0.45);
    const night = Math.max(0, (day - 0.8) / 0.2);
    (u.uRim!.value as Color).copy(sky.glow).lerp(sky.top, night);
    if (night > 0) (u.uLight!.value as Color).lerp(sky.bottom, night * 0.7);
    u.uOpacity!.value = 1 - night * 0.7; // thinner, darker clouds at night
  });

  return <instancedMesh ref={ref} args={[geometry, material, count]} frustumCulled={false} />;
}
