// Downloads the original full-size assets from purnayogabali.com into public/images
// and prints their pixel sizes. Run once: node scripts/fetch-assets.mjs
import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE = "https://www.purnayogabali.com/wp-content/uploads/";
const OUT = path.resolve("public/images");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36";

// [folder, file name in public/images, source path under uploads/]
const assets = [
  ["brand", "logo.avif", "2023/09/Logo-with-Curved-Text-1.avif"],

  ["textures", "paper-a.avif", "2023/09/overlay_2_2.avif"],
  ["textures", "paper-b.avif", "2023/09/overlay_1_2.avif"],
  ["textures", "paper-c.avif", "2023/09/overlay_Artboard-4_4.avif"],
  ["textures", "paper-d.avif", "2023/09/overlay_Artboard-4_5.avif"],
  ["textures", "paper-e.avif", "2023/09/overlay_Artboard-4_6.avif"],
  ["textures", "paper-f.avif", "2023/09/overlay_Artboard-6_8.avif"],
  ["textures", "paper-g.avif", "2023/09/testtt.avif"],

  ["icons", "pillar-1.avif", "2023/09/icon_1.avif"],
  ["icons", "pillar-2.avif", "2023/09/icon_2.avif"],
  ["icons", "pillar-3.avif", "2023/09/icon_3.avif"],
  ["icons", "pillar-4.avif", "2023/09/icon_4.avif"],

  ["hero", "hero.avif", "2023/09/DSC08326-copy-4-scaled.avif"],

  ["about", "practice.avif", "2023/10/%C2%A9AnoukGarcia_BES_2016_-89.avif"],
  ["about", "garden.avif", "2023/10/IMG_2190-3.avif"],
  ["about", "founders-together.avif", "2023/10/about-us-purna-yoga-bali-photo.avif"],
  ["about", "lifestyle.avif", "2023/10/IMG_6972-2-scaled.avif"],
  ["about", "group-a.avif", "2023/09/5E8DFE2F-014A-4C45-A000-402F94ED0FBE-3.avif"],
  ["about", "group-b.avif", "2023/09/7BBD3DE7-D089-49DA-B79C-4D6B08D4B035-3.avif"],
  ["about", "teaching.avif", "2023/10/IMG_2092.avif"],

  ["courses", "retreat.jpg", "2025/11/2-Copy-of-DJI_0193.jpg"],
  ["courses", "ttc.jpg", "2025/01/DSC03927-scaled.jpg"],
  ["courses", "ayurveda.jpg", "2025/05/IMG_4915.jpg"],

  ["founders", "rohil.avif", "2023/10/IMG_2686-scaled.avif"],
  ["founders", "ewelina.avif", "2023/10/JPEG-image-77A3D1FEBC01-1-scaled.avif"],

  ["stories", "angelina.jpg", "2023/11/b3f22612-424a-4f07-89a6-bc65e45d8376.jpg"],
  ["stories", "lindsay.jpg", "2023/11/IMG_4782-e1700895202766.jpg"],
  ["stories", "gal.jpg", "2023/11/IMG_4785-e1700897228138.jpg"],
  ["stories", "julia.jpg", "2023/11/IMG_4780.jpg"],
  ["stories", "maike.jpg", "2023/11/IMG_4779.jpg"],
  ["stories", "olga.jpg", "2023/10/Screenshot-2023-10-17-at-2.02.28-PM.png"],
  ["stories", "yiying.jpg", "2023/11/IMG_4778.jpg"],
  ["stories", "sherry.jpg", "2023/11/IMG_4783.jpg"],
  ["stories", "kasia.jpg", "2023/12/PHOTO-2023-11-06-15-07-44-e1701842772480.jpg"],

  ["gallery", "g-eco-guru.avif", "2023/09/EcoStayBali_Guru-4.avif"],
  ["gallery", "g-4792.avif", "2023/09/IMG_4792.avif"],
  ["gallery", "g-4794.avif", "2023/09/IMG_4794-2-e1673495333964.avif"],
  ["gallery", "g-java.avif", "2023/09/Java-exterior.avif"],
  ["gallery", "g-anouk-136.avif", "2023/09/%C2%A9AnoukGarcia_BES_2016_-136.avif"],
  ["gallery", "g-dji-0289.avif", "2023/10/DJI_0289-copy-scaled.avif"],
  ["gallery", "g-dsc03720.avif", "2023/10/DSC03720-copy-e1713514436611.avif"],
  ["gallery", "g-dsc03763.jpg", "2023/10/DSC03763-copy.jpg"],
  ["gallery", "g-dsc03772.avif", "2023/10/DSC03772-copy.avif"],
  ["gallery", "g-dsc03775.avif", "2023/10/DSC03775-copy.avif"],
  ["gallery", "g-dsc03808.avif", "2023/10/DSC03808-copy-scaled.avif"],
  ["gallery", "g-dsc03810.avif", "2023/10/DSC03810-copy-e1701850066963.avif"],
  ["gallery", "g-dsc03826.avif", "2023/10/DSC03826-copy-scaled.avif"],
  ["gallery", "g-dsc03830.avif", "2023/10/DSC03830-copy.avif"],
  ["gallery", "g-dsc03833.avif", "2023/10/DSC03833-copy.avif"],
  ["gallery", "g-dsc03862.avif", "2023/10/DSC03862-copy.avif"],
  ["gallery", "g-dsc03896.avif", "2023/10/DSC03896-copy.avif"],
  ["gallery", "g-dsc03947.avif", "2023/10/DSC03947-copy.avif"],
  ["gallery", "g-dsc03987.avif", "2023/10/DSC03987-copy-1.avif"],
  ["gallery", "g-dsc03993.avif", "2023/10/DSC03993-copy.avif"],
  ["gallery", "g-dsc04039.avif", "2023/10/DSC04039-copy.avif"],
  ["gallery", "g-dsc04078.avif", "2023/10/DSC04078-copy.avif"],
  ["gallery", "g-dsc08260.jpg", "2023/10/DSC08260-copy-e1713515366314.jpg"],
  ["gallery", "g-dsc08274.jpg", "2023/10/DSC08274-copy.jpg"],
  ["gallery", "g-dsc08285.avif", "2023/10/DSC08285-copy-3.avif"],
  ["gallery", "g-dsc08307.avif", "2023/10/DSC08307-copy-2-2-scaled.avif"],
  ["gallery", "g-dsc08310.avif", "2023/10/DSC08310-copy-scaled.avif"],
  ["gallery", "g-e0d9.jpg", "2023/10/E0D9F8C9-7966-4983-B863-15989AC1E792.jpg"],
  ["gallery", "g-0111.avif", "2023/10/IMG_0111-e1701943667120.avif"],
  ["gallery", "g-1821.jpg", "2023/10/IMG_1821-1.jpg"],
  ["gallery", "g-8941.jpg", "2023/10/IMG_8941.jpg"],
  ["gallery", "g-8948.avif", "2023/10/IMG_8948.avif"],
  ["gallery", "g-9070.jpg", "2023/10/IMG_9070.jpg"],
  ["gallery", "g-9300.jpg", "2023/10/IMG_9300.jpg"],
  ["gallery", "g-9384.jpg", "2023/10/IMG_9384.jpg"],
  ["gallery", "g-rio02801.avif", "2023/10/RIO02801-scaled.avif"],
  ["gallery", "g-dsc03967.jpg", "2025/01/DSC03967-scaled.jpg"],
  ["gallery", "g-dsc03982.jpg", "2025/01/DSC03982-scaled.jpg"],
  ["gallery", "g-dsc04387.jpg", "2025/01/DSC04387-scaled.jpg"],
  ["gallery", "g-1044.jpg", "2025/06/IMG_1044-2-e1750563720894.jpg"],
];

const rows = [];
for (const [folder, name, src] of assets) {
  const dir = path.join(OUT, folder);
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, name);
  try {
    const res = await fetch(BASE + src, {
      headers: { "User-Agent": UA, Referer: "https://www.purnayogabali.com/" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let buf = Buffer.from(await res.arrayBuffer());
    // Photos published as PNG screenshots are stored as JPG to keep the weight down.
    if (src.endsWith(".png") && name.endsWith(".jpg")) {
      buf = await sharp(buf).flatten({ background: "#ffffff" }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
    }
    await writeFile(file, buf);
    const meta = await sharp(buf).metadata();
    const kb = Math.round((await stat(file)).size / 1024);
    rows.push(`${folder}/${name}\t${meta.width}x${meta.height}\t${kb}KB`);
  } catch (err) {
    rows.push(`${folder}/${name}\tFAILED ${err.message}`);
  }
}

// Header/footer logo: a 2x PNG fallback next to the original AVIF.
await sharp(path.join(OUT, "brand/logo.avif"))
  .resize(320, 320, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(OUT, "brand/logo-320.png"));

console.log(rows.join("\n"));
