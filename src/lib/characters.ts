import { characters, type CharacterId } from '../config/characters.ts';

export type CharacterState = 'image' | 'placeholder' | 'hidden';

/** As marcas de lugar existem só durante o desenvolvimento: o convite publicado nunca as mostra. */
export function characterState(id: CharacterId | null, files: readonly string[], development: boolean): CharacterState {
  if (id === null) return 'hidden';
  if (files.includes(characters[id].file)) return 'image';
  return development ? 'placeholder' : 'hidden';
}
