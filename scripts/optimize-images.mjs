// Turns originals (not deployed) into web-ready WebP files (deployed):
//   content/art/originals/<file>   -> public/art/<id>.webp (1800px) + public/art/<id>-sm.webp (640px)
//   content/media/<name>.<ext>     -> public/media/<name>.webp (1600px)
// It also writes each image's width/height back into content/art/manifest.json and
// content/media/sizes.json, so pages reserve space and never shift (CLS).
import sharp from "sharp";
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, parse } from "node:path";

const RASTER = /\.(jpe?g|png|webp|tiff?|avif)$/i;
await mkdir("public/art", { recursive: true });
await mkdir("public/media", { recursive: true });

async function toWebp(src, dest, longEdge, quality = 80) {
  const info = await sharp(src).rotate()
    .resize({ width: longEdge, height: longEdge, fit: "inside", withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(dest);
  return { width: info.width, height: info.height };
}

// 1. Art
const manifestPath = "content/art/manifest.json";
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
for (const piece of manifest.pieces) {
  const src = join("content/art/originals", piece.source);
  if (!existsSync(src)) { console.warn(`! missing original for ${piece.id}: ${src}`); continue; }
  const { width, height } = await toWebp(src, join("public/art", `${piece.id}.webp`), 1800, 82);
  await toWebp(src, join("public/art", `${piece.id}-sm.webp`), 640, 78);
  Object.assign(piece, { file: `/art/${piece.id}.webp`, thumb: `/art/${piece.id}-sm.webp`, width, height });
  console.log(`art  ${piece.id} ${width}x${height}`);
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

// 2. Media used by projects, posts and stories
const sizes = {};
for (const name of (await readdir("content/media")).filter((n) => RASTER.test(n)).sort()) {
  const out = `${parse(name).name}.webp`;
  sizes[`/media/${out}`] = await toWebp(join("content/media", name), join("public/media", out), 1600, 80);
  console.log(`media ${out}`);
}
await writeFile("content/media/sizes.json", JSON.stringify(sizes, null, 2) + "\n");
