export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP';

export type CustomerType = 'All' | 'Women' | 'Men' | 'Kids' | 'Unisex';

export type CategorySlug =
  | 'all'
  | 'new-in'
  | 'women'
  | 'men'
  | 'kids'
  | 'streetwear'
  | 'footwear'
  | 'accessories';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'all' | 'new-in'>;
  customerType: Exclude<CustomerType, 'All'>;
  priceUSD: number;
  compareAtPriceUSD?: number;
  badge?: 'NEW' | 'BESTSELLER' | 'LIMITED' | '-20%' | 'ESSENTIAL';
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage: string;
  colors: ColorOption[];
  sizes: string[];
  description: string;
  fabric: string;
  care: string;
  fit: string;
  inStock: boolean;
  isNew?: boolean;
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

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  italicWord: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  targetCategory: CategorySlug;
  image: string;
  seasonTag: string;
}

export interface LookbookHotspot {
  id: string;
  productId: string;
  xPercent: number;
  yPercent: number;
  label: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  comment: string;
  productName: string;
  date: string;
}
