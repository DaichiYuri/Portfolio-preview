// Renders the static painted hero from the live 3D scene at dawn (DOM hidden), for:
//   - the no-WebGL / reduced-motion / low-tier fallback  (public/hero/dawn-*.webp)
//   - the Open Graph card background                     (content/og-bg.png, not deployed)
// Usage: npm run build && npm run serve (other shell) && node scripts/render-hero.mjs
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const base = `http://localhost:${process.env.PORT ?? 4173}${process.env.NEXT_PUBLIC_BASE_PATH ?? "/Portfolio"}`;
mkdirSync("public/hero", { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

async function shoot(width, height, out) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`${base}/?sky=high`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.documentElement.classList.contains("webgl"), null, { timeout: 60000 });
  await page.addStyleTag({ content: "main > section, header, footer, body::after { visibility: hidden !important; } body::after { display:none }" });
  await page.waitForTimeout(4000); // let the camera settle and the wind animate
  const png = await page.screenshot();
  await page.close();
  return sharp(png).toFile(out.replace(/\.webp$/, ".png")).then(() => png);
}

const wide = await shoot(1600, 1000, "public/hero/dawn-wide.png");
const tall = await shoot(780, 1688, "public/hero/dawn-tall.png"); // phone aspect (390x844 @2x)
await sharp(wide).webp({ quality: 72 }).toFile("public/hero/dawn-wide.webp");
await sharp(wide).resize(1000).webp({ quality: 70 }).toFile("public/hero/dawn-wide-1000.webp");
await sharp(tall).webp({ quality: 70 }).toFile("public/hero/dawn-tall.webp");
await sharp(wide).resize(1200, 630, { fit: "cover", position: "right" }).png().toFile("content/og-bg.png");
await browser.close();
console.log("hero renders written to public/hero/");
