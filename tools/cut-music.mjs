// Corta o trecho de música do convite a partir da faixa "Cocoricó - Abertura e Encerramento".
// Uso: node tools/cut-music.mjs "<áudio de origem>"   (precisa do ffmpeg no PATH)
// Início 0,52 s (onde a faixa começa) e 15 s de duração; entrada e saída suaves para o loop não estalar.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const source = process.argv[2];
if (!source) throw new Error('Informe o áudio de origem.');
const out = join(import.meta.dirname, '..', 'public', 'assets', 'cocorico', 'musica');
mkdirSync(out, { recursive: true });

const START = 0.52;
const LENGTH = 15;
const trim = ['-ss', String(START), '-t', String(LENGTH), '-i', source, '-ar', '44100'];
const probe = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...trim, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const peak = Number(/max_volume: (-?[\d.]+) dB/.exec(probe)?.[1] ?? NaN);
const gain = Number.isFinite(peak) ? Math.min(12, -3 - peak) : 0;
execFileSync('ffmpeg', [
  '-hide_banner', '-nostats', '-y', ...trim,
  '-af', `volume=${gain.toFixed(2)}dB,afade=t=in:d=0.15,afade=t=out:st=${LENGTH - 1}:d=1`,
  '-c:a', 'libmp3lame', '-q:a', '4', join(out, 'tema.mp3'),
], { stdio: 'ignore' });
console.log(`tema.mp3  ${START}–${START + LENGTH} s  ganho ${gain.toFixed(1)} dB`);
