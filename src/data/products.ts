import { HeroSlide, LookbookHotspot, Product, CustomerReview, CategorySlug } from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-01',
    eyebrow: 'AUTUMN / WINTER COLLECTION 04',
    title: 'Tailored For',
    italicWord: 'Every Era.',
    subtitle:
      'Architectural silhouettes, organic heavyweight fabrics, and timeless essentials engineered for women, men, kids, and the modern street.',
    primaryCta: 'Shop New Arrivals',
    secondaryCta: 'Explore Lookbook',
    targetCategory: 'new-in',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85',
    seasonTag: '01 / 03',
  },
  {
    id: 'slide-02',
    eyebrow: 'THE UNISEX STREET EDIT',
    title: 'Effortless Form,',
    italicWord: 'Zero Limits.',
    subtitle:
      'Garment-dyed organic fleece, structured cargo tailoring, and sculpted footwear designed for movement and quiet confidence.',
    primaryCta: 'Shop Streetwear',
    secondaryCta: 'View Essentials',
    targetCategory: 'streetwear',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85',
    seasonTag: '02 / 03',
  },
  {
    id: 'slide-03',
    eyebrow: 'KRYZE ATELIER',
    title: 'Modern Luxury',
    italicWord: 'Redefined.',
    subtitle:
      'Precision-cut blazers, fine-gauge merino layers, and full-grain leather goods crafted in limited small-batch runs.',
    primaryCta: 'Shop Tailored',
    secondaryCta: 'View Accessories',
    targetCategory: 'women',
    image:
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1800&q=85',
    seasonTag: '03 / 03',
  },
];

export const CATEGORY_CARDS: {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  count: string;
  image: string;
}[] = [
  {
    slug: 'women',
    title: 'Women',
    subtitle: 'Tailored blazers, silk layers & fluid silhouettes',
    count: '48 Pieces',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'men',
    title: 'Men',
    subtitle: 'Structured overshirts, wool coats & refined staples',
    count: '42 Pieces',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'streetwear',
    title: 'Streetwear',
    subtitle: 'Heavyweight hoodies, relaxed cargos & unisex drops',
    count: '36 Pieces',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'kids',
    title: 'Kids',
    subtitle: 'Soft organic knits & durable everyday adventure wear',
    count: '24 Pieces',
    image:
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'footwear',
    title: 'Footwear',
    subtitle: 'Architectural leather sneakers & suede chelsea boots',
    count: '18 Pieces',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85',
  },
  {
    slug: 'accessories',
    title: 'Accessories',
    subtitle: 'Full-grain totes, acetate eyewear & sculptural jewelry',
    count: '30 Pieces',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85',
  },
];

export const LOOKBOOK_IMAGE =
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=85';

export const EDITORIAL_SPLIT_IMAGE =
  'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=85';

