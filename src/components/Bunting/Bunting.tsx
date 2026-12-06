import styles from './Bunting.module.css';

const colors = ['#c4432f', '#f4bd33', '#4c9fd0', '#8dbd4c', '#fbefd2', '#e8795f'];

/** Varal de bandeirinhas desenhado em SVG, acompanhando a curva do barbante. */
export function Bunting({ count = 13, sag = 46, offset = 0, className = '' }: { count?: number; sag?: number; offset?: number; className?: string }) {
  const W = 1000;
  const half = (W / count) * 0.36;
  return (
    <svg className={`${styles.bunting} ${className}`} viewBox={`0 0 ${W} ${sag * 2 + half * 2 + 24}`} aria-hidden="true">
      <path d={`M0 14 Q ${W / 2} ${14 + sag * 2} ${W} 14`} fill="none" stroke="#56361f" strokeWidth="4" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        return (
          <g key={i} transform={`translate(${t * W} ${14 + 4 * sag * t * (1 - t)})`}>
            <path
              className={styles.flag}
              style={{ animationDelay: `${(i % 5) * -0.7}s` }}
              d={`M${-half} -2 Q0 6 ${half} -2 Q${half * 0.5} ${half} 2 ${half * 2} Q${-half * 0.55} ${half * 1.05} ${-half} -2Z`}
              fill={colors[(i + offset) % colors.length]}
              stroke="#4a2c1a"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </svg>
  );
}
