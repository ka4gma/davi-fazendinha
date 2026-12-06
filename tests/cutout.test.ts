import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isCutout } from '../tools/cutout.ts';

/** imagem RGBA de teste; opaque decide, ponto a ponto, onde há pixel visível */
function image(opaque: (x: number, y: number) => boolean, w = 40, h = 60) {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data[(y * w + x) * 4 + 3] = opaque(x, y) ? 255 : 0;
  return [data, w, h] as const;
}

test('retângulo de foto é recusado, mesmo salvo como PNG com canal alfa', () => {
  assert.equal(isCutout(...image(() => true)), false);
});

test('recorte com fundo transparente é aceito, inclusive com base reta', () => {
  assert.equal(isCutout(...image((x, y) => y > 20 || Math.hypot(x - 20, y - 20) < 14)), true);
});

test('foto com só uma faixa lateral transparente é recusada', () => {
  assert.equal(isCutout(...image((x) => x > 6)), false);
});
