/* Limpeza de recortes automáticos: tira a franja clara do contorno de adesivo,
   pedaços soltos (anel, vizinhos) e a sobra transparente. A cor de nenhum pixel muda. */
export interface Raster {
  data: Uint8Array;
  width: number;
  height: number;
}

const PAD = 2;
/* meia opacidade só no contorno, para amenizar o serrilhado do alfa binário */
const EDGE_ALPHA = 180;

export function cleanCutout({ data, width: w, height: h }: Raster, passes = 3): Raster {
  const size = w * h;
  const solid = new Uint8Array(size);
  for (let p = 0; p < size; p++) solid[p] = data[p * 4 + 3] >= 128 ? 1 : 0;

  const around = (p: number) => {
    const x = p % w;
    const out: number[] = [];
    if (x > 0) out.push(p - 1);
    if (x < w - 1) out.push(p + 1);
    if (p >= w) out.push(p - w);
    if (p < size - w) out.push(p + w);
    return out;
  };
  const light = (p: number) => {
    const [r, g, b] = [data[p * 4], data[p * 4 + 1], data[p * 4 + 2]];
    return Math.min(r, g, b) > 180 && Math.max(r, g, b) - Math.min(r, g, b) < 50;
  };

  /* a cada passada sai um pixel de franja; o miolo claro (olhos, listras) não é alcançado */
  for (let pass = 0; pass < passes; pass++) {
    const peel: number[] = [];
    for (let p = 0; p < size; p++) if (solid[p] && light(p) && around(p).some((n) => !solid[n])) peel.push(p);
    for (const p of peel) solid[p] = 0;
  }

  const seen = new Uint8Array(size);
  let main: number[] = [];
  for (let start = 0; start < size; start++) {
    if (!solid[start] || seen[start]) continue;
    seen[start] = 1;
    const part = [start];
    for (let i = 0; i < part.length; i++) {
      for (const n of around(part[i])) {
        if (solid[n] && !seen[n]) {
          seen[n] = 1;
          part.push(n);
        }
      }
    }
    if (part.length > main.length) main = part;
  }
  if (main.length === 0) throw new Error('imagem sem figura');

  const keep = new Uint8Array(size);
  let x0 = w;
  let y0 = h;
  let x1 = 0;
  let y1 = 0;
  for (const p of main) {
    keep[p] = 1;
    const x = p % w;
    const y = Math.floor(p / w);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }

  const width = x1 - x0 + 1 + PAD * 2;
  const height = y1 - y0 + 1 + PAD;
  const out = new Uint8Array(width * height * 4);
  for (const p of main) {
    const to = ((Math.floor(p / w) - y0 + PAD) * width + ((p % w) - x0 + PAD)) * 4;
    out.set(data.subarray(p * 4, p * 4 + 3), to);
    out[to + 3] = around(p).some((n) => !keep[n]) ? EDGE_ALPHA : 255;
  }
  return { data: out, width, height };
}
