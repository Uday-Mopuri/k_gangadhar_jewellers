import type { OrnamentCategory, OrnamentFormInput, OrnamentStatus } from '../types/ornament';

// Verbatim synchronized with firebase-blueprint.json & firestore.rules
export const BLUEPRINT_CONSTRAINTS = {
  ornament: {
    nameMin: 2,
    nameMax: 100,
    categories: ['gold', 'silver', 'diamond', 'platinum'] as const satisfies readonly OrnamentCategory[],
    ornamentTypeMax: 50,
    purityMin: 2,
    purityMax: 60,
    weightMin: 1,
    weightMax: 30,
    descriptionMin: 4,
    descriptionMax: 500,
    statuses: ['In Stock', 'Hallmarked 916', 'By Order', 'Sold Out'] as const satisfies readonly OrnamentStatus[],
    imageUrlMax: 200000,
    galleryImageUrlMax: 150000,
    maxImages: 6,
    imageUrlHttpMax: 1000,
    imageUrlHttpPattern: /^(https:\/\/.*|\/assets\/.*)$/,
    imageUrlDataPrefixPattern: /^data:image\/(jpeg|png|webp);base64,/,
    skuMin: 2,
    skuMax: 32,
    skuPattern: /^[a-zA-Z0-9_-]+$/,
    displayOrderMin: 0,
    displayOrderMax: 9999,
    idPattern: /^[a-zA-Z0-9_-]+$/,
    idMax: 128,
  },
} as const;

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof OrnamentFormInput, string>>;
  sanitized: OrnamentFormInput;
}

export function isValidOrnamentImageUrl(url: string, maxDataChars?: number): boolean {
  const c = BLUEPRINT_CONSTRAINTS.ornament;
  if (url === '') return true;
  if (c.imageUrlHttpPattern.test(url)) {
    return url.length <= c.imageUrlHttpMax;
  }
  if (c.imageUrlDataPrefixPattern.test(url)) {
    return url.length >= 30 && url.length <= (maxDataChars ?? c.imageUrlMax);
  }
  return false;
}

export function getOrnamentGallery(ornament: { imageUrl: string; images?: string[] }): string[] {
  const list = Array.isArray(ornament.images)
    ? ornament.images.filter((url) => typeof url === 'string' && url.trim().length > 0)
    : [];
  if (list.length > 0) return list;
  return ornament.imageUrl ? [ornament.imageUrl] : [];
}

export function validateOrnamentInput(input: OrnamentFormInput): ValidationResult {
  const c = BLUEPRINT_CONSTRAINTS.ornament;

  const rawImages = Array.isArray(input.images)
    ? input.images.map((u) => u.trim()).filter((u) => u.length > 0)
    : [];
  const trimmedFallback = input.imageUrl.trim();
  const normalizedImages =
    rawImages.length > 0
      ? rawImages.slice(0, c.maxImages)
      : trimmedFallback
      ? [trimmedFallback]
      : [];

  const sanitized: OrnamentFormInput = {
    name: input.name.trim().slice(0, c.nameMax),
    category: c.categories.includes(input.category) ? input.category : 'gold',
    ornamentType: (input.ornamentType ?? '').trim().slice(0, c.ornamentTypeMax),
    purity: input.purity.trim().slice(0, c.purityMax),
    weight: input.weight.trim().slice(0, c.weightMax),
    description: input.description.trim().slice(0, c.descriptionMax),
    status: c.statuses.includes(input.status) ? input.status : 'In Stock',
    imageUrl: normalizedImages[0] ?? '',
    images: normalizedImages,
    sku: input.sku.trim().toUpperCase().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, c.skuMax),
    displayOrder: Math.min(
      c.displayOrderMax,
      Math.max(c.displayOrderMin, Math.trunc(Number(input.displayOrder) || 0))
    ),
    isPublished: Boolean(input.isPublished),
  };

  const errors: Partial<Record<keyof OrnamentFormInput, string>> = {};

  if (sanitized.name.length < c.nameMin || sanitized.name.length > c.nameMax) {
    errors.name = `Name must be between ${c.nameMin} and ${c.nameMax} characters.`;
  }
  if (!c.categories.includes(sanitized.category)) {
    errors.category = 'Please choose a valid collection category.';
  }
  if ((sanitized.ornamentType?.length ?? 0) > c.ornamentTypeMax) {
    errors.ornamentType = `Ornament type must be ${c.ornamentTypeMax} characters or fewer.`;
  }
  if (sanitized.purity.length < c.purityMin || sanitized.purity.length > c.purityMax) {
    errors.purity = `Purity must be between ${c.purityMin} and ${c.purityMax} characters.`;
  }
  if (sanitized.weight.length < c.weightMin || sanitized.weight.length > c.weightMax) {
    errors.weight = `Weight must be between ${c.weightMin} and ${c.weightMax} characters.`;
  }
  if (
    sanitized.description.length < c.descriptionMin ||
    sanitized.description.length > c.descriptionMax
  ) {
    errors.description = `Description must be between ${c.descriptionMin} and ${c.descriptionMax} characters.`;
  }
  if (!c.statuses.includes(sanitized.status)) {
    errors.status = 'Please choose a valid availability status.';
  }
  if (rawImages.length > c.maxImages) {
    errors.images = `You can attach up to ${c.maxImages} photographs per ornament.`;
  } else if (
    sanitized.images.some((url) => !isValidOrnamentImageUrl(url, c.galleryImageUrlMax))
  ) {
    errors.images =
      'Each photograph must be an optimized JPG/PNG/WebP image or a valid https:// URL.';
  }
  if (!isValidOrnamentImageUrl(sanitized.imageUrl)) {
    errors.imageUrl =
      'Please upload a JPEG, PNG, or WebP photo or enter a valid https:// image URL.';
  }
  if (
    sanitized.sku.length < c.skuMin ||
    sanitized.sku.length > c.skuMax ||
    !c.skuPattern.test(sanitized.sku)
  ) {
    errors.sku = `SKU must be ${c.skuMin}–${c.skuMax} alphanumeric, hyphen, or underscore characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildDocumentIdFromSku(sku: string): string {
  const cleaned = sku
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
  const suffix = Math.random().toString(36).slice(2, 7);
  return cleaned ? `${cleaned}-${suffix}` : `kg-piece-${suffix}`;
}
