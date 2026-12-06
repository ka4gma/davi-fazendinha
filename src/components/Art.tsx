import type { ImgHTMLAttributes } from 'react';
import { art, type ArtName } from '../lib/art';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  name: ArtName;
  eager?: boolean;
};

/** Camada de ilustração. Decorativa por padrão (alt vazio). */
export function Art({ name, eager, alt = '', ...rest }: Props) {
  return <img {...art(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} {...rest} />;
}
