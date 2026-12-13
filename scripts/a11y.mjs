// axe-core audit of every exported route (WCAG 2.1 A/AA). Usage: npm run serve, then npm run a11y
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const base = `http://localhost:${process.env.PORT ?? 4173}${process.env.NEXT_PUBLIC_BASE_PATH ?? "/Portfolio"}`;
function routes(dir = "out", prefix = "/") {
  const r = prefix === "/" ? ["/"] : [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (n.startsWith("_") || n === "404" || !statSync(p).isDirectory()) continue;
    if (existsSync(join(p, "index.html"))) r.push(`${prefix}${n}/`);
    r.push(...routes(p, `${prefix}${n}/`).filter((x) => x !== "/"));
  }
  return r;
}
const skip = new Set(["/blogs/", "/blog/mastering-backend/"]); // redirect stubs
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
let total = 0;
for (const route of routes().filter((r) => !skip.has(r))) {
  await page.goto(base + route + (route === "/" ? "?sky=mid" : ""), { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelectorAll(".reveal").forEach((e) => e.classList.add("is-in")));
  await page.waitForTimeout(800);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  total += violations.length;
  console.log(`${violations.length ? "✗" : "✓"} ${route}`);
  for (const v of violations) console.log(`   [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0]?.target.join(" ")} ${v.nodes[0]?.any[0]?.message ?? ""}`.slice(0, 400));
}
await browser.close();
console.log(total ? `\n${total} violation type(s)` : "\nNo axe violations.");
process.exit(total ? 1 : 0);
