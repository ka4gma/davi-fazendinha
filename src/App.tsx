import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Dock, MusicButton } from './components/Dock/Dock';
import { GateTransition } from './components/GateTransition/GateTransition';
import { createMusic } from './lib/music';
import { Countdown } from './sections/Countdown/Countdown';
import { Farewell } from './sections/Farewell/Farewell';
import { Hero } from './sections/Hero/Hero';
import { Invitation } from './sections/Invitation/Invitation';
import { PartyDetails } from './sections/PartyDetails/PartyDetails';
import { RSVP } from './sections/RSVP/RSVP';

const scenes = ['inicio', 'convite', 'contagem', 'detalhes', 'presenca', 'festa'];

/** Qual cena cruza o meio da tela. */
function useCurrentScene() {
  const [current, setCurrent] = useState('inicio');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    scenes.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return current;
}

/** Música opcional: só começa por clique e para quando a aba fica oculta. */
function useMusic() {
  const [playing, setPlaying] = useState(false);
  const player = useRef<ReturnType<typeof createMusic> | null>(null);
  const toggle = useCallback(() => {
    player.current ??= createMusic();
    const next = !playing;
    setPlaying(next);
    /* se a música não carregar (sem rede, formato recusado), o botão volta a "tocar" */
    (next ? player.current.start() : player.current.stop()).catch(() => setPlaying(false));
  }, [playing]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden && player.current) {
        void player.current.stop();
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, []);
  return { playing, toggle };
}

function goToInvitation(behavior: ScrollBehavior) {
  document.getElementById('convite')?.scrollIntoView({ behavior, block: 'start' });
}
const focusInvitation = () => document.getElementById('convite-titulo')?.focus({ preventScroll: true });

export default function App() {
  const current = useCurrentScene();
  const music = useMusic();
  const [entry, setEntry] = useState<'idle' | 'zoom' | 'doors'>('idle');
  const zoom = useRef(0);

  const enter = () => {
    if (entry !== 'idle') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      goToInvitation('instant');
      focusInvitation();
      return;
    }
    setEntry('zoom');
    zoom.current = window.setTimeout(() => setEntry('doors'), 420);
  };
  useEffect(() => () => clearTimeout(zoom.current), []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#convite">
        Pular para o convite
      </a>
      <MusicButton playing={music.playing} onToggle={music.toggle} />
      <Hero entering={entry !== 'idle'} onEnter={enter} />
      <main>
        <Invitation />
        <Countdown />
        <PartyDetails />
        <RSVP />
      </main>
      <Farewell />
      <Dock visible={current !== 'inicio' && current !== 'festa'} current={current} />
      {entry === 'doors' && (
        <GateTransition
          onCovered={() => goToInvitation('instant')}
          onDone={() => {
            setEntry('idle');
            focusInvitation();
          }}
        />
      )}
    </MotionConfig>
  );
}
