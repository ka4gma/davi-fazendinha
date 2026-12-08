/**
 * Personagens: recortes PNG fornecidos pela família. Use somente arquivos que ela possa usar.
 * Originais intactos em public/assets/cocorico/; o site usa as cópias de public/assets/cocorico/limpos/,
 * geradas por `npm run personagens` (sai o contorno de adesivo e os pedaços vizinhos).
 * Na tela, a imagem nunca é espelhada, filtrada nem deformada.
 *
 * A composição é feita de pontos de integração, A–M. Cada ponto escolhe um personagem,
 * um lugar no cenário e um jeito de surgir de trás dele. Ponto sem personagem fica vazio.
 * A turma pode voltar em outra cena, mas nunca aparece duas vezes na mesma.
 */

/** pastas dos arquivos, dentro de public/ */
export const art = {
  originals: 'assets/cocorico',
  ready: 'assets/cocorico/limpos',
  /** falas gravadas, um arquivo por personagem, com o nome do PNG: julio.mp3, alipio.ogg... */
  voices: 'assets/cocorico/vozes',
  music: 'assets/cocorico/musica/tema.mp3',
} as const;

/* name: como o convite se refere a ele; greet: o balão ao toque; source: arquivo original */
export const characters = {
  julio: { name: 'o Júlio', greet: 'Oi, eu sou o Júlio!', file: 'julio.png', source: '02_julio.png' },
  alipio: { name: 'o Alípio', greet: 'Ihiiiirrí!', file: 'alipio.png', source: '01_touro_cocorico.png' },
  porquinho: { name: 'o Astolfo', greet: 'Óinc! Sou o Astolfo!', file: 'porquinho.png', source: '04_porquinho.png' },
  galinhaLaco: { name: 'a Lilica', greet: 'Cocó! Sou a Lilica!', file: 'galinha-laco.png', source: '05_galinha_laco_azul.png' },
  galinhaChapeu: { name: 'a Lola', greet: 'Cocoricó! Sou a Lola!', file: 'galinha-chapeu.png', source: '06_galinha_chapeu.png' },
  galinhaOculos: { name: 'a Zazá', greet: 'Có-có! Sou a Zazá!', file: 'galinha-oculos.png', source: '07_galinha_oculos.png' },
} as const;

export type CharacterId = keyof typeof characters;

export interface Frame {
  /** centro do espaço, em unidades da cena, a partir do meio (ou da borda indicada em anchor) */
  x: number;
  /** base do espaço a partir do chão da cena; negativo esconde o corte abaixo da borda */
  y: number;
  /** largura do espaço */
  w: number;
}

export type Entrance = 'sobe' | 'da-esquerda' | 'de-tras' | 'inclina' | 'aparece';

export interface Slot extends Frame {
  /** null deixa o ponto vazio */
  character: CharacterId | null;
  /** onde o ponto fica, para quem edita */
  place: string;
  enter: Entrance;
  /** camada dentro da cena; o que tiver número maior cobre este */
  z: number;
  anchor?: 'left' | 'right';
  /** inclinação fixa, em graus */
  tilt?: number;
  /** altura do espaço dividida pela largura */
  ratio?: number;
  /** aumenta ou reduz a imagem dentro do espaço, sem deformar */
  scale?: number;
  /** "contain" mostra a imagem inteira; "cover" preenche o espaço e corta as sobras */
  fit?: 'contain' | 'cover';
  /** ponto de enquadramento, como em object-position */
  focus?: string;
  /**
   * Segunda camada do mesmo arquivo, na frente do obstáculo (mãos sobre a cerca).
   * Recorte em clip-path, medido sobre o espaço, ajustado olhando a imagem.
   */
  front?: { clip: string; z: number };
  /** ajustes para telas largas */
  wide?: Partial<Frame>;
}

export const slots = {
  /* chegada: a turma toda debruçada na cerca, como num cartaz */
  A: { character: 'julio', place: 'no meio da cerca, à frente', enter: 'sobe', z: 5, x: -3, y: 20, w: 36, ratio: 1.12, wide: { x: -4, y: 17, w: 29 } },
  B: { character: 'alipio', place: 'atrás do Júlio, à direita', enter: 'sobe', z: 3, x: 18, y: 22, w: 34, ratio: 1.26, wide: { x: 21, y: 17, w: 30 } },
  C: { character: 'galinhaLaco', place: 'ponta esquerda da cerca', enter: 'da-esquerda', z: 5, x: -38, y: 19, w: 18, ratio: 2.07, tilt: -4, wide: { x: -45, y: 14, w: 16 } },
  I: { character: 'galinhaOculos', place: 'atrás da cerca, entre a Lilica e o Júlio', enter: 'sobe', z: 4, x: -22, y: 22, w: 21, ratio: 1.57, tilt: -3, wide: { x: -27, y: 17, w: 19 } },
  J: { character: 'galinhaChapeu', place: 'ponta direita da cerca', enter: 'sobe', z: 4, x: 38, y: 23, w: 22, ratio: 1.5, tilt: 5, wide: { x: 45, y: 17, w: 21 } },
  K: { character: 'porquinho', place: 'na frente da cerca, atrás do feno', enter: 'sobe', z: 7, x: 35, y: 12, w: 21, ratio: 0.95, tilt: -6, wide: { x: 61, y: 9, w: 18 } },
  /* convite: dentro do paiol */
  D: { character: 'galinhaChapeu', place: 'por cima da placa do Davi', enter: 'sobe', z: 1, x: 17, y: 47, w: 25, ratio: 1.5, tilt: 7 },
  E: { character: 'porquinho', place: 'atrás do feno, na borda direita', enter: 'inclina', z: 6, anchor: 'right', x: -15, y: 14, w: 28, ratio: 0.95, tilt: -12, wide: { x: -19, y: 18 } },
  /* festa: a turma reunida no paiol, em volta do bolo */
  F: { character: 'julio', place: 'atrás do bolo', enter: 'sobe', z: 5, x: 0, y: 17, w: 34, ratio: 1.12 },
  G: { character: 'galinhaLaco', place: 'atrás do feno, na ponta esquerda', enter: 'sobe', z: 5, x: -37, y: 15, w: 19, ratio: 2.07, tilt: -5 },
  H: { character: 'galinhaOculos', place: 'à esquerda do Júlio', enter: 'sobe', z: 4, x: -21, y: 20, w: 21, ratio: 1.57, tilt: -2 },
  L: { character: 'alipio', place: 'atrás do Júlio, à direita', enter: 'sobe', z: 3, x: 19, y: 20, w: 33, ratio: 1.26 },
  M: { character: 'galinhaChapeu', place: 'atrás do feno, na ponta direita', enter: 'sobe', z: 4, x: 38, y: 17, w: 23, ratio: 1.5, tilt: 5 },
} satisfies Record<string, Slot>;

export type SlotId = keyof typeof slots;

export const scenes = {
  chegada: ['A', 'B', 'C', 'I', 'J', 'K'],
  convite: ['D', 'E'],
  festa: ['F', 'L', 'H', 'G', 'M'],
} satisfies Record<string, SlotId[]>;

export type SceneId = keyof typeof scenes;
