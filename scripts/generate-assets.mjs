// Generates the site's own procedural assets (run once; outputs are committed):
//   public/textures/paper.webp - tileable paper/canvas grain for the overlay
//   public/fonts/daichi.woff2  - two-glyph (大地) subset of Noto Serif JP (OFL) for the dawn accent
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

await mkdir("public/textures", { recursive: true });
await mkdir("public/fonts", { recursive: true });

// Paper grain: white noise + a little fibre, blurred. Wrapped so it tiles seamlessly.
const S = 256;
const px = new Uint8Array(S * S);
let seed = 1337;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
for (let i = 0; i < px.length; i++) px[i] = 118 + rand() * 20;
for (let f = 0; f < 900; f++) { // short fibres
  let x = rand() * S, y = rand() * S; const a = rand() * Math.PI, len = 6 + rand() * 18, v = rand() < 0.5 ? -26 : 26;
  for (let t = 0; t < len; t++) { const i = ((Math.round(y) % S + S) % S) * S + ((Math.round(x) % S + S) % S); px[i] = Math.max(0, Math.min(255, px[i] + v)); x += Math.cos(a); y += Math.sin(a); }
}
const tiled = Buffer.alloc(S * 3 * S * 3);
for (let ty = 0; ty < 3; ty++) for (let tx = 0; tx < 3; tx++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++)
  tiled[(ty * S + y) * S * 3 + tx * S + x] = px[y * S + x];
await sharp(tiled, { raw: { width: S * 3, height: S * 3, channels: 1 } })
  .blur(0.6).extract({ left: S, top: S, width: S, height: S })
  .webp({ quality: 70 }).toFile("public/textures/paper.webp");

const css = await (await fetch("https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600&text=" + encodeURIComponent("大地"),
  { headers: { "user-agent": "Mozilla/5.0 Chrome/140" } })).text();
const url = css.match(/url\((https:[^)]+)\)/)?.[1];
if (!url) throw new Error("font subset URL not found");
await writeFile("public/fonts/daichi.woff2", Buffer.from(await (await fetch(url)).arrayBuffer()));
console.log("ok");
