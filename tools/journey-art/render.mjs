/**
 * Regenerates the illustrated scenes of the cinematic journey (/journey).
 *
 *   node tools/journey-art/render.mjs          # all scenes
 *   node tools/journey-art/render.mjs table    # one scene (oasis, oasis-portrait, heritage, harvest, quality, table)
 *
 * Output: public/images/journey/*.webp. The art is drawn in code (SVG) and rasterised with `sharp`
 * (installed together with Next.js). Edit the scene files in ./scenes to change colours or composition.
 */
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { setSize } from "./lib.mjs";

const OUT = fileURLToPath(new URL("../../public/images/journey/", import.meta.url));
const PUBLIC = fileURLToPath(new URL("../../public/", import.meta.url));
const SCENES = ["oasis", "oasis-portrait", "heritage", "harvest", "quality", "table"];
const SITE_GROUPS = ["site"]; // hero, products and categories (see scenes/site.mjs)

async function save(name, markup, alpha) {
  const file = `${OUT}${name}.webp`;
  await sharp(Buffer.from(markup), { density: 72 })
    .webp({ quality: alpha ? 80 : 82, alphaQuality: 90 })
    .toFile(file);
  console.log(`${name}.webp  ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
}

const wanted = process.argv[2];
if (wanted && !SCENES.includes(wanted) && !SITE_GROUPS.includes(wanted)) {
  console.error(`Unknown scene "${wanted}". Choose one of: ${[...SCENES, ...SITE_GROUPS].join(", ")}`);
  process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });
for (const scene of SCENES) {
  if (wanted && wanted !== scene) continue;
  setSize(2400, 1350); // each scene module draws at import time; the portrait one sets its own size
  const mod = await import(`./scenes/${scene}.mjs`);
  if (mod.layers) {
    for (const [name, markup] of Object.entries(mod.layers)) await save(name, markup, true);
    // single-image version of the same scene (used by the scroll fly-through)
    await save(scene === "oasis-portrait" ? "oasis-m" : scene, mod.default, false);
  } else {
    await save(scene, mod.default, false);
  }
}

// Site-wide illustrations (homepage hero, product and category pictures).
if (!wanted || wanted === "site") {
  const { items } = await import("./scenes/site.mjs");
  for (const item of items) {
    setSize(item.w, item.h);
    const file = `${PUBLIC}${item.file}`;
    fs.mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
    await sharp(Buffer.from(await item.build()), { density: 72 }).webp({ quality: 82 }).toFile(file);
    console.log(`${item.file}  ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
  }
}
