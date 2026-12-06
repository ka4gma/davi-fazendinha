import { scenes, type SceneId, type SlotId } from '../../config/characters';
import { CharacterGroup } from './CharacterGroup';

/**
 * Os pontos de uma cena. O elemento pai é o palco: precisa ser posicionado e definir --u (unidade)
 * e, se quiser, --cx (centro). A ordem de camadas com o cenário vem do z de cada ponto.
 */
export function CharacterScene({ scene, only = scenes[scene] }: { scene: SceneId; only?: SlotId[] }) {
  return <CharacterGroup ids={only} />;
}
