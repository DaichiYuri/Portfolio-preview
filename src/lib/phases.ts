// Time-of-day palettes: the one source for CSS tokens (see PhaseStyles) and the 3D sky.
// Every text colour is checked against its panel by `npm run contrast` (WCAG AA).

export const PHASES = ["dawn", "morning", "noon", "afternoon", "golden", "dusk", "night"] as const;
export type Phase = (typeof PHASES)[number];

export type Palette = {
  skyTop: string; skyMid: string; skyBottom: string; // painted sky gradient
  paper: string;  // panel colour behind text
  ink: string; muted: string; // body text
  accent: string; accentInk: string; // links, buttons and text on buttons
  glow: string;   // lanterns, sun or moon
};

export const palettes: Record<Phase, Palette> = {
  dawn:      { skyTop: "#b7a3d8", skyMid: "#f0bcc0", skyBottom: "#ffd8b5", paper: "#fff6ee", ink: "#2b1d33", muted: "#5a4560", accent: "#9c355c", accentInk: "#ffffff", glow: "#ffe2b0" },
  morning:   { skyTop: "#94c1e6", skyMid: "#cde1ee", skyBottom: "#fbeedd", paper: "#fffaf2", ink: "#1d2935", muted: "#475768", accent: "#1f5d8c", accentInk: "#ffffff", glow: "#fff4d6" },
  noon:      { skyTop: "#5ea6df", skyMid: "#a7d1ef", skyBottom: "#f4ecd8", paper: "#fffdf7", ink: "#142233", muted: "#3f5166", accent: "#1b5790", accentInk: "#ffffff", glow: "#ffd27a" },
  afternoon: { skyTop: "#77b2d6", skyMid: "#bad7e0", skyBottom: "#f4dcae", paper: "#fff8ea", ink: "#2a2216", muted: "#594b38", accent: "#86490a", accentInk: "#ffffff", glow: "#ffc76e" },
  golden:    { skyTop: "#e7a159", skyMid: "#f1c07c", skyBottom: "#e2765a", paper: "#fff4e2", ink: "#2a180b", muted: "#5a3e2a", accent: "#963416", accentInk: "#ffffff", glow: "#ffb45e" },
  dusk:      { skyTop: "#3a2e62", skyMid: "#785891", skyBottom: "#94546a", paper: "#241c3a", ink: "#f7efe8", muted: "#d3c6dc", accent: "#ffb870", accentInk: "#241c3a", glow: "#ffb870" },
  night:     { skyTop: "#070b22", skyMid: "#101740", skyBottom: "#1f2756", paper: "#12183a", ink: "#eef0ff", muted: "#b9c0e8", accent: "#ffc06b", accentInk: "#12183a", glow: "#ffc06b" },
};

/** Panel opacity over the sky; the contrast check blends paper over each sky stop with this alpha. */
export const PANEL_ALPHA = 0.86;

export function phaseCss(): string {
  return PHASES.map((p) => {
    const c = palettes[p];
    return `[data-phase="${p}"]{--sky-top:${c.skyTop};--sky-mid:${c.skyMid};--sky-bottom:${c.skyBottom};--paper:${c.paper};--ink:${c.ink};--muted:${c.muted};--accent:${c.accent};--accent-ink:${c.accentInk};--glow:${c.glow};color:var(--ink)}`;
  }).join("");
}
