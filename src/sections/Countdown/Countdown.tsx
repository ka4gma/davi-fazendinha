import { useEffect, useState, type CSSProperties } from 'react';
import { Art } from '../../components/Art';
import { Bunting } from '../../components/Bunting/Bunting';
import { Reveal } from '../../components/Reveal/Reveal';
import { party } from '../../config/party';
import { bg } from '../../lib/art';
import { formatLongDate, getCountdown } from '../../lib/event';
import styles from './Countdown.module.css';

/** Relógio alinhado à virada de cada segundo. */
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setNow(new Date());
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return now;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function Countdown() {
  const state = getCountdown(useNow(), party);
  const counting = state.status === 'counting';

  return (
    <section id="contagem" className={styles.scene} aria-labelledby="contagem-titulo">
      <div className={styles.straw} style={{ backgroundImage: bg('straw') }} aria-hidden="true" />
      <Art name="cloud-a" className={styles.cloud} />
      <div className={styles.head}>
        <h2 id="contagem-titulo">
          {counting ? 'Falta pouquinho para a festa!' : state.status === 'today' ? 'É hoje! A fazendinha está em festa!' : 'Que festa gostosa!'}
        </h2>
        <p>
          {counting
            ? `O milho está crescendo até ${formatLongDate(party.date)}.`
            : state.status === 'today'
              ? `Hoje o ${party.childName} comemora o aniversário. Vem brincar!`
              : `Obrigado por fazer parte do aniversário do ${party.childName}.`}
        </p>
      </div>

      {state.status === 'counting' ? (
        <div className={styles.timer} role="timer" aria-label={`Faltam ${plural(state.days, 'dia', 'dias')}, ${plural(state.hours, 'hora', 'horas')} e ${plural(state.minutes, 'minuto', 'minutos')}`}>
          <div className={styles.plain} style={{ '--meadow': bg('meadow') } as CSSProperties} aria-hidden="true" />
          <ul className={styles.signs} aria-hidden="true">
            {(
              [
                ['Dias', state.days],
                ['Horas', state.hours],
                ['Minutos', state.minutes],
                ['Segundos', state.seconds],
              ] as const
            ).map(([label, value], i) => (
              <li key={label}>
                <Reveal from="drop" delay={i * 0.09}>
                  <div className={styles.sign}>
                    <Art name="sign-small" />
                    <span key={value} className={styles.value}>
                      {String(value).padStart(2, '0')}
                    </span>
                    <span className={styles.label}>{label}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className={styles.party}>
          <Bunting />
          <Art name="cake" className={styles.cake} />
        </div>
      )}

      <div className={styles.field} aria-hidden="true">
        <Art name="corn-cob" className={`${styles.cobLeft} sway`} />
        <Art name="corn-cob" className={`${styles.cobRight} sway`} />
        <div className={styles.corn} style={{ backgroundImage: bg('cornfield') }} />
      </div>
    </section>
  );
}
