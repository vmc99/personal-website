// Regenerates the raster icons from public/favicon.svg: apple-touch-icon.png (180, square
// corners, since iOS rounds them itself), icon-192.png, icon-512.png and favicon.ico (16/32/48).
// Run after changing public/favicon.svg:  npm run icons
// Colour options to choose from: .agents/portfolio-v2/preview/favicons.html
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/favicon.svg', 'utf8');
const square = svg.replace(/(<rect width="64" height="64") rx="[\d.]+"/, '$1 rx="0"');
const png = (src, size) => sharp(Buffer.from(src), { density: (72 * size * 4) / 64 }).resize(size, size).png().toBuffer();

writeFileSync('public/apple-touch-icon.png', await png(square, 180));
writeFileSync('public/icon-192.png', await png(svg, 192));
writeFileSync('public/icon-512.png', await png(svg, 512));

// favicon.ico holding 16, 32 and 48px PNGs.
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((s) => png(svg, s)));
const head = Buffer.alloc(6);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(imgs.length, 4);
let offset = 6 + 16 * imgs.length;
const dir = imgs.map((b, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(b.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += b.length;
  return e;
});
writeFileSync('public/favicon.ico', Buffer.concat([head, ...dir, ...imgs]));
console.log('Icons written to public/.');
