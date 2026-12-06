import { motion, useReducedMotion, type TargetAndTransition } from 'motion/react';
import { art, type Entrance, type Slot } from '../../config/characters';
import type { CharacterState } from '../../lib/characters';
import styles from './Character.module.css';

/* de onde cada personagem surge: só deslocamento, giro e opacidade, nunca deformação.
   Antes da vez dele fica invisível, para não aparecer solto enquanto o cenário carrega. */
const hidden: Record<Entrance, TargetAndTransition> = {
  sobe: { y: '88%', opacity: 0 },
  'da-esquerda': { x: '-95%', rotate: -14, opacity: 0 },
  'de-tras': { x: '75%', y: '18%', opacity: 0 },
  inclina: { x: '80%', rotate: 18, opacity: 0 },
  aparece: { y: '30%', opacity: 0 },
};
const shown = { x: 0, y: 0, rotate: 0, opacity: 1 };

interface Props {
  slot: Slot;
  name: string;
  file: string;
  state: CharacterState;
  seen: boolean;
  order: number;
  greeting: number;
  onGreet: () => void;
  /** camada repetida (mãos na frente): sem interação nem nome */
  decorative?: boolean;
}

/** O desenho em si: o recorte fornecido, sem deformar, ou a marca de lugar do desenvolvimento. */
export function CharacterSprite({ slot, name, file, state, seen, order, greeting, onGreet, decorative }: Props) {
  const { enter, scale = 1, fit = 'contain', focus = '50% 100%' } = slot;
  const reduced = useReducedMotion();
  const image = (
    <img
      src={`${art.ready}/${file}`}
      alt=""
      decoding="async"
      draggable={false}
      style={{ objectFit: fit, objectPosition: focus, scale: String(scale) }}
    />
  );

  return (
    <div className={styles.window}>
      <motion.div
        className={styles.fill}
        initial={reduced ? { ...shown, opacity: 0 } : hidden[enter]}
        animate={seen ? shown : reduced ? { ...shown, opacity: 0 } : hidden[enter]}
        transition={
          reduced
            ? { duration: 0 }
            : { type: 'spring', duration: 1.1, bounce: 0.28, delay: 0.25 + order * 0.18, opacity: { duration: 0.25, delay: 0.25 + order * 0.18 } }
        }
      >
        <div className={styles.tilt}>
          <div className={styles.idle}>
            {state === 'placeholder' ? (
              <div className={styles.placeholder} />
            ) : (
              <span key={greeting} className={greeting ? styles.jump : styles.fill}>
                {decorative ? (
                  image
                ) : (
                  <button type="button" className={styles.button} onClick={onGreet} aria-label={`Dar um oi para ${name}`}>
                    {image}
                  </button>
                )}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