export const PRODUCTS: Product[] = [
  {
    id: 'krz-001',
    sku: 'KRZ-W-BLZ-01',
    name: 'Aurelia Double-Breasted Blazer',
    subtitle: 'Sculpted Italian Wool Blend',
    category: 'women',
    customerType: 'Women',
    priceUSD: 248,
    badge: 'BESTSELLER',
    rating: 4.9,
    reviewsCount: 142,
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Porcelain Ivory', hex: '#EFECE4' },
      { name: 'Obsidian Black', hex: '#1B1B19' },
      { name: 'Warm Sand', hex: '#C8B9A6' },
    ],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    description:
      'Cut with an elongated shoulder and softly cinched waist, the Aurelia Blazer transitions seamlessly from boardroom meetings to late-evening dinners. Fully lined in breathable cupro.',
    fabric: '68% Virgin Wool, 29% Recycled Polyester, 3% Elastane',
    care: 'Dry clean only. Steam gently on low heat.',
    fit: 'Relaxed tailored fit. Take your usual size.',
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['blazer', 'tailored', 'office', 'formal', 'ivory', 'women', 'luxury'],
  },
  {
    id: 'krz-002',
    sku: 'KRZ-M-OVR-02',
    name: 'Vanguard Wool Overshirt',
    subtitle: 'Structured Charcoal Twill',
    category: 'men',
    customerType: 'Men',
    priceUSD: 185,
    badge: 'NEW',
    rating: 4.8,
    reviewsCount: 98,
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Deep Charcoal', hex: '#2D2E2C' },
      { name: 'Espresso', hex: '#3B2F28' },
      { name: 'Stone Grey', hex: '#8F8C84' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Designed as the ultimate layering piece, the Vanguard Overshirt blends sharp shirt-collar tailoring with the comforting weight of brushed twill wool and concealed horn buttons.',
    fabric: '75% Recycled Wool, 25% Organic Cotton',
    care: 'Spot clean or dry clean recommended.',
    fit: 'Boxy modern fit, designed to layer over knits.',
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['overshirt', 'jacket', 'mens', 'charcoal', 'layering', 'minimal'],
  },
  {
    id: 'krz-003',
    sku: 'KRZ-S-HOD-03',
    name: 'Kanso Heavyweight Boxy Hoodie',
    subtitle: '480gsm Garment-Dyed Organic Fleece',
    category: 'streetwear',
    customerType: 'Unisex',
    priceUSD: 118,
    compareAtPriceUSD: 148,
    badge: '-20%',
    rating: 4.9,
    reviewsCount: 316,
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Washed Olive', hex: '#4B5346' },
      { name: 'Carbon Fade', hex: '#262624' },
      { name: 'Raw Oat', hex: '#D8D0C3' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    description:
      'Engineered for structure without stiffness. Double-lined hood, dropped shoulders, zero drawstrings, and a custom enzyme wash that softens with every single wear.',
    fabric: '100% GOTS-Certified Organic Cotton (480gsm)',
    care: 'Machine wash cold inside out. Lay flat to dry.',
    fit: 'Oversized unisex silhouette. Size down for closer fit.',
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['hoodie', 'streetwear', 'unisex', 'oversized', 'olive', 'fleece', 'casual'],
  },
  {
    id: 'krz-004',
    sku: 'KRZ-K-KNT-04',
    name: 'Solstice Heirloom Knit Set',
    subtitle: 'Ultra-Soft Organic Cotton & Denim',
    category: 'kids',
    customerType: 'Kids',
    priceUSD: 74,
    badge: 'NEW',
    rating: 5.0,
    reviewsCount: 64,
    image:
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Oatmeal & Indigo', hex: '#C7B8A1' },
      { name: 'Terracotta Clay', hex: '#9E4A2C' },
      { name: 'Sage Mist', hex: '#9BA596' },
    ],
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    description:
      'Crafted for playtime and family portraits alike. Hypoallergenic chunky knit sweater paired with a durable organic denim overshirt that withstands endless adventures.',
    fabric: '100% Combed Organic Cotton',
    care: 'Machine wash gentle cold cycle.',
    fit: 'Comfortable relaxed fit with room to grow.',
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ['kids', 'sweater', 'denim', 'organic', 'children', 'knit'],
  },
  {
    id: 'krz-005',
    sku: 'KRZ-A-TOT-05',
    name: 'Sora Architectural Leather Tote',
    subtitle: 'Vegetable-Tanned Full-Grain Calfskin',
    category: 'accessories',
    customerType: 'Unisex',
    priceUSD: 295,
    badge: 'LIMITED',
    rating: 4.9,
    reviewsCount: 87,
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Cognac Amber', hex: '#8F4C28' },
      { name: 'Obsidian Noir', hex: '#141413' },
      { name: 'Taupe Stone', hex: '#9C8F82' },
    ],
    sizes: ['One Size'],
    description:
      'Hand-finished structured tote sized to hold a 16-inch laptop, daily journal, and essentials. Features magnetic brass closure, raw suede interior, and reinforced carry handles.',
    fabric: '100% Vegetable-Tanned Full-Grain Leather',
    care: 'Wipe with dry cloth; condition twice yearly.',
    fit: 'Dimensions: 40cm W × 31cm H × 14cm D.',
    inStock: true,
    isFeatured: true,
    tags: ['bag', 'tote', 'leather', 'accessories', 'cognac', 'unisex', 'work'],
  },
  {
    id: 'krz-006',
    sku: 'KRZ-F-SNK-06',
    name: 'Monolith Court Leather Sneaker',
    subtitle: 'Hand-Stitched Italian Nappa',
    category: 'footwear',
    customerType: 'Unisex',
    priceUSD: 215,
    badge: 'BESTSELLER',
    rating: 4.8,
    reviewsCount: 219,
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Alabaster Cream', hex: '#F0EDE6' },
      { name: 'Espresso Suede', hex: '#4B3A30' },
      { name: 'Triple Black', hex: '#161615' },
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description:
      'Minimalist low-top silhouette built on a custom sculpted rubber sole with memory-foam calfskin footbed. Zero loud logos, pure proportion.',
    fabric: 'Italian Nappa Leather Upper, Natural Rubber Sole',
    care: 'Clean with damp cloth and mild leather foam.',
    fit: 'True to EU sizing.',
    inStock: true,
    isFeatured: true,
    tags: ['sneakers', 'shoes', 'footwear', 'leather', 'white', 'unisex', 'minimal'],
  },
  {
    id: 'krz-007',
    sku: 'KRZ-W-TRN-07',
    name: 'Atelier Belted Wool Co-ord',
    subtitle: 'Double-Faced Cashmere Blend',
    category: 'women',
    customerType: 'Women',
    priceUSD: 380,
    badge: 'LIMITED',
    rating: 5.0,
    reviewsCount: 73,
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Camel Ochre', hex: '#B48E65' },
      { name: 'Porcelain Ivory', hex: '#ECE8DF' },
      { name: 'Charcoal Ink', hex: '#282826' },
    ],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'],
    description:
      'Hand-finished statement ensemble designed for fluid drape and effortless movement. Soft brushed texture with deep welt pockets and relaxed tailoring.',
    fabric: '85% Merino Wool, 15% Recycled Cashmere',
    care: 'Professional dry clean only.',
    fit: 'Generous modern drape. Belt to cinch silhouette.',
    inStock: true,
    isNew: true,
    tags: ['coat', 'trench', 'camel', 'winter', 'luxury', 'women', 'outerwear'],
  },
  {
    id: 'krz-008',
    sku: 'KRZ-M-BLZ-08',
    name: 'Sovereign Relaxed Suit Jacket',
    subtitle: 'Unstructured Espresso Flannel',
    category: 'men',
    customerType: 'Men',
    priceUSD: 265,
    compareAtPriceUSD: 330,
    badge: '-20%',
    rating: 4.8,
    reviewsCount: 54,
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Dark Espresso', hex: '#3D2E27' },
      { name: 'Slate Charcoal', hex: '#35373A' },
      { name: 'Oatmeal Melange', hex: '#C7BFB1' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Soft-shouldered unstructured blazer that pairs effortlessly with tailored wool trousers or relaxed weekend denim. Breathable half-canvas construction.',
    fabric: '96% Virgin Wool, 4% Silk',
    care: 'Dry clean only.',
    fit: 'Modern relaxed drape.',
    inStock: true,
    tags: ['blazer', 'suit', 'espresso', 'men', 'formal', 'tailored'],
  },
  {
    id: 'krz-009',
    sku: 'KRZ-S-TEE-09',
    name: 'Drift Heavyweight Essential Tee',
    subtitle: '280gsm Supima Organic Jersey',
    category: 'streetwear',
    customerType: 'Unisex',
    priceUSD: 58,
    badge: 'ESSENTIAL',
    rating: 4.7,
    reviewsCount: 164,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Warm Chalk', hex: '#EFECE6' },
      { name: 'Jet Black', hex: '#181817' },
      { name: 'Deep Moss', hex: '#414A3B' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    description:
      'The foundation of every wardrobe. Thick ribbed collar that never loses shape, slightly dropped shoulder, and silky-smooth combed organic cotton jersey.',
    fabric: '100% Organic Supima Cotton (280gsm)',
    care: 'Machine wash cold.',
    fit: 'Relaxed boxy everyday fit.',
    inStock: true,
    tags: ['tee', 'tshirt', 'essential', 'streetwear', 'white', 'unisex'],
  },
  {
    id: 'krz-010',
    sku: 'KRZ-F-BOT-10',
    name: 'Nocturne Suede Chelsea Boot',
    subtitle: 'Goodyear-Welted Storm Sole',
    category: 'footwear',
    customerType: 'Unisex',
    priceUSD: 285,
    badge: 'NEW',
    rating: 4.9,
    reviewsCount: 112,
    image:
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Espresso Suede', hex: '#47362C' },
      { name: 'Obsidian Calf', hex: '#171716' },
      { name: 'Sandstone', hex: '#B4A18B' },
    ],
    sizes: ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description:
      'Water-repellent Italian suede ankle boot featuring gusseted elastic sides, stacked leather heel, and a shock-absorbing commando micro-lug outsole.',
    fabric: 'Water-Repellent Italian Suede, Calfskin Lining',
    care: 'Brush with suede brush; protect with waterproof spray.',
    fit: 'True to size. Narrow-to-standard width.',
    inStock: true,
    isNew: true,
    tags: ['boots', 'chelsea', 'suede', 'footwear', 'winter', 'unisex'],
  },
  {
    id: 'krz-011',
    sku: 'KRZ-A-EYE-11',
    name: 'Kora Tortoiseshell Sunglasses',
    subtitle: 'Hand-Polished Japanese Acetate',
    category: 'accessories',
    customerType: 'Unisex',
    priceUSD: 155,
    badge: 'ESSENTIAL',
    rating: 4.8,
    reviewsCount: 91,
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Havana Tortoise', hex: '#5D3C24' },
      { name: 'Matte Onyx', hex: '#1C1C1B' },
      { name: 'Amber Crystal', hex: '#A87948' },
    ],
    sizes: ['One Size'],
    description:
      'Architectural rectangular frame carved from bio-acetate with UV400 polarized mineral glass lenses and custom five-barrel brass hinges.',
    fabric: 'Bio-Acetate Frame, Polarized Glass Lenses',
    care: 'Store in included vegan leather case.',
    fit: 'Universal medium fit (51–21–145mm).',
    inStock: true,
    tags: ['sunglasses', 'eyewear', 'accessories', 'tortoise', 'unisex'],
  },
  {
    id: 'krz-012',
    sku: 'KRZ-K-DNP-12',
    name: 'Everyday Studio Play Edit',
    subtitle: 'Soft-Washed Organic Cotton',
    category: 'kids',
    customerType: 'Kids',
    priceUSD: 62,
    compareAtPriceUSD: 78,
    badge: '-20%',
    rating: 4.9,
    reviewsCount: 47,
    image:
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=900&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
    colors: [
      { name: 'Classic Indigo', hex: '#3B4D63' },
      { name: 'Cream Ecru', hex: '#E8E2D5' },
    ],
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    description:
      'Built for active days and layering over hoodies or sweaters. Soft enzyme-washed cotton with durable stitching made to last season after season.',
    fabric: '98% Organic Cotton, 2% Comfort Elastane',
    care: 'Machine wash cold with like colors.',
    fit: 'Easy unisex kids fit.',
    inStock: true,
    tags: ['kids', 'denim', 'jacket', 'indigo', 'children', 'everyday'],
  },
];

