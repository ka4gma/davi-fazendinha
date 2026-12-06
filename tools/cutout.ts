/**
 * Decide se uma imagem RGBA é um recorte de verdade, e não uma foto retangular:
 * precisa ter área transparente e os dois cantos de cima livres. A base pode ter corte reto,
 * porque o cenário a esconde.
 */
export function isCutout(data: Uint8Array, width: number, height: number): boolean {
  const clear = (x: number, y: number) => data[(y * width + x) * 4 + 3] < 16;
  if (!clear(0, 0) || !clear(width - 1, 0)) return false;
  let transparent = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 16) transparent++;
  return transparent / (width * height) >= 0.05;
}
