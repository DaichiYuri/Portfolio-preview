// Screenshots every route at desktop (1440) and mobile (390), plus a mid-scroll
// shot of each time-of-day section on the home page. Logs console errors.
// Usage: npm run serve (in another shell) then: npm run shots -- [label]
import { chromium } from "@playwright/test";
import { mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const base = `http://localhost:${process.env.PORT ?? 4173}${process.env.NEXT_PUBLIC_BASE_PATH ?? "/Portfolio"}`;
const label = process.argv[2] ?? "latest";
const outDir = join("screenshots", label);
mkdirSync(outDir, { recursive: true });

// Every exported page = every index.html under out/
function routes(dir = "out", prefix = "/") {
  const found = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (name.startsWith("_") || name === "404") continue;
    if (statSync(p).isDirectory()) {
      if (existsSync(join(p, "index.html"))) found.push(`${prefix}${name}/`);
      found.push(...routes(p, `${prefix}${name}/`));
    }
  }
  return prefix === "/" ? ["/", ...found] : found;
}

const phases = ["dawn", "morning", "noon", "afternoon", "golden", "dusk", "night"];
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const problems = [];

for (const [vpName, viewport] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") problems.push(`[${vpName}] ${page.url()} console: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`[${vpName}] ${page.url()} pageerror: ${e.message}`));
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("googletagmanager")) problems.push(`[${vpName}] ${r.status()} ${r.url()}`); });

  for (const route of routes()) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(route === "/" ? 2500 : 400);
    const name = route === "/" ? "home" : route.replace(/^\/|\/$/g, "").replaceAll("/", "__");
    await page.screenshot({ path: join(outDir, `${vpName}-${name}.png`), fullPage: route !== "/" });
  }

  // Mid-scroll shot of each time of day on the home page (tier pinned: software GL would otherwise fall back).
  await page.goto(base + `/?sky=${process.env.SKY ?? "mid"}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.documentElement.classList.contains("webgl"), null, { timeout: 30000 }).catch(() => problems.push(`[${vpName}] WebGL stage never became ready`));
  for (const phase of phases) {
    const el = await page.$(`main section[data-phase="${phase}"]`);
    if (!el) continue;
    await el.evaluate((n) => window.scrollTo({ top: n.getBoundingClientRect().top + window.scrollY + n.clientHeight / 2 - window.innerHeight / 2, behavior: "instant" }));
    await page.waitForTimeout(2500);
    await page.screenshot({ path: join(outDir, `${vpName}-time-${phase}.png`) });
  }
  await ctx.close();
}
await browser.close();
console.log(`screenshots -> ${outDir}`);
console.log(problems.length ? `PROBLEMS (${problems.length}):\n` + [...new Set(problems)].join("\n") : "No console errors or failed requests.");
