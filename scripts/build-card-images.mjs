import { mkdir, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";

// Only catalog cards use these small copies. Detail, print and download URLs stay intact.
const pending = [];
for (const folder of ["coloring-pages", "products", "themes"]) {
  for (const path of await readdir(join("public", folder), { recursive: true })) {
    if (/\.(png|webp|jpe?g|jfif)$/i.test(path)) pending.push(join(folder, path));
  }
}
console.log(`Building ${pending.length} card previews`);
async function worker() {
  while (pending.length) {
    const path = pending.pop();
    const target = join("public", "card-previews", path + ".webp");
    await mkdir(dirname(target), { recursive: true });
    await sharp(join("public", path)).rotate()
      .resize(480, 640, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 1 }).toFile(target);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
