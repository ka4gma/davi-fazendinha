import { useEffect, useRef, useState } from 'react';
import { bg } from '../../lib/art';
import styles from './GateTransition.module.css';

const CLOSE_MS = 620;
const OPEN_MS = 1050;

/**
 * Portas do celeiro: fecham sobre a abertura, a página salta para o convite
 * por trás delas e elas se abrem. Pode ser pulada (botão ou Esc).
 */
export function GateTransition({ onCovered, onDone }: { onCovered: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<'closing' | 'opening'>('closing');
  const covered = useRef(false);
  const skipRef = useRef<HTMLButtonElement>(null);
  const callbacks = useRef({ onCovered, onDone });
  callbacks.current = { onCovered, onDone };

  const cover = () => {
    if (covered.current) return;
    covered.current = true;
    callbacks.current.onCovered();
  };
  const finish = () => {
    cover();
    callbacks.current.onDone();
  };

  useEffect(() => {
    skipRef.current?.focus({ preventScroll: true });
    const open = window.setTimeout(() => {
      cover();
      setPhase('opening');
    }, CLOSE_MS);
    const done = window.setTimeout(finish, CLOSE_MS + OPEN_MS);
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', esc);
    return () => {
      clearTimeout(open);
      clearTimeout(done);
      window.removeEventListener('keydown', esc);
    };
  }, []);

  return (
    <div className={styles.stage} data-phase={phase}>
      {(['left', 'right'] as const).map((side) => (
        <div key={side} className={`${styles.door} ${styles[side]}`} style={{ backgroundImage: bg('wall') }} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M6 3H94V97H6Z M6 3L94 49.5L6 97 M94 3L6 49.5L94 97 M6 49.5H94" />
          </svg>
          <span className={styles.handle} />
        </div>
      ))}
      <button ref={skipRef} type="button" className={styles.skip} onClick={finish}>
        Pular abertura
      </button>
    </div>
  );
}
