import { CatmullRomCurve3, Vector3 } from "three";

/**
 * World layout: one anchor per time of day, strung along +x like pages of an atlas.
 * Set pieces sit at their anchor; the camera glides between viewpoints as `day` goes 0 → 1.
 */
export const STEP = 42;
export const ANCHORS = Array.from({ length: 7 }, (_, k) => new Vector3(k * STEP, Math.sin(k * 1.3) * 3, 0));
export const anchor = (k: number) => ANCHORS[k]!.clone();

/** Desktop: set pieces sit right of centre (text is on the left). Portrait: pieces sit high (text is low). */
export function buildPath(portrait: boolean) {
  const pos: Vector3[] = [];
  const look: Vector3[] = [];
  ANCHORS.forEach((a, k) => {
    const night = k === 6;
    if (portrait) {
      pos.push(a.clone().add(new Vector3(-3, -1, 70)));
      look.push(a.clone().add(night ? new Vector3(0, 16, -12) : new Vector3(-8, -20, 0)));
    } else {
      pos.push(a.clone().add(new Vector3(-13, 2, 32)));
      look.push(a.clone().add(night ? new Vector3(-6, 14, -12) : new Vector3(-9, -0.5, 0)));
    }
  });
  return { pos: new CatmullRomCurve3(pos, false, "centripetal"), look: new CatmullRomCurve3(look, false, "centripetal") };
}
