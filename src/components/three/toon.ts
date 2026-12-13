import { BackSide, DataTexture, MeshBasicMaterial, MeshToonMaterial, NearestFilter, RedFormat, type ColorRepresentation } from "three";

/** A 4-step gradient map: hard cel bands instead of smooth lighting. */
function gradientMap() {
  const tex = new DataTexture(new Uint8Array([70, 140, 200, 255]), 4, 1, RedFormat);
  tex.minFilter = tex.magFilter = NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}
const ramp = gradientMap();

export const toon = (color: ColorRepresentation) => new MeshToonMaterial({ color, gradientMap: ramp });

/** Inverted-hull outline: draw the back faces of a slightly larger copy in a dark ink. */
export const outlineMaterial = new MeshBasicMaterial({ color: "#2b2136", side: BackSide, transparent: true, opacity: 0.55 });
