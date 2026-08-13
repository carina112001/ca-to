import sharp from "sharp";
import { readFileSync } from "node:fs";
import path from "node:path";

const iconsDir = path.join(process.cwd(), "public", "icons");
const svg = readFileSync(path.join(iconsDir, "icon.svg"));

const sizes = [192, 512];

for (const size of sizes) {
  const outPath = path.join(iconsDir, `icon-${size}.png`);
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(outPath);
  console.log(`Generated ${outPath}`);
}