export const LOOKBOOK_HOTSPOTS: LookbookHotspot[] = [
  {
    id: 'hs-1',
    productId: 'krz-001',
    xPercent: 28,
    yPercent: 44,
    label: 'Aurelia Double-Breasted Blazer',
  },
  {
    id: 'hs-2',
    productId: 'krz-005',
    xPercent: 46,
    yPercent: 60,
    label: 'Sora Leather Tote',
  },
  {
    id: 'hs-3',
    productId: 'krz-011',
    xPercent: 62,
    yPercent: 32,
    label: 'Kora Acetate Sunglasses',
  },
  {
    id: 'hs-4',
    productId: 'krz-006',
    xPercent: 72,
    yPercent: 76,
    label: 'Monolith Leather Sneaker',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Ananya Sharma',
    role: 'Creative Director',
    city: 'Mumbai',
    rating: 5,
    comment:
      'The Aurelia Blazer drapes better than pieces twice the price. Finally a brand that nails quiet luxury without feeling stiff or unwearable.',
    productName: 'Aurelia Double-Breasted Blazer',
    date: 'Verified Buyer · 2 weeks ago',
  },
  {
    id: 'rev-2',
    name: 'Marcus Sterling',
    role: 'Product Architect',
    city: 'London',
    rating: 5,
    comment:
      'The 480gsm Kanso Hoodie holds its boxy structure even after ten washes. I own it in all three colors now — unbeatable daily uniform.',
    productName: 'Kanso Heavyweight Boxy Hoodie',
    date: 'Verified Buyer · 1 month ago',
  },
  {
    id: 'rev-3',
    name: 'Elena & Sam Patel',
    role: 'Parents of Two',
    city: 'Toronto',
    rating: 5,
    comment:
      'Finding stylish, genuinely soft organic clothes for our kids alongside modern pieces for ourselves in one storefront is a game changer.',
    productName: 'Solstice Heirloom Knit Set',
    date: 'Verified Buyer · 3 weeks ago',
  },
  {
    id: 'rev-4',
    name: 'Kenji Takahashi',
    role: 'Industrial Designer',
    city: 'Tokyo',
    rating: 5,
    comment:
      'Zero loud branding, razor-sharp proportions, and packaging that feels like opening an art book. Monolith sneakers are my everyday pair.',
    productName: 'Monolith Court Leather Sneaker',
    date: 'Verified Buyer · 5 days ago',
  },
];
