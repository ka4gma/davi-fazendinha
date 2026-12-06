import type { CSSProperties } from 'react';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Art } from '../../components/Art';
import { Reveal } from '../../components/Reveal/Reveal';
import { party, placeholders } from '../../config/party';
import { bg } from '../../lib/art';
import { whatsappMessage, whatsappUrl } from '../../lib/event';
import styles from './RSVP.module.css';

export function RSVP() {
  const url = whatsappUrl(party);
  const [nudge, setNudge] = useState(0);
  const label = (
    <>
      <MessageCircle aria-hidden="true" size={22} strokeWidth={2.6} /> Confirmar presença
    </>
  );

  return (
    <section id="presenca" className={styles.scene} style={{ '--rays': bg('rays') } as CSSProperties} aria-labelledby="presenca-titulo">
      <div className={styles.copy}>
        <h2 id="presenca-titulo">Você vem brincar com a gente?</h2>
        <p className={styles.text}>Estamos preparando tudo com muito carinho e queremos saber se podemos contar com você!</p>

        <Reveal from="pop" className={styles.letter}>
          <div style={{ backgroundImage: bg('paper') }}>
            <p className={styles.caption}>Mensagem que vai no WhatsApp</p>
            <blockquote>{whatsappMessage(party)}</blockquote>
          </div>
        </Reveal>

        {url ? (
          <a className={`btn ${styles.confirm}`} href={url} target="_blank" rel="noreferrer">
            {label}
          </a>
        ) : (
          <>
            <button type="button" className={`btn ${styles.confirm}`} aria-disabled="true" aria-describedby="presenca-estado" onClick={() => setNudge((n) => n + 1)}>
              {label}
            </button>
            <p key={nudge} id="presenca-estado" className={styles.state} data-nudge={nudge > 0} role="status">
              <strong>Confirmação em preparação.</strong> O número ainda será informado pela família: <span>{placeholders.whatsapp}</span>
            </p>
          </>
        )}
      </div>

      <div className={styles.yard}>
        <Art name="hills-far" className={styles.hills} />
        <div className={styles.ground} />
        <div className={styles.fence} style={{ backgroundImage: bg('fence') }} aria-hidden="true" />
        <Art key={nudge} name="mailbox" className={styles.mailbox} data-nudge={nudge > 0} />
        <div className={styles.meadow} style={{ backgroundImage: bg('meadow') }} aria-hidden="true" />
      </div>
    </section>
  );
}
