// Serves ./out under the same base path GitHub Pages uses, with Pages-like rules:
// "/x" -> 301 "/x/", "/x/" -> "/x/index.html", unknown -> 404.html.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Portfolio";
const port = Number(process.env.PORT ?? 4173);
const root = join(process.cwd(), "out");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2",
  ".txt": "text/plain", ".xml": "application/xml", ".pdf": "application/pdf", ".ico": "image/x-icon",
  ".ktx2": "image/ktx2", ".glb": "model/gltf-binary",
};

async function isFile(p) { try { return (await stat(p)).isFile(); } catch { return false; } }
async function isDir(p) { try { return (await stat(p)).isDirectory(); } catch { return false; } }

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://x");
  if (url.pathname === "/" ) { res.writeHead(302, { location: base + "/" }); return res.end(); }
  if (!url.pathname.startsWith(base)) { res.writeHead(404); return res.end("outside base path"); }
  const rel = normalize(decodeURIComponent(url.pathname.slice(base.length))).replace(/^(\.\.[/\\])+/, "");
  let file = join(root, rel);
  if (await isDir(file)) {
    if (!url.pathname.endsWith("/")) { res.writeHead(301, { location: url.pathname + "/" }); return res.end(); }
    file = join(file, "index.html");
  } else if (!(await isFile(file)) && (await isFile(file + ".html"))) {
    file = file + ".html";
  }
  if (!(await isFile(file))) {
    res.writeHead(404, { "content-type": types[".html"] });
    return res.end(await readFile(join(root, "404.html")).catch(() => "404"));
  }
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(await readFile(file));
}).listen(port, () => console.log(`serving out/ at http://localhost:${port}${base}/`));
