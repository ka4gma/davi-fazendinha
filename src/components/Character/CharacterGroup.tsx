import type { SlotId } from '../../config/characters';
import { CharacterSlot } from './CharacterSlot';

/** Vários pontos com entrada escalonada. */
export function CharacterGroup({ ids }: { ids: SlotId[] }) {
  return ids.map((id, order) => <CharacterSlot key={id} id={id} order={order} />);
}
