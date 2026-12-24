import type { Ornament, OrnamentCategory } from '../types/ornament';

export const ORNAMENT_TYPES_BY_CATEGORY: Record<OrnamentCategory, readonly string[]> = {
  gold: [
    'Necklaces (long)',
    'Earrings',
    'Botu Billa',
    'Necklaces (short)',
    'Choker',
    'Jhumkas',
    'Bangles',
    'Vadanam',
    'Nose stud (Mukkupudaka)',
    'Chains',
    'Waist chain',
    'Watches',
    'Idols',
  ],
  silver: [
    'Chains',
    'Bracelets',
    'Choker',
    'Kadas',
    'Studs',
    'Earrings',
    'Rings',
    'Anklets',
    'Payal',
    'Waist Belt',
    'Hip chain',
    'Bangles',
    'Idols',
  ],
  diamond: [
    'Pendants',
    'Chains',
    'Necklaces (short)',
    'Necklaces (long)',
    'Chokers',
    'Vadanam',
    'Rings',
    'Tops',
    'Studs',
    'Bangles',
  ],
  platinum: [
    'Chains',
    'Kada',
    'Rings',
    'Bracelets',
  ],
};

const ORNAMENT_KEYWORDS: Record<string, readonly string[]> = {
  'Necklaces (long)': ['long necklace', 'haram', 'haaram', 'mala', 'kasula', 'mango mala', 'necklace'],
  'Necklaces (short)': ['short necklace', 'necklace', 'saaj', 'kanthi', 'kundan', 'haar'],
  Earrings: ['earring', 'ear ring', 'jhumka', 'jumka', 'chandbali'],
  'Botu Billa': ['botu', 'billa', 'bottu', 'maang tikka', 'tikka'],
  Choker: ['choker', 'chocker', 'kundan'],
  Chokers: ['choker', 'chocker', 'kundan'],
  Jhumkas: ['jhumka', 'jumka', 'jhumki'],
  Bangles: ['bangle', 'kangan', 'kada', 'valay'],
  Vadanam: ['vadanam', 'vaddanam', 'oddiyanam', 'waist belt'],
  'Nose stud (Mukkupudaka)': ['nose', 'mukkupudaka', 'mukku', 'nath', 'mookuthi'],
  Chains: ['chain', 'mangalsutra', 'thali'],
  'Waist chain': ['waist chain', 'kamarbandh', 'vaddanam', 'hip chain'],
  Watches: ['watch', 'timepiece'],
  Bracelets: ['bracelet', 'cuff'],
  Kadas: ['kada', 'kadas', 'kangan'],
  Kada: ['kada', 'kangan'],
  Studs: ['stud', 'ear stud', 'tops'],
  Tops: ['top', 'stud', 'earring'],
  Rings: ['ring', 'band'],
  Anklets: ['anklet', 'pajeb', 'payal', 'pattilu'],
  Payal: ['payal', 'anklet', 'pajeb', 'pattilu'],
  'Waist Belt': ['waist belt', 'vaddanam', 'vadanam', 'kamarbandh'],
  'Hip chain': ['hip chain', 'waist chain', 'vaddanam', 'kamarbandh'],
  Idols: ['idol', 'murti', 'moorti', 'ganesh', 'lakshmi', 'balaji', 'krishna'],
  Pendants: ['pendant', 'locket'],
};

export function matchesOrnamentType(
  ornament: Pick<Ornament, 'name' | 'description' | 'ornamentType'>,
  selectedType: string
): boolean {
  if (selectedType === 'all') return true;
  const target = selectedType.trim().toLowerCase();

  if (ornament.ornamentType && ornament.ornamentType.trim().length > 0) {
    return ornament.ornamentType.trim().toLowerCase() === target;
  }

  const haystack = `${ornament.name} ${ornament.description}`.toLowerCase();
  if (haystack.includes(target)) return true;

  const keywords = ORNAMENT_KEYWORDS[selectedType];
  if (!keywords) return false;
  return keywords.some((kw) => haystack.includes(kw));
}
