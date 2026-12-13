// WCAG AA check for every time of day (src/lib/phases.ts is the source of truth).
// Text on panels: panel paper blended over each sky stop. Headings/eyebrows (ink) may sit straight on the sky.
// Rule: muted text is only ever used on a panel (it is not dark enough for the bare sky).
import { palettes, PHASES } from "../src/lib/phases.ts";

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const blend = (fg, bg, a) => fg.map((c, i) => c * a + bg[i] * (1 - a));

let fails = 0;
const rows = [];
for (const p of PHASES) {
  const c = palettes[p];
  const skies = [c.skyTop, c.skyMid, c.skyBottom].map(hex);
  const checks = [];
  for (const alpha of [0.8, 0.86]) for (const sky of skies) {
    const bg = blend(hex(c.paper), sky, alpha);
    checks.push(["ink on panel", ratio(hex(c.ink), bg), 4.5], ["muted on panel", ratio(hex(c.muted), bg), 4.5], ["accent link on panel", ratio(hex(c.accent), bg), 4.5]);
  }
  for (const sky of skies) checks.push(["ink on sky (eyebrow/heading)", ratio(hex(c.ink), sky), 4.5]);
  checks.push(["button text on accent", ratio(hex(c.accentInk), hex(c.accent)), 4.5]);
  const worst = {};
  for (const [name, r, need] of checks) if (!worst[name] || r < worst[name][0]) worst[name] = [r, need];
  for (const [name, [r, need]] of Object.entries(worst)) {
    const ok = r >= need; if (!ok) fails++;
    rows.push(`${ok ? "✓" : "✗"} ${p.padEnd(10)} ${name.padEnd(30)} ${r.toFixed(2)} (needs ${need})`);
  }
}
console.log(rows.join("\n"));
console.log(fails ? `\n${fails} contrast failure(s)` : "\nAll AA checks pass.");
process.exit(fails ? 1 : 0);
