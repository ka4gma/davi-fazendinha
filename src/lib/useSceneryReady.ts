import { useEffect, useState, type RefObject } from 'react';

const loaded = (img: HTMLImageElement) =>
  img.complete
    ? Promise.resolve()
    : new Promise<void>((done) => {
        img.addEventListener('load', () => done(), { once: true });
        img.addEventListener('error', () => done(), { once: true });
      });

/**
 * Verdadeiro quando as ilustrações que cruzam o ponto já carregaram: ninguém surge antes do
 * obstáculo que o esconde. O limite evita esperar para sempre numa rede ruim.
 */
export function useSceneryReady(ref: RefObject<HTMLElement | null>, active: boolean, limit = 6000) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const spot = ref.current;
    if (!active || !spot) return;
    const box = spot.getBoundingClientRect();
    const behind = [...(spot.closest('section, header, footer') ?? document.body).querySelectorAll('img')].filter((img) => {
      if (img.closest('[data-slot], [data-slot-front]')) return false;
      const r = img.getBoundingClientRect();
      return r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top;
    });
    let alive = true;
    const done = () => alive && setReady(true);
    const timer = window.setTimeout(done, limit);
    void Promise.all(behind.map(loaded)).then(done);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [ref, active, limit]);
  return ready;
}
