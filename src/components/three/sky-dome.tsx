"use client";
import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { BackSide, Color, ShaderMaterial, Vector3 } from "three";
import { useSky } from "@/lib/store";
import { NOISE } from "./glsl";
import { newSkyColors, skyAt, starAmount, sunDirection } from "./sky-colors";

/**
 * Hand-painted sky: a three-stop gradient driven by the day value, horizontal brush
 * streaks (stretched fbm), a soft sun or moon, and stars that come out at night.
 */
const vertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // always at the far plane
}`;

const fragment = /* glsl */ `
uniform vec3 uTop, uMid, uBottom, uGlow, uSun;
uniform float uTime, uStars;
varying vec3 vDir;
${NOISE}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  // brush streaks: long horizontal strokes that wobble slightly
  float az = atan(d.z, d.x);
  float streak = fbm(vec2(az * 3.0 + uTime * 0.004, h * 18.0 + fbm(vec2(az * 6.0, h * 4.0)) * 2.0));
  float t = clamp(h * 1.6 + 0.35 + (streak - 0.5) * 0.12, 0.0, 1.0);
  vec3 col = t < 0.5 ? mix(uBottom, uMid, t * 2.0) : mix(uMid, uTop, (t - 0.5) * 2.0);
  col += (streak - 0.5) * 0.05;

  // sun (or moon at night): soft disc + broad painted halo
  float s = max(dot(d, normalize(uSun)), 0.0);
  vec3 light = mix(uGlow * 1.15, vec3(0.93, 0.95, 1.0), uStars); // sun by day, pale moon by night
  float disc = smoothstep(0.9988, 0.9993, s);
  col = mix(col, light, disc);
  col += uGlow * pow(s, 18.0) * 0.26 * (1.0 - uStars);
  col += vec3(0.55, 0.62, 0.9) * pow(s, 60.0) * 0.18 * uStars;

  // stars
  if (uStars > 0.0 && h > -0.05) {
    vec2 g = vec2(az * 34.0, h * 52.0);
    vec2 cell = floor(g);
    float r = hash12(cell);
    vec2 c = fract(g) - 0.5 - (vec2(hash12(cell + 3.1), hash12(cell + 7.7)) - 0.5) * 0.5;
    float size = 0.07 + 0.08 * hash12(cell + 1.3);
    float star = smoothstep(size, size * 0.3, length(c)) * step(0.93, r);
    float tw = 0.65 + 0.35 * sin(uTime * (1.0 + r * 3.0) + r * 40.0);
    col = mix(col, vec3(1.0, 0.95, 0.85), clamp(star * tw * uStars * 1.4, 0.0, 1.0));
  }
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

const MOON = new Vector3(0.5, 0.45, -0.75).normalize();

export function SkyDome() {
  const sky = useMemo(() => newSkyColors(), []);
  const sun = useMemo(() => new Vector3(), []);
  const material = useMemo(() => new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    side: BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new Color() }, uMid: { value: new Color() }, uBottom: { value: new Color() }, uGlow: { value: new Color() },
      uSun: { value: new Vector3() }, uTime: { value: 0 }, uStars: { value: 0 },
    },
  }), []);

  useFrame((state) => {
    const { day } = useSky.getState();
    skyAt(day, sky);
    const u = material.uniforms;
    u.uTop!.value.copy(sky.top); u.uMid!.value.copy(sky.mid); u.uBottom!.value.copy(sky.bottom); u.uGlow!.value.copy(sky.glow);
    const stars = starAmount(day);
    // At night the "sun" becomes a moon, parked high in the east.
    sunDirection(day, sun);
    if (stars > 0) sun.lerp(MOON, stars);
    u.uSun!.value.copy(sun);
    u.uStars!.value = stars;
    u.uTime!.value = state.clock.elapsedTime;
  });

  return (
    <mesh material={material} frustumCulled={false} renderOrder={-1}>
      <sphereGeometry args={[900, 48, 24]} />
    </mesh>
  );
}
