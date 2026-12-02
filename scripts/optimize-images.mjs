// Converts the generated source art to WebP for smaller payloads.
// Run with: node scripts/optimize-images.mjs
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const targets = [
  ["public/backgrounds", 1600],
  ["public/avatar", 1000],
  ["public/projects", 1400],
];

for (const [dir, width] of targets) {
  let files = [];
  try {
    files = await readdir(dir);
  } catch {
    continue;
  }

  for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const input = path.join(dir, file);
    const output = path.join(dir, file.replace(/\.(jpe?g|png)$/i, ".webp"));
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(output);
    const [a, b] = await Promise.all([stat(input), stat(output)]);
    console.log(
      `${input} -> ${output} (${Math.round(a.size / 1024)}kb -> ${Math.round(b.size / 1024)}kb)`,
    );
  }
}
