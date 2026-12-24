import type { Timestamp } from 'firebase/firestore';

export type OrnamentCategory = 'gold' | 'silver' | 'diamond' | 'platinum';

export type OrnamentStatus = 'In Stock' | 'Hallmarked 916' | 'By Order' | 'Sold Out';

export interface Ornament {
  id: string;
  name: string;
  category: OrnamentCategory;
  ornamentType?: string;
  purity: string;
  weight: string;
  description: string;
  status: OrnamentStatus;
  imageUrl: string;
  images?: string[];
  sku: string;
  displayOrder: number;
  isPublished: boolean;
  ownerId: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface OrnamentFormInput {
  name: string;
  category: OrnamentCategory;
  ornamentType?: string;
  purity: string;
  weight: string;
  description: string;
  status: OrnamentStatus;
  imageUrl: string;
  images: string[];
  sku: string;
  displayOrder: number;
  isPublished: boolean;
}
