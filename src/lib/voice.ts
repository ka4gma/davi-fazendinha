import { art } from '../config/characters.ts';
import { setSpeaking } from './ducking.ts';

/** Acha a fala gravada de um personagem: o arquivo tem o mesmo nome do PNG, com extensão de áudio. */
export function voiceFor(file: string, voices: readonly string[]): string | null {
  const base = file.replace(/\.[^.]+$/, '').toLowerCase();
  const found = voices.find((v) => v.replace(/\.[^.]+$/, '').toLowerCase() === base);
  return found ? `${art.voices}/${found}` : null;
}

let current: HTMLAudioElement | null = null;

/**
 * Toca a fala. Só é chamada a partir de um toque, nunca sozinha.
 * Uma fala por vez: tocar outra interrompe a anterior. Enquanto fala, a música baixa (ver ducking.ts).
 */
export function playVoice(src: string) {
  current?.pause();
  const audio = new Audio(src);
  audio.preload = 'auto';
  current = audio;
  const done = () => {
    /* uma fala interrompida por outra não deve soltar a música */
    if (current === audio) setSpeaking(false);
  };
  audio.addEventListener('ended', done);
  audio.addEventListener('pause', done);
  audio.addEventListener('error', done);
  setSpeaking(true);
  /* se o aparelho recusar (modo silencioso, formato sem suporte), o balão já cumpre o papel */
  audio.play().catch(done);
}
