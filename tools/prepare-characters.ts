/* Gera, a partir dos originais (que ficam intactos), as cópias limpas usadas pelo site.
   Uso: npm run personagens */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { art, characters } from '../src/config/characters.ts';
import { cleanCutout } from './clean.ts';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));
mkdirSync(join(publicDir, art.ready), { recursive: true });

for (const { file, source } of Object.values(characters)) {
  const { data, info } = await sharp(join(publicDir, art.originals, source)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = cleanCutout({ data, width: info.width, height: info.height });
  await sharp(out.data, { raw: { width: out.width, height: out.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(join(publicDir, art.ready, file));
  console.log(`${source} ${info.width}x${info.height} -> ${file} ${out.width}x${out.height}`);
}
