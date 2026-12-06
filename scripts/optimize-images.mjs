// Converts the original photos in assets/images-original/ into small WebP files
// in public/images/. Originals stay out of public/ so they are never deployed.
// Run with: npm run images
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets/images-original";
const OUT = "public/images";

// [source file, output name, max width]
const jobs = [
  ["ปกร้าน.jpg", "logo", 256],
  ["ห้องพักภายในพร้อมอุปกรณ์เทคโนโลยี.jpg", "hero", 1600],
  ["Panasonic.jpg", "brand-panasonic", 600],
  ["DAIKIN1.jpg", "brand-daikin", 600],
  ["Mitsubishi Electric1.jpg", "brand-mitsubishi", 600],
  ["TCL.jpg", "brand-tcl", 600],
  ["Samsung.jpg", "brand-samsung", 600],
  ["Haier.jpg", "brand-haier", 600],
  ["Carrier.jpg", "brand-carrier", 600],
  ["Saijo Denki .jpg", "brand-saijo-denki", 600],
  ["ติดตั้งแอร์1.jpg", "work-ac-install", 1200],
  ["งานล้างแอร์.jpg", "work-ac-cleaning", 1200],
  ["ติดตั้งกล้องวงจรปิด2.jpg", "work-cctv", 1200],
  ["งานเดินไฟฟ้าภายในบ้าน1.jpg", "work-electrical", 1200],
];

await mkdir(OUT, { recursive: true });

for (const [file, name, width] of jobs) {
  const input = path.join(SRC, file);
  const info = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(OUT, `${name}.webp`));
  console.log(`${name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

// Social share preview (Facebook / LINE) must be JPEG or PNG, 1200x630.
await sharp(path.join(SRC, "ห้องพักภายในพร้อมอุปกรณ์เทคโนโลยี.jpg"))
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(OUT, "og.jpg"));
console.log("og.jpg  1200x630");

// Browser tab icon (Next.js picks up app/icon.png automatically).
await sharp(path.join(SRC, "ปกร้าน.jpg")).resize(64, 64).png().toFile("app/icon.png");
console.log("app/icon.png  64x64");
