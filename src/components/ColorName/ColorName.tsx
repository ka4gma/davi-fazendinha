import type { CSSProperties } from 'react';
import styles from './ColorName.module.css';

const colors = ['#1b72c4', '#2c8a2f', '#d62f22', '#d96f00'];

/** Nome em letras coloridas de contorno branco, com jeito de abertura de programa infantil. */
export function ColorName({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`${styles.name} ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((letter, i) => (
          <span key={i} className={styles.letter} style={{ '--color': colors[i % colors.length] } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}
