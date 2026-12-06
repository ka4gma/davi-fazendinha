/* Gera src/assets/art/*.webp. Uso: npm run art [nome ...] */
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'src', 'assets', 'art');
await mkdir(out, { recursive: true });

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'msedge' }));
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
await page.setContent('<!doctype html><meta charset="utf-8">');
for (const f of ['lib.js', 'scenery.js']) await page.addScriptTag({ path: join(here, f) });

const only = process.argv.slice(2);
const names = (await page.evaluate(() => Object.keys(window.ART))).filter((n) => !only.length || only.includes(n));
let total = 0;
for (const name of names) {
  const url = await page.evaluate((n) => {
    const { w, h, draw, opts } = window.ART[n];
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let s = 7;
    for (const ch of n) s = Math.imul(s ^ ch.charCodeAt(0), 2654435761);
    window.G.reseed(s);
    draw(ctx, w, h);
    window.G.finish(canvas, opts);
    return canvas.toDataURL('image/png');
  }, name);
  const png = Buffer.from(url.split(',')[1], 'base64');
  const webp = await sharp(png).webp({ quality: name === 'paper' ? 72 : 80, alphaQuality: 90, effort: 6 }).toBuffer();
  await writeFile(join(out, `${name}.webp`), webp);
  total += webp.length;
  console.log(name.padEnd(16), `${(webp.length / 1024).toFixed(0)} KB`);
}
console.log(`total ${(total / 1024).toFixed(0)} KB, ${names.length} arquivos`);
await browser.close();
