import { Art } from '../../components/Art';
import { CharacterScene } from '../../components/Character/CharacterScene';
import { CharacterSlot } from '../../components/Character/CharacterSlot';
import { ColorName } from '../../components/ColorName/ColorName';
import { Reveal } from '../../components/Reveal/Reveal';
import { party } from '../../config/party';
import { scenes } from '../../config/characters';
import { bg } from '../../lib/art';
import { formatLongDate, weekdayName } from '../../lib/event';
import styles from './Invitation.module.css';

const [aboveSign, ...atEdge] = scenes.convite;

export function Invitation() {
  return (
    <section id="convite" className={styles.scene} aria-labelledby="convite-titulo" style={{ backgroundImage: bg('slats') }}>
      <div className={styles.tack} style={{ backgroundImage: bg('tack') }} aria-hidden="true" />

      <div className={styles.stage}>
        <div className={styles.lead}>
          <div className={styles.signWrap}>
            <CharacterSlot id={aboveSign} />
            <Art name="sign-hang" className={styles.sign} />
            <p className={styles.name}>
              <span>A festa é do</span> <ColorName text={party.childName} className={styles.child} />
            </p>
          </div>
          <Reveal from="drop">
            <p className={styles.date}>
              <span className={styles.weekday}>{weekdayName(party.date)}</span>
              <time dateTime={party.date}>{formatLongDate(party.date)}</time>
            </p>
          </Reveal>
        </div>

        <Reveal from="pop" className={styles.pageWrap}>
          <div className={styles.page} style={{ backgroundImage: bg('paper') }}>
            {party.photo ? (
              <img className={styles.photo} src={`personalizado/${party.photo.file}`} alt={party.photo.alt} loading="lazy" />
            ) : null}
            <h2 id="convite-titulo" tabIndex={-1}>
              Prepare-se para uma aventura!
            </h2>
            <p className={styles.text}>
              O {party.childName} vai comemorar seu aniversário e a fazendinha está preparando uma festa muito especial.
              Sua presença vai deixar esse dia ainda mais divertido!
            </p>
            <p className={styles.theme}>Uma festa no tema Cocoricó</p>
            <Art name="flower-red" className={`${styles.pressed} sway`} />
          </div>
        </Reveal>
      </div>

      <div className={styles.floor}>
        <div className={styles.straw} style={{ backgroundImage: bg('straw') }} aria-hidden="true" />
        <Art name="milk-can" className={styles.can} />
        <Art name="hay" className={styles.hay} />
        <Art name="corn-cob" className={styles.cob} />
        <Art name="hay" className={styles.hayRight} />
        <div className={styles.edge}>
          <CharacterScene scene="convite" only={atEdge} />
        </div>
      </div>
    </section>
  );
}
