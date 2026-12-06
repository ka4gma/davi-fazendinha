import { BookOpen, Hourglass, MapPin, MessageCircle, Volume2, VolumeX } from 'lucide-react';
import styles from './Dock.module.css';

const stops = [
  { id: 'convite', label: 'Convite', Icon: BookOpen },
  { id: 'contagem', label: 'Contagem', Icon: Hourglass },
  { id: 'detalhes', label: 'Detalhes', Icon: MapPin },
  { id: 'presenca', label: 'Presença', Icon: MessageCircle },
];

export function Dock({ visible, current }: { visible: boolean; current: string }) {
  return (
    <nav className={styles.dock} data-visible={visible} aria-label="Cenas do convite" inert={!visible}>
      {stops.map(({ id, label, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
          <Icon aria-hidden="true" size={20} strokeWidth={2.4} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function MusicButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const Icon = playing ? Volume2 : VolumeX;
  return (
    <button type="button" className={styles.music} data-playing={playing} onClick={onToggle}>
      <Icon aria-hidden="true" size={21} strokeWidth={2.4} />
      <span>{playing ? 'Pausar música' : 'Tocar música'}</span>
    </button>
  );
}
