/** Toada original da fazendinha, sintetizada no navegador (cordas pinçadas, Karplus-Strong).
 *  Composta para este convite: não usa arquivo nem obra de terceiros. */
const BEAT = 60 / 100;

// [nota MIDI, duração em tempos]; 0 = pausa. Oito compassos 4/4 em sol maior.
const melody: [number, number][] = [
  [74, 1], [71, 0.5], [74, 0.5], [79, 1], [76, 1],
  [74, 1.5], [71, 0.5], [69, 2],
  [72, 1], [69, 0.5], [72, 0.5], [76, 1], [74, 1],
  [71, 1.5], [69, 0.5], [67, 2],
  [67, 0.5], [71, 0.5], [74, 1], [79, 1], [78, 1],
  [76, 1], [72, 0.5], [76, 0.5], [74, 2],
  [72, 0.5], [74, 0.5], [76, 1], [69, 1], [71, 0.5], [72, 0.5],
  [71, 1], [69, 1], [67, 1.5], [0, 0.5],
];
// um acorde por compasso: [baixo, ...notas]
const G = [43, 59, 62, 67], C = [48, 60, 64, 67], D = [50, 57, 62, 66], Am = [45, 60, 64, 69];
const bars = [G, D, Am, G, G, C, Am, G];

export function createMusic() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 4200;
  master.connect(tone).connect(ctx.destination);

  const cache = new Map<number, AudioBuffer>();
  const pluck = (midi: number) => {
    let buffer = cache.get(midi);
    if (buffer) return buffer;
    const rate = ctx.sampleRate;
    const period = Math.round(rate / (440 * 2 ** ((midi - 69) / 12)));
    buffer = ctx.createBuffer(1, Math.floor(rate * 1.6), rate);
    const data = buffer.getChannelData(0);
    let prev = 0;
    for (let i = 0; i <= period; i++) {
      prev = (Math.random() * 2 - 1) * 0.7 + prev * 0.3;
      data[i] = prev;
    }
    for (let i = period + 1; i < data.length; i++) data[i] = (data[i - period] + data[i - period - 1]) * 0.498;
    cache.set(midi, buffer);
    return buffer;
  };

  const events: { beat: number; midi: number; gain: number }[] = [];
  let beat = 0;
  for (const [midi, length] of melody) {
    if (midi) events.push({ beat, midi, gain: 0.5 });
    beat += length;
  }
  bars.forEach(([bass, ...rest], bar) => {
    for (let b = 0; b < 4; b++) {
      if (b % 2 === 0) events.push({ beat: bar * 4 + b, midi: b ? bass + 7 : bass, gain: 0.4 });
      else rest.forEach((midi, i) => events.push({ beat: bar * 4 + b + i * 0.04, midi, gain: 0.12 }));
    }
  });
  events.sort((a, b) => a.beat - b.beat);

  let timer = 0;
  let index = 0;
  let loopStart = 0;
  const schedule = () => {
    while (loopStart + events[index].beat * BEAT < ctx.currentTime + 0.4) {
      const { beat: at, midi, gain } = events[index];
      const source = ctx.createBufferSource();
      source.buffer = pluck(midi);
      const g = ctx.createGain();
      g.gain.value = gain;
      source.connect(g).connect(master);
      source.start(Math.max(ctx.currentTime, loopStart + at * BEAT));
      if (++index === events.length) {
        index = 0;
        loopStart += bars.length * 4 * BEAT;
      }
    }
  };

  return {
    async start() {
      await ctx.resume();
      index = 0;
      loopStart = ctx.currentTime + 0.08;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.15);
      clearInterval(timer);
      schedule();
      timer = window.setInterval(schedule, 100);
    },
    async stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.value = 0;
      await ctx.suspend();
    },
  };
}
