#!/usr/bin/env node
/**
 * Generates raster icons from src/app/icon.svg. Run with `npm run assets`.
 *
 *  Icons (always) — from src/app/icon.svg
 *    src/app/favicon.ico            16/32/48 px
 *    src/app/apple-icon.png         180 px, full-bleed (iOS rounds the corners)
 *    public/icons/icon-192.png      PWA / Android home screen
 *    public/icons/icon-512.png
 *    public/icons/icon-maskable-512.png
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const p = (...parts) => path.join(root, ...parts);

const BG = "#0B0D10";

/** Inner glyph of icon.svg (64×64 grid) — keep in sync with src/app/icon.svg. */
const GLYPH = `
  <rect x="17" y="17" width="27" height="6.5" rx="1.5" fill="#F5F5F5"/>
  <rect x="27.25" y="17" width="6.5" height="30" rx="1.5" fill="#F5F5F5"/>
  <circle cx="43" cy="43.75" r="3.75" fill="#6C8CFF"/>`;

const fullBleed = (scale = 1) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${BG}"/>
  <g transform="translate(32 32) scale(${scale}) translate(-32 -32)">${GLYPH}</g>
</svg>`;

async function rasterize(svg, size) {
  return sharp(Buffer.from(svg), { density: Math.ceil((72 * size) / 64) * 2 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** ICO container with embedded PNGs (supported by every modern browser). */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

async function generateIcons() {
  const rounded = await readFile(p("src/app/icon.svg"), "utf8");
  await mkdir(p("public/icons"), { recursive: true });

  const ico = buildIco(
    await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await rasterize(rounded, size) }))),
  );
  await writeFile(p("src/app/favicon.ico"), ico);
  await writeFile(p("src/app/apple-icon.png"), await rasterize(fullBleed(), 180));
  await writeFile(p("public/icons/icon-192.png"), await rasterize(rounded, 192));
  await writeFile(p("public/icons/icon-512.png"), await rasterize(rounded, 512));
  // Maskable icons need the glyph inside the central 80 % safe zone.
  await writeFile(p("public/icons/icon-maskable-512.png"), await rasterize(fullBleed(0.8), 512));

  console.log("✓ icons: favicon.ico, apple-icon.png, public/icons/*");
}

await generateIcons();
