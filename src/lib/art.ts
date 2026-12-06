/** Ilustrações originais geradas por `npm run art`. Dimensões = tamanho real do arquivo. */
const files = import.meta.glob<string>('../assets/art/*.webp', { eager: true, import: 'default', query: '?url' });

const sizes = {
  'sunflower-head': [420, 420], 'sunflower-stem': [260, 520], 'flower-white': [240, 340], 'flower-red': [240, 340],
  'flower-blue': [240, 340], 'cloud-a': [720, 340],
  'hills-far': [2000, 520], 'hills-near': [2000, 620],
  fence: [1200, 340], meadow: [1400, 420], cornfield: [1400, 520], 'corn-cob': [260, 420],
  'sign-small': [420, 440], wall: [1200, 1200], paper: [1000, 1300], clock: [440, 480],
  signpost: [520, 560], envelope: [560, 420], mailbox: [620, 760], hay: [620, 400], cake: [560, 720],
  balloons: [420, 700], rays: [1600, 1600], palisade: [2400, 360], 'sign-hang': [1100, 760], slats: [1200, 2000],
  tack: [1400, 520], straw: [1400, 260], 'milk-can': [360, 520],
} as const;

export type ArtName = keyof typeof sizes;

export function art(name: ArtName) {
  const [width, height] = sizes[name];
  return { src: files[`../assets/art/${name}.webp`], width, height };
}

export const bg = (name: ArtName) => `url("${art(name).src}")`;
