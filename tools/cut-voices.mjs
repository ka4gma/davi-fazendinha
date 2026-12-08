// Corta as falas de um áudio com várias vozes em um arquivo por personagem.
// Uso: node tools/cut-voices.mjs "<áudio de origem>"   (precisa do ffmpeg no PATH)
// Os tempos (segundos) foram marcados à mão no áudio "Voz dos Personagens Cocoricó": confira de ouvido.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Informe o áudio de origem.');
const out = join(import.meta.dirname, '..', 'public', 'assets', 'cocorico', 'vozes');
mkdirSync(out, { recursive: true });

/* nome do arquivo → [início, fim] no áudio de origem */
const cuts = {
  julio: [0.1, 1.26],
  porquinho: [1.64, 3.34], // Astolfo
  alipio: [3.56, 6.26],
  'galinha-laco': [6.52, 9.32], // Lilica
  'galinha-chapeu': [25.92, 28.58], // Lola
  'galinha-oculos': [28.93, 30.15], // Zazá
};

const run = (args) => execFileSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

for (const [name, [start, end]] of Object.entries(cuts)) {
  const length = end - start;
  const trim = ['-ss', String(start), '-t', length.toFixed(3), '-i', source, '-ar', '44100'];
  const mono = 'pan=mono|c0=0.5*c0+0.5*c1';
  /* 1ª passada: pico; 2ª: ganho até -3 dB, com entrada e saída suaves para não estalar */
  const probe = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...trim, '-af', `${mono},volumedetect`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const peak = Number(/max_volume: (-?[\d.]+) dB/.exec(probe)?.[1] ?? NaN);
  const gain = Number.isFinite(peak) ? Math.min(12, -3 - peak) : 0;
  run([...trim, '-af', `${mono},volume=${gain.toFixed(2)}dB,afade=t=in:d=0.012,afade=t=out:st=${(length - 0.04).toFixed(3)}:d=0.04`, '-c:a', 'libmp3lame', '-q:a', '4', join(out, `${name}.mp3`)]);
  console.log(name.padEnd(13), `${start.toFixed(2)}–${end.toFixed(2)} s`, `ganho ${gain.toFixed(1)} dB`);
}
