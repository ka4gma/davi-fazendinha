import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const offsets = {
  up: { y: 34 },
  left: { x: -28, rotate: -3 },
  right: { x: 28, rotate: 3 },
  drop: { y: -40, rotate: -6 },
  pop: { scale: 0.88, y: 18 },
};

interface Props {
  children: ReactNode;
  from?: keyof typeof offsets;
  delay?: number;
  className?: string;
}

/** Entrada ao rolar. Sem movimento quando o sistema pede movimento reduzido. */
export function Reveal({ children, from = 'up', delay = 0, className }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', duration: 0.9, bounce: from === 'drop' || from === 'pop' ? 0.35 : 0.16, delay }}
    >
      {children}
    </motion.div>
  );
}
