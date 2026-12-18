import type { Ornament } from '../types/ornament';

export const KG_LOGO_URL = '/assets/aistudio/logo_c6c0e193.jpg';
export const WHATSAPP_NUMBER = '919502055378';

export interface CartEnquiryEntry {
  ornament: Pick<Ornament, 'name' | 'purity' | 'weight' | 'sku'>;
  quantity: number;
}

export function buildWhatsAppEnquiryUrl(ornament?: Pick<Ornament, 'name' | 'purity' | 'weight' | 'sku'>): string {
  const message = ornament
    ? `Namaste K. Gangadhar Jewellers, I would like to enquire about "${ornament.name}" (${ornament.purity}, ${ornament.weight}, SKU: ${ornament.sku}).`
    : 'Namaste K. Gangadhar Jewellers, I would like to enquire about your gold jewellery, silver articles, and bespoke pieces.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppCartMessage(items: CartEnquiryEntry[], customerNote?: string): string {
  if (items.length === 0) {
    return 'Namaste K. Gangadhar Jewellers, I would like to enquire about your gold jewellery, silver articles, and bespoke pieces.';
  }
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const lines = items.map(
    (entry, idx) =>
      `${idx + 1}. ${entry.ornament.name} (Qty: ${entry.quantity})\n   ${entry.ornament.purity} · ${entry.ornament.weight} · SKU: ${entry.ornament.sku}`
  );
  const noteTrimmed = customerNote?.trim();
  const header = `Namaste K. Gangadhar Jewellers, I would like to enquire about the following ${totalCount} ${
    totalCount === 1 ? 'piece' : 'pieces'
  }:`;
  return noteTrimmed
    ? `${header}\n\n${lines.join('\n')}\n\nNote: ${noteTrimmed}`
    : `${header}\n\n${lines.join('\n')}`;
}

