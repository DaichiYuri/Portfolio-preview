import { Color, Vector3 } from "three";
import { PHASES, palettes, type Palette } from "@/lib/phases";

type SkyColors = { top: Color; mid: Color; bottom: Color; glow: Color };
const keyed = PHASES.map((p) => {
  const c: Palette = palettes[p];
  return { top: new Color(c.skyTop), mid: new Color(c.skyMid), bottom: new Color(c.skyBottom), glow: new Color(c.glow) };
});

/** Sky colours for a day value in [0, 1] (dawn … night), blended between the seven phases. Writes into `out`. */
export function skyAt(day: number, out: SkyColors): SkyColors {
  const f = Math.min(Math.max(day, 0), 1) * (keyed.length - 1);
  const i = Math.min(Math.floor(f), keyed.length - 2);
  const t = f - i;
  const a = keyed[i]!, b = keyed[i + 1]!;
  out.top.copy(a.top).lerp(b.top, t);
  out.mid.copy(a.mid).lerp(b.mid, t);
  out.bottom.copy(a.bottom).lerp(b.bottom, t);
  out.glow.copy(a.glow).lerp(b.glow, t);
  return out;
}

export const newSkyColors = (): SkyColors => ({ top: new Color(), mid: new Color(), bottom: new Color(), glow: new Color() });

/** Sun arc: rises at dawn, high at noon, sets after golden hour; below the horizon at night. */
export function sunDirection(day: number, out: Vector3): Vector3 {
  const a = (day * 1.18 - 0.04) * Math.PI; // 0 at the eastern horizon, PI at the western
  return out.set(Math.cos(a) * -0.9, Math.sin(a) * 0.75 + 0.02, -0.55).normalize();
}

/** 0 by day, 1 at full night. */
export const starAmount = (day: number) => Math.min(Math.max((day - 0.74) / 0.2, 0), 1);
