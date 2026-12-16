// بيسحب الصورة الرئيسية لكل مكان من موقعه الرسمي وبيحطها في public
// التشغيل (من أول المشروع):  node scripts/auto-images.mjs
// الصور الموجودة والسليمة مش بتتحمل تاني، والملفات الفاضية بتتبدل.

import fs from "fs";
import path from "path";

const SITES = {
  "la-petite-boulange": "https://lapetiteboulange.com/",
  "eleven-eleven": "https://www.eleven11eg.com/en",
  "delices": "https://delices1922.com/",
  "alexandria-national-museum": "https://egymonuments.gov.eg/en/museums/alexandria-national-museum",
  "branzino-alexandria": "https://branzino-eg.com/en/alexandria",
  "brew-and-chew-kafr-abdo": "https://brewandchew.net/",
  "mugs-estate": "https://mugsestate.com/",
  "mori-sushi-kafr-abdo": "https://mori-sushi.com/",
  "basilico-kafr-abdo": "https://basilicoeg.com/",
  "rubinos-sidi-gaber": "https://rubinos-eg.com/",
  "seekh-mashwy-gleem": "https://seekhmashwy.com/",
  "croissant-d-alexia-kafr-abdou": "https://www.croissantdalexia.com/en",
  "blinky-zezenia": "https://www.blinky.ws/",
  "maestro-burger-el-geish": "https://maestroburger.com.eg/",
  "poco-loco-the-walk": "https://www.poco-loco-egy.com/",
  "hola-cafe-sidi-beshr": "https://hola.mubarmijonline.com/en",
  "trianon": "https://www.trianon1905.com/",
  "talaat-patisserie": "https://talaatpatisserie.com/en/our-branches",
  "fluckiger-kafr-abdo": "https://www.fluckiger1930.com/",
  "crave-shatby": "http://craveegypt.com/",
  "renaissance-san-stefano": "https://rnscinemas.com/en/cinemas/san_stephano",
  "renaissance-semoha": "https://rnscinemas.com/en/cinemas/semoha",
  "kilo-kabab-san-stefano": "https://www.kilokabab.com/san-stefano-grand-plaza-mall-alexandria.html",
  "gelatopia-alexandria": "https://gelatopia.odoo.com"
};

const OUT_DIR = path.join(process.cwd(), "public");
fs.mkdirSync(OUT_DIR, { recursive: true });

const HEADERS = { "User-Agent": "Mozilla/5.0" };

function findOgImage(html) {
  const tags = html.match(/<meta[^>]+>/gi) || [];
  for (const tag of tags) {
    if (/(property|name)=["'](og:image|twitter:image)["']/i.test(tag)) {
      const m = tag.match(/content=["']([^"']+)["']/i);
      if (m) return m[1];
    }
  }
  return null;
}

let ok = 0;
let skipped = 0;
const failed = [];

for (const [id, site] of Object.entries(SITES)) {
  const file = path.join(OUT_DIR, `${id}.jpg`);

  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    console.log(`موجودة: ${id}`);
    skipped++;
    continue;
  }

  try {
    const page = await fetch(site, {
      headers: HEADERS,
      signal: AbortSignal.timeout(15000)
    });
    if (!page.ok) throw new Error(`الموقع رد HTTP ${page.status}`);

    const html = await page.text();
    const found = findOgImage(html);
    if (!found) throw new Error("الموقع مفيهوش صورة رئيسية");

    const imageUrl = new URL(found.replace(/&amp;/g, "&"), site).href;
    const img = await fetch(imageUrl, {
      headers: HEADERS,
      signal: AbortSignal.timeout(20000)
    });
    if (!img.ok) throw new Error(`الصورة رد HTTP ${img.status}`);
    if (!(img.headers.get("content-type") || "").startsWith("image/")) {
      throw new Error("اللينك مش صورة");
    }

    const buffer = Buffer.from(await img.arrayBuffer());
    if (buffer.length === 0) throw new Error("الصورة فاضية");

    fs.writeFileSync(file, buffer);
    console.log(`تم: ${id}`);
    ok++;
  } catch (err) {
    console.log(`فشل: ${id} (${err.message})`);
    failed.push(id);
  }
}

console.log(`\nاتحمل: ${ok} | موجودة: ${skipped} | فشل: ${failed.length}`);
if (failed.length) {
  console.log("الأماكن اللي لازم تحطي صورها بإيدك:");
  failed.forEach((id) => console.log(" - " + id + ".jpg"));
}