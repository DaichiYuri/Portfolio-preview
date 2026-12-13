// Renders 1200x630 Open Graph cards (painted dawn + Fraunces title) to public/og/.
// Run after adding content: node scripts/og-images.mjs
import { chromium } from "@playwright/test";
import matter from "gray-matter";
import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const bg = "data:image/png;base64," + readFileSync("content/og-bg.png").toString("base64");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const cards = [{ out: "default", kicker: "DaichiYuri · Software Engineer", title: "Mahipal Rajpurohit", sub: "Backend in Java/Spring Boot · AI agents & MCP in Python · painter & storyteller" }];
for (const [dir, kicker] of [["projects", "Project"], ["blog", "Blog"], ["pulps", "Pulps · fiction"]]) {
  for (const f of readdirSync(join("content", dir)).filter((n) => n.endsWith(".mdx"))) {
    const { data } = matter(readFileSync(join("content", dir, f), "utf8"));
    cards.push({ out: `${dir}/${f.replace(/\.mdx$/, "")}`, kicker: data.context ? `${kicker} · ${data.context}` : kicker, title: data.title, sub: data.summary });
  }
}

const html = (c) => `<!doctype html><html><head>
<link rel="preconnect" href="https://fonts.gstatic.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500,60&family=Instrument+Sans:wght@500;600&display=block" rel="stylesheet">
<style>
  body{margin:0;width:1200px;height:630px;background:url(${bg}) center/cover;font-family:"Instrument Sans",sans-serif;color:#2b1d33}
  .card{position:absolute;left:64px;top:64px;bottom:64px;width:640px;display:flex;flex-direction:column;justify-content:flex-end}
  .k{font-weight:600;letter-spacing:.16em;text-transform:uppercase;font-size:20px;color:#5a4560}
  h1{font-family:Fraunces,serif;font-weight:500;font-variation-settings:"SOFT" 60;font-size:${c.title.length > 34 ? 58 : 76}px;line-height:1.02;margin:16px 0 18px;letter-spacing:-.015em}
  p{font-size:26px;line-height:1.35;margin:0;color:#3e2c47;max-width:600px}
  .f{position:absolute;right:56px;bottom:48px;font-size:20px;font-weight:600;color:#2b1d33;background:rgba(255,246,238,.8);padding:8px 16px;border-radius:12px}
</style></head><body><div class="card"><div class="k">${esc(c.kicker)}</div><h1>${esc(c.title)}</h1><p>${esc(c.sub ?? "")}</p></div><div class="f">daichiyuri.github.io/Portfolio</div></body></html>`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  mkdirSync(join("public/og", c.out, ".."), { recursive: true });
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${c.out}.jpg`, type: "jpeg", quality: 84 });
}
await browser.close();
console.log(`${cards.length} OG cards -> public/og/`);