export function buildWhatsAppCartEnquiryUrl(items: CartEnquiryEntry[], customerNote?: string): string {
  const message = buildWhatsAppCartMessage(items, customerNote);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// The 8 curated Stitch heritage pieces (used as storefront showcase before initial owner seeding, and for explicit one-time Firestore seeding)
export const HERITAGE_CATALOG_SEED: Omit<Ornament, 'ownerId' | 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'kg-silver-ganesh-murti',
    name: 'Silver Ganesh Murti',
    category: 'silver',
    purity: '92.5% Pure Silver',
    weight: '320g',
    description: 'Antique-finish casting idol crafted for home temples and auspicious gifting.',
    status: 'In Stock',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3Kx2bfVmN3bKPiCBpowHr3qU988KZUGFZocO7CbhSmWKl7qtN-oLOIeERMA9YjAvUSLByLNHKYPlEpOsKVcYQ12hXeYK7lDhhWMvjw9mcb3yqcHvipIHbQbmBeXSspj9lM5qLHiG5kco4dXHJTzZMbRoIKJRvrGUvpnruTaQRON8FMWWdGPu4IP8YZk4j3YfrO_5mVkPs_OHGbnM54CQm3ELPscbR8XJchUS7PThkezHB-gRdFEstDBh9z-k',
    sku: 'KG-SLV-001',
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: 'kg-silver-lakshmi-deepam',
    name: 'Lakshmi Deepam Pair',
    category: 'silver',
    purity: '81% Fine Silver',
    weight: '240g',
    description: 'Traditional oil lamps with hand-chased floral pedestal engravings.',
    status: 'In Stock',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3Kx2bfVmN3bKPiCBpowHr3qU988KZUGFZocO7CbhSmWKl7qtN-oLOIeERMA9YjAvUSLByLNHKYPlEpOsKVcYQ12hXeYK7lDhhWMvjw9mcb3yqcHvipIHbQbmBeXSspj9lM5qLHiG5kco4dXHJTzZMbRoIKJRvrGUvpnruTaQRON8FMWWdGPu4IP8YZk4j3YfrO_5mVkPs_OHGbnM54CQm3ELPscbR8XJchUS7PThkezHB-gRdFEstDBh9z-k',
    sku: 'KG-SLV-002',
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: 'kg-silver-pooja-thali',
    name: 'Royal Pooja Thali Set',
    category: 'silver',
    purity: '92.5% Pure Silver',
    weight: '650g',
    description: 'Seven-piece ceremonial thali with kalash, bell, and velvet presentation box.',
    status: 'In Stock',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3Kx2bfVmN3bKPiCBpowHr3qU988KZUGFZocO7CbhSmWKl7qtN-oLOIeERMA9YjAvUSLByLNHKYPlEpOsKVcYQ12hXeYK7lDhhWMvjw9mcb3yqcHvipIHbQbmBeXSspj9lM5qLHiG5kco4dXHJTzZMbRoIKJRvrGUvpnruTaQRON8FMWWdGPu4IP8YZk4j3YfrO_5mVkPs_OHGbnM54CQm3ELPscbR8XJchUS7PThkezHB-gRdFEstDBh9z-k',
    sku: 'KG-SLV-003',
    displayOrder: 3,
    isPublished: true,
  },
  {
    id: 'kg-gold-lakshmi-haram',
    name: 'Lakshmi Temple Haram',
    category: 'gold',
    purity: '22K BIS 916 Gold',
    weight: '54.2g',
    description: 'Heirloom temple necklace featuring sculpted Goddess Lakshmi motifs and ruby accents.',
    status: 'Hallmarked 916',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBU_Ka6iOMfEkRJCpJqrHTKTAAM0tHfbA7C4PcpmaEuwfgHqwQP35Lsvfh5CgPH8TldLavkodTtUMyw-qDEYif_5pCDpfeZLoeLVV81aLTM_R1xRZG99s6b5JbmzxWpERtGZhST06r5XrC8lgIkXdL1OeVIQk9BLu-CtWCWG1M9VIyVl2-n0KZpQ_2kFQvIWWtgPdD03zfUKoq-tHUTWEcYMi0R48jN8eKRAp-qJpOsW-dS0apRyAQyQlLkh1ii',
    sku: 'KG-GLD-001',
    displayOrder: 4,
    isPublished: true,
  },
  {
    id: 'kg-gold-kolhapuri-saaj',
    name: 'Kolhapuri Saaj Necklace',
    category: 'gold',
    purity: '22K BIS 916 Gold',
    weight: '38.6g',
    description: 'Iconic 21-pendant traditional antique bridal necklace crafted in 916 gold.',
    status: 'Hallmarked 916',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBU_Ka6iOMfEkRJCpJqrHTKTAAM0tHfbA7C4PcpmaEuwfgHqwQP35Lsvfh5CgPH8TldLavkodTtUMyw-qDEYif_5pCDpfeZLoeLVV81aLTM_R1xRZG99s6b5JbmzxWpERtGZhST06r5XrC8lgIkXdL1OeVIQk9BLu-CtWCWG1M9VIyVl2-n0KZpQ_2kFQvIWWtgPdD03zfUKoq-tHUTWEcYMi0R48jN8eKRAp-qJpOsW-dS0apRyAQyQlLkh1ii',
    sku: 'KG-GLD-002',
    displayOrder: 5,
    isPublished: true,
  },
  {
    id: 'kg-gold-antique-kangans',
    name: 'Antique Gold Kangans',
    category: 'gold',
    purity: '22K BIS 916 Gold',
    weight: '32.0g',
    description: 'Matched pair of filigree-worked bangles with screw-clasp heirloom construction.',
    status: 'Hallmarked 916',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBU_Ka6iOMfEkRJCpJqrHTKTAAM0tHfbA7C4PcpmaEuwfgHqwQP35Lsvfh5CgPH8TldLavkodTtUMyw-qDEYif_5pCDpfeZLoeLVV81aLTM_R1xRZG99s6b5JbmzxWpERtGZhST06r5XrC8lgIkXdL1OeVIQk9BLu-CtWCWG1M9VIyVl2-n0KZpQ_2kFQvIWWtgPdD03zfUKoq-tHUTWEcYMi0R48jN8eKRAp-qJpOsW-dS0apRyAQyQlLkh1ii',
    sku: 'KG-GLD-003',
    displayOrder: 6,
    isPublished: true,
  },
  {
    id: 'kg-bespoke-kundan-set',
    name: 'Bespoke Bridal Kundan Set',
    category: 'bespoke',
    purity: '22K Gold & Uncut Polki',
    weight: '68.0g',
    description: 'Custom-fitted bridal choker and jhumka suite crafted to order in 3–4 weeks.',
    status: 'By Order',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD43LFZ4kkj-JX5d2BbZhZXCyhQOFjCaGmygkV3RbdbXK2q3N634BbeJAZn0asnAH6trjFySg0PyWLtvAJ-ln3ukLpCQFc_qMNGXTkQQ_PcQmXe8a4927SrwfbWuodO4ex04yH20VAqFo9hF8AW-A_uyy4KF7TyYrWuc0aBbFTMBmvcu3OhSYz6Tbmd1zq70N1SYLWYtyzrFqkho1XMTnbwWvFCV5oD7TDSNJNFg0MBaihZ_bOEHLvuf-LU1g',
    sku: 'KG-BSP-001',
    displayOrder: 7,
    isPublished: true,
  },
  {
    id: 'kg-bespoke-temple-idol',
    name: 'Custom Temple Silver Idol',
    category: 'bespoke',
    purity: '92.5% Pure Silver',
    weight: '1.5kg+',
    description: 'Commissioned temple-scale murtis and prabhavali arches sculpted to specification.',
    status: 'By Order',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3Kx2bfVmN3bKPiCBpowHr3qU988KZUGFZocO7CbhSmWKl7qtN-oLOIeERMA9YjAvUSLByLNHKYPlEpOsKVcYQ12hXeYK7lDhhWMvjw9mcb3yqcHvipIHbQbmBeXSspj9lM5qLHiG5kco4dXHJTzZMbRoIKJRvrGUvpnruTaQRON8FMWWdGPu4IP8YZk4j3YfrO_5mVkPs_OHGbnM54CQm3ELPscbR8XJchUS7PThkezHB-gRdFEstDBh9z-k',
    sku: 'KG-BSP-002',
    displayOrder: 8,
    isPublished: true,
  },
];
