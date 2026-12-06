import { ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';
import { Art } from '../../components/Art';
import { Reveal } from '../../components/Reveal/Reveal';
import { party, placeholders } from '../../config/party';
import { bg } from '../../lib/art';
import { formatLongDate, localDate, mapsLink, monthName, weekdayName } from '../../lib/event';
import styles from './PartyDetails.module.css';

function Tag({ title, value, pending, children }: { title: string; value: string; pending: boolean; children?: ReactNode }) {
  return (
    <div className={styles.tag} style={{ backgroundImage: bg('paper') }}>
      <h3>{title}</h3>
      <p className={styles.value} data-pending={pending}>
        {value}
      </p>
      {children}
    </div>
  );
}

export function PartyDetails() {
  const date = localDate(party.date);
  const map = mapsLink(party);

  return (
    <section id="detalhes" className={styles.scene} style={{ backgroundImage: bg('slats') }} aria-labelledby="detalhes-titulo">
      <h2 id="detalhes-titulo" className={styles.title}>
        <span style={{ backgroundImage: bg('paper') }}>Detalhes da festa</span>
      </h2>

      <ul className={styles.board}>
        <li className={styles.date}>
          <Reveal from="drop">
            <div className={styles.calendar} style={{ backgroundImage: bg('paper') }}>
              <h3>
                <span className="sr-only">Data: </span>
                {monthName(party.date)}
              </h3>
              <p aria-hidden="true">
                <span className={styles.weekday}>{weekdayName(party.date)}</span>
                <span className={styles.day}>{date.getDate()}</span>
                <span className={styles.year}>{date.getFullYear()}</span>
              </p>
              <time className="sr-only" dateTime={party.date}>
                {weekdayName(party.date)}, {formatLongDate(party.date)}
              </time>
            </div>
          </Reveal>
        </li>

        <li className={styles.time}>
          <Reveal from="left">
            <Art name="clock" className={styles.icon} />
            <Tag title="Horário" value={party.time ? party.time.replace(':', 'h') : placeholders.time} pending={!party.time} />
          </Reveal>
        </li>

        <li className={styles.venue}>
          <Reveal from="right">
            <Art name="signpost" className={styles.icon} />
            <Tag title="Local" value={party.venue ?? placeholders.venue} pending={!party.venue} />
          </Reveal>
        </li>

        <li className={styles.address}>
          <Reveal from="up">
            <Art name="envelope" className={styles.icon} />
            <Tag title="Endereço" value={party.address ?? placeholders.address} pending={!party.address}>
              {map ? (
                <a className={`btn ${styles.map}`} href={map} target="_blank" rel="noreferrer">
                  Abrir no Google Maps <ExternalLink aria-hidden="true" size={18} />
                </a>
              ) : (
                <p className={styles.note}>O caminho no mapa aparece aqui assim que o endereço for definido.</p>
              )}
            </Tag>
          </Reveal>
        </li>
      </ul>

      <div className={styles.floor} aria-hidden="true">
        <div className={styles.straw} style={{ backgroundImage: bg('straw') }} />
        <Art name="hay" className={styles.hayLeft} />
        <Art name="hay" className={styles.hayRight} />
        <Art name="corn-cob" className={styles.cob} />
      </div>
    </section>
  );
}
