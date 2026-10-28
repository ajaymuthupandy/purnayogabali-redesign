// Shrinks public/images for deployment without changing how the site looks:
// photos become WebP at the same pixel size (max 2560px wide), and the 4501px
// logo master is scaled to 1600px (it is never shown larger than ~460px).
// AVIF photos are converted too: Vercel's image optimizer passes AVIF sources
// through unresized, while WebP sources get resized per screen like on localhost.
// Textures and pillar icons stay AVIF because CSS uses them directly.
// Usage: node scripts/optimize-images.mjs [--dry]
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
const dry = process.argv.includes("--dry");
const ROOT = path.resolve("public/images");
const KEEP = new Set(["brand/logo-320.png"]); // favicon, already small

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(ROOT);

let before = 0;
let after = 0;
const renamed = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const src = readFileSync(file);
  const meta = await sharp(src).metadata();
  before += src.length;
  const ext = path.extname(file).toLowerCase();

  let out = file;
  let buf = src;
  const cssOnly = rel.startsWith("textures/") || rel.startsWith("icons/");
  if (!KEEP.has(rel) && !cssOnly && /\.(jpe?g|png|avif)$/i.test(ext)) {
    out = file.replace(/\.(jpe?g|png|avif)$/i, ".webp");
    const width = rel === "brand/logo.avif" ? 1600 : 2560;
    buf = await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  }
  // Only keep a re-encoded file when it is smaller (or when the format had to change).
  if (out === file && buf.length >= src.length) buf = src;
  after += buf.length;

  const outRel = path.relative(ROOT, out).replace(/\\/g, "/");
  console.log(`${rel}\t${meta.width}x${meta.height}\t${Math.round(src.length / 1024)}KB -> ${outRel}\t${Math.round(buf.length / 1024)}KB`);
  if (dry) continue;
  if (buf !== src || out !== file) writeFileSync(out, buf);
  if (out !== file) {
    unlinkSync(file);
    renamed.push([`/images/${rel}`, `/images/${outRel}`]);
  }
}

console.log(`\n${files.length} files: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB${dry ? " (dry run)" : ""}`);
if (renamed.length) console.log(`RENAMED ${JSON.stringify(renamed)}`);
