import { Effect, EffectAttribute } from "postprocessing";
import { Uniform } from "three";

/**
 * Painterly post-process: a 4-sector Kuwahara filter. For each pixel it looks at four
 * overlapping square regions and keeps the mean colour of the least-varied one, which
 * flattens texture into brush-like patches while keeping edges crisp.
 * A slow noise wobble on the sample grid breaks up the blockiness so it reads as strokes.
 * Cost is (radius+1)^2 * 4 taps, so the radius is set by the quality tier (3 high, 2 mid).
 */
const fragment = /* glsl */ `
uniform int radius;
uniform float wobble;

float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec2 jitter = (vec2(h(floor(uv * resolution / 6.0)), h(floor(uv * resolution / 6.0) + 7.0)) - 0.5) * wobble * texelSize;
  vec3 m[4]; vec3 s[4];
  for (int k = 0; k < 4; k++) { m[k] = vec3(0.0); s[k] = vec3(0.0); }
  float n = float((radius + 1) * (radius + 1));
  for (int j = 0; j <= radius; j++) {
    for (int i = 0; i <= radius; i++) {
      vec2 o = vec2(float(i), float(j)) * texelSize;
      vec3 c0 = texture2D(inputBuffer, uv + jitter + vec2(-o.x, -o.y)).rgb;
      vec3 c1 = texture2D(inputBuffer, uv + jitter + vec2( o.x, -o.y)).rgb;
      vec3 c2 = texture2D(inputBuffer, uv + jitter + vec2(-o.x,  o.y)).rgb;
      vec3 c3 = texture2D(inputBuffer, uv + jitter + vec2( o.x,  o.y)).rgb;
      m[0] += c0; s[0] += c0 * c0;
      m[1] += c1; s[1] += c1 * c1;
      m[2] += c2; s[2] += c2 * c2;
      m[3] += c3; s[3] += c3 * c3;
    }
  }
  float best = 1e9; vec3 col = inputColor.rgb;
  for (int k = 0; k < 4; k++) {
    vec3 mean = m[k] / n;
    vec3 v = abs(s[k] / n - mean * mean);
    float sigma = v.r + v.g + v.b;
    if (sigma < best) { best = sigma; col = mean; }
  }
  outputColor = vec4(col, inputColor.a);
}
`;

export class KuwaharaEffect extends Effect {
  constructor({ radius = 3, wobble = 1.5 } = {}) {
    super("KuwaharaEffect", fragment, {
      attributes: EffectAttribute.CONVOLUTION,
      uniforms: new Map<string, Uniform>([["radius", new Uniform(radius)], ["wobble", new Uniform(wobble)]]),
    });
  }
  set radius(r: number) { this.uniforms.get("radius")!.value = r; }
}
