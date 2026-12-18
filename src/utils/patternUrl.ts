import type { Pattern } from '../types';

const BUNNY_ID = 'pat-mycrochify-sweet-bunny-slippers';
export const BUNNY_PATH = '/patterns/bunny-baby-slippers';

export function getPatternPath(pattern: Pattern): string {
  return pattern.id === BUNNY_ID ? BUNNY_PATH : pattern.id === 'pat-mycrochify-bear-baby-booties' ? '/patterns/bear-baby-booties' : pattern.id === 'pat-mycrochify-plush-animal-booties' ? '/patterns/plush-animal-baby-booties' : pattern.id === 'pat-1' ? '/patterns/vintage-rosebud-baby-booties' : pattern.id === 'pat-mycrochify-ladybug-poncho' ? '/patterns/baby-ladybug-poncho' : '/#pattern/' + pattern.slug;
}

export function getPatternUrl(pattern: Pattern): string {
  return new URL(getPatternPath(pattern), window.location.origin).href;
}
