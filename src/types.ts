export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export type CategorySlug = 'all' | 'men' | 'women';

export type FabricFilter =
  | 'All'
  | 'Pure Leather'
  | 'Belgian Linen'
  | 'Egyptian Cotton'
  | 'Cashmere & Silk';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  editionNo: string;
  sku: string;
  name: string;
  subtitle: string;
  category: 'men' | 'women';
  fabricType: Exclude<FabricFilter, 'All'>;
  season: 'All Season' | 'Summer' | 'Winter';
  priceUSD: number;
  badge?: 'ATELIER' | 'LIMITED' | 'SIGNATURE' | 'BESPOKE';
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage: string;
  colors: ColorOption[];
  sizes: string[];
  description: string;
  fabric: string;
  origin: string;
  care: string;
  fit: string;
  isFeatured?: boolean;
  tags: string[];
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: string;
  selectedColor: ColorOption;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  comment: string;
  productName: string;
}
