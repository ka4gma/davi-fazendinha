import { useInView } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import files from 'virtual:character-files';
import voices from 'virtual:voice-files';
import { characters, slots, type Slot, type SlotId } from '../../config/characters';
import { characterState } from '../../lib/characters';
import { useSceneryReady } from '../../lib/useSceneryReady';
import { playVoice, voiceFor } from '../../lib/voice';
import { CharacterSprite } from './CharacterSprite';
import styles from './Character.module.css';

/** Um ponto de integração (A–M): posição no cenário, camadas, entrada e resposta ao toque. */
export function CharacterSlot({ id, order = 0 }: { id: SlotId; order?: number }) {
  const slot: Slot = slots[id];
  const { x, y, w, z, ratio = 1.35, anchor, tilt = 0, front, wide } = slot;
  const state = characterState(slot.character, files, import.meta.env.DEV);
  const character = slot.character ? characters[slot.character] : null;

  const ref = useRef<HTMLDivElement>(null);
  /* observa o ponto, que não se move; o personagem começa escondido atrás do cenário */
  const inView = useInView(ref, { once: true, amount: 0.05 });
  /* ninguém surge antes de existir o obstáculo atrás do qual se esconde */
  const seen = useSceneryReady(ref, inView);
  const [greeting, setGreeting] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  if (!character || state === 'hidden') return null;
  const { name, greet: line, file } = character;

  const voice = voiceFor(file, voices);
  /* com gravação, o balão mostra só o nome: o texto inventado não pode contradizer a voz */
  const label = name.replace(/^(o|a) /, '').replace(/^./, (c) => c.toUpperCase());
  const said = voice ? label : line;

  const greet = () => {
    if (voice) playVoice(voice);
    setGreeting((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setGreeting(0), voice ? 3000 : 1600);
  };

  const style = (layer: number) =>
    ({
      '--mx': x, '--my': y, '--mw': w,
      '--wx': wide?.x ?? x, '--wy': wide?.y ?? y, '--ww': wide?.w ?? w,
      '--ratio': ratio, '--delay': `${order * -1.3}s`, '--tilt': `${tilt}deg`,
      zIndex: layer,
    }) as CSSProperties;

  const sprite = { slot, name, file, state, seen, order, greeting, onGreet: greet };

  return (
    <>
      <div ref={ref} className={styles.slot} style={style(z)} data-slot={id} data-anchor={anchor} data-state={state}>
        <CharacterSprite {...sprite} />
        {state === 'image' && (
          <span className={styles.bubble} data-show={greeting > 0} aria-live="polite">
            {greeting > 0 ? said : ''}
          </span>
        )}
        {state === 'placeholder' && (
          <span className={styles.tag} aria-hidden="true">
            <b>{id}</b> {file}
          </span>
        )}
      </div>
      {front && state === 'image' && (
        <div className={styles.slot} style={{ ...style(front.z), clipPath: front.clip }} data-anchor={anchor} data-slot-front={id} aria-hidden="true">
          <CharacterSprite {...sprite} decorative />
        </div>
      )}
    </>
  );
}
