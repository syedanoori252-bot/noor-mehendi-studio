export type PageRoute = 'home' | 'services' | 'gallery' | 'shop' | 'contact';

export type ServiceCategory =
  | 'All'
  | 'Bridal'
  | 'Engagement & Sangeet'
  | 'Festive & Guests';

export interface ServicePackage {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  price: number;
  duration: string;
  coverage: string;
  description: string;
  highlights: string[];
  image: string;
  featured?: boolean;
}

export type GalleryCategory =
  | 'All Designs'
  | 'Rajasthani Bridal'
  | 'Arabic & Indo-Arabic'
  | 'Mandala & Minimal'
  | 'Feet & Ankle';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Designs'>;
  image?: string;
  motifType?: 'lotus-mandala' | 'peacock-jaal' | 'paisley-vine' | 'dome-jharokha';
  stainTone: string;
  applicationTime: string;
  notes: string;
}

export type ProductCategory = 'All' | 'Henna Cones' | 'Aftercare' | 'Bridal Kits';

export interface ProductVariant {
  label: string;
  price: number;
}

export interface HennaProduct {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'All'>;
  description: string;
  ingredients: string;
  shelfLife: string;
  image: string;
  variants: ProductVariant[];
  featured?: boolean;
}

export interface OrderBagItem {
  key: string;
  itemId: string;
  type: 'service' | 'product';
  title: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface CustomerOrderInfo {
  name: string;
  phone: string;
  eventOrDeliveryDate: string;
  addressOrVenue: string;
  notes: string;
}
