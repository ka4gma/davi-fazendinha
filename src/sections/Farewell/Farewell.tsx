import type { CSSProperties } from 'react';
import { CharacterScene } from '../../components/Character/CharacterScene';
import { Art } from '../../components/Art';
import { Bunting } from '../../components/Bunting/Bunting';
import { Reveal } from '../../components/Reveal/Reveal';
import { party } from '../../config/party';
import { bg } from '../../lib/art';
import styles from './Farewell.module.css';

const confettiColors = ['#f4bd33', '#e8795f', '#8fcdea', '#b6d468', '#fbefd2'];
const confetti = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  background: confettiColors[i % confettiColors.length],
  animationDelay: `${-((i * 1.9) % 11)}s`,
  animationDuration: `${9 + ((i * 7) % 6)}s`,
}));

export function Farewell() {
  return (
    <footer id="festa" className={styles.scene} style={{ '--slats': bg('slats') } as CSSProperties}>
      <div className={styles.confetti} aria-hidden="true">
        {confetti.map((style, i) => (
          <i key={i} style={style as CSSProperties} />
        ))}
      </div>

      <div className={styles.lines} aria-hidden="true">
        <div className={styles.line}>
          <Bunting count={15} sag={52} />
          <Bunting count={15} sag={52} offset={3} className={styles.wide} />
        </div>
        <div className={`${styles.line} ${styles.second}`}>
          <Bunting count={11} sag={34} offset={2} />
          <Bunting count={11} sag={34} offset={5} className={styles.wide} />
        </div>
      </div>

      <Reveal from="up" className={styles.copy}>
        <h2>A fazendinha está esperando por você!</h2>
        <p>{party.signature}</p>
      </Reveal>

      <div className={styles.yard}>
        <div className={styles.tack} style={{ backgroundImage: bg('tack') }} aria-hidden="true" />
        <Art name="balloons" className={`${styles.balloonsL} sway`} />
        <Art name="balloons" className={`${styles.balloonsR} sway`} />
        <CharacterScene scene="festa" />
        <Art name="hay" className={styles.hayL} />
        <Art name="hay" className={styles.hayR} />
        <Art name="hay" className={styles.hayC} />
        <Art name="milk-can" className={styles.can} />
        <Art name="cake" className={styles.cake} />
        <div className={styles.straw} style={{ backgroundImage: bg('straw') }} aria-hidden="true" />
      </div>

      <div className={styles.end}>
        <a className="btn" href="#presenca">
          Confirmar presença
        </a>
        <a className={styles.again} href="#inicio">
          Voltar para o começo
        </a>
      </div>
    </footer>
  );
}
