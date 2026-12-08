/** Avisa a música quando algum personagem está falando, para ela baixar o volume. */
type Listener = (speaking: boolean) => void;

const listeners = new Set<Listener>();

export function onSpeaking(listener: Listener) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function setSpeaking(speaking: boolean) {
  listeners.forEach((listener) => listener(speaking));
}
