import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanCutout } from '../tools/clean.ts';

type RGBA = [number, number, number, number];
const NONE: RGBA = [0, 0, 0, 0];
const ORANGE: RGBA = [230, 120, 30, 255];
const WHITE: RGBA = [250, 250, 250, 255];

function image(paint: (x: number, y: number) => RGBA, w = 40, h = 40) {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.set(paint(x, y), (y * w + x) * 4);
  return { data, width: w, height: h };
}
const alphaAt = (img: { data: Uint8Array; width: number }, x: number, y: number) => img.data[(y * img.width + x) * 4 + 3];
const inside = (x: number, y: number, x0: number, y0: number, x1: number, y1: number) => x >= x0 && x <= x1 && y >= y0 && y <= y1;

test('contorno solto e pedaço de vizinho saem; a figura principal fica', () => {
  const out = cleanCutout(image((x, y) => (inside(x, y, 10, 10, 29, 39) ? ORANGE : x === 3 || inside(x, y, 35, 2, 38, 6) ? WHITE : NONE)));
  /* caixa da figura, com 2 px de folga dos lados e em cima e base rente */
  assert.deepEqual([out.width, out.height], [24, 32]);
  assert.equal(alphaAt(out, 12, 20), 255);
});

test('franja branca colada na borda sai sem tocar no miolo claro', () => {
  const out = cleanCutout(
    image((x, y) => {
      if (inside(x, y, 18, 18, 21, 21)) return WHITE; /* detalhe branco no meio, como um olho */
      if (inside(x, y, 11, 11, 28, 39)) return ORANGE;
      return inside(x, y, 10, 10, 29, 39) ? WHITE : NONE;
    }),
  );
  assert.deepEqual([out.width, out.height], [22, 31]);
  const white = [...Array(out.width * out.height).keys()].filter((i) => out.data[i * 4 + 3] > 0 && out.data[i * 4] === 250);
  assert.equal(white.length, 16);
});

test('a cor dos pixels que ficam nunca muda', () => {
  const out = cleanCutout(image((x, y) => (inside(x, y, 5, 5, 30, 39) ? ORANGE : NONE)));
  for (let i = 0; i < out.data.length; i += 4) if (out.data[i + 3] > 0) assert.deepEqual([...out.data.slice(i, i + 3)], [230, 120, 30]);
});
