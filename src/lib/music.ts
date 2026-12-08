import { art } from '../config/characters.ts';
import { onSpeaking } from './ducking.ts';

/** Música do convite: 28 s do tema do Cocoricó, em loop. Volume de fundo; baixa quando um personagem fala.
 *  Usa Web Audio (e não o volume do <audio>) porque o iPhone ignora o volume do elemento. */
const LEVEL = 0.3;
const DUCKED = 0.02;

export function createMusic() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  let buffer: Promise<AudioBuffer> | null = null;
  const load = () =>
    (buffer ??= fetch(art.music)
      .then((r) => {
        if (!r.ok) throw new Error(`música: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data))
      .catch((error) => {
        buffer = null; // permite tentar de novo no próximo toque
        throw error;
      }));

  let source: AudioBufferSourceNode | null = null;
  let wanted = false;
  let speaking = false;

  const level = () => (speaking ? DUCKED : LEVEL);
  /* desce rápido para a fala entrar limpa; sobe devagar e só um instante depois dela acabar */
  const ease = (rate: number, delay = 0) => {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(level(), ctx.currentTime + delay, rate);
  };
  onSpeaking((on) => {
    speaking = on;
    if (wanted) on ? ease(0.06) : ease(0.35, 0.25);
  });

  return {
    async start() {
      wanted = true;
      await ctx.resume();
      const data = await load();
      if (!wanted || source) return;
      source = ctx.createBufferSource();
      source.buffer = data;
      source.loop = true;
      source.connect(master);
      source.start();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.value = 0;
      ease(0.15);
    },
    async stop() {
      wanted = false;
      source?.stop();
      source?.disconnect();
      source = null;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.value = 0;
      await ctx.suspend();
    },
  };
}
