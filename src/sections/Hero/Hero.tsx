import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { CharacterScene } from '../../components/Character/CharacterScene';
import { Art } from '../../components/Art';
import { ColorName } from '../../components/ColorName/ColorName';
import { party } from '../../config/party';
import { bg } from '../../lib/art';
import styles from './Hero.module.css';

export function Hero({ entering, onEnter }: { entering: boolean; onEnter: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const far = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 60]);
  const title = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);

  return (
    <header ref={ref} id="inicio" className={styles.hero} data-entering={entering} style={{ backgroundImage: bg('rays') }}>
      <motion.div className={styles.title} style={{ y: title }}>
        <p className={styles.once}>Era uma vez, uma festa na fazendinha...</p>
        <h1 className={styles.board}>
          <Art name="sign-hang" eager />
          <span className={styles.name}>
            <span className={styles.lead}>A Fazenda do</span> <ColorName text={party.childName} className={styles.child} />
          </span>
        </h1>
        <button type="button" className={`btn ${styles.enter}`} onClick={onEnter}>
          Entrar na fazendinha
        </button>
        <a className={styles.quick} href="#detalhes">
          Ir direto para data e local
        </a>
      </motion.div>

      <div className={styles.world}>
        <motion.div className={styles.far} style={{ y: far }} aria-hidden="true">
          <Art name="hills-far" eager />
        </motion.div>
        <Art name="hills-near" eager className={styles.near} />
        <CharacterScene scene="chegada" />
        <Art name="palisade" eager className={styles.palisade} />
        <Art name="hay" eager className={styles.hayLeft} />
        <Art name="hay" eager className={styles.hayRight} />
        <div className={styles.flowers} aria-hidden="true">
          <span className={`${styles.sunflower} sway`}>
            <Art name="sunflower-stem" eager className={styles.stem} />
            <Art name="sunflower-head" eager className={styles.head} />
          </span>
          <Art name="flower-red" eager className={`${styles.f1} sway`} />
          <Art name="flower-white" eager className={`${styles.f2} sway`} />
          <Art name="flower-blue" eager className={`${styles.f3} sway`} />
        </div>
        <div className={styles.meadow} style={{ backgroundImage: bg('meadow') }} aria-hidden="true" />
      </div>
    </header>
  );
}
