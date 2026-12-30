import { Product, CustomerReview } from '../types';

export const HERO_MEDIA = {
  men: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
  women: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
  atelier: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1800&q=85',
  showcase: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=85',
  lifestyle: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=85',
};

export const HERO_SLIDES = [
  {
    id: '01',
    code: '01 / 04',
    eyebrow: 'K R Y Z E',
    titleTop: 'Luxury',
    titleBottom: 'Beyond Time',
    subtitle: 'Premium Fashion for the Modern You.',
    tags: 'Classic  •  Elegant  •  Exclusive',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1800&q=85',
    target: 'all' as const,
  },
  {
    id: '02',
    code: '02 / 04',
    eyebrow: 'PURE LEATHER HOUSE',
    titleTop: 'Forged in',
    titleBottom: 'Tuscan Hide',
    subtitle: 'Vegetable-tanned full-grain jackets engineered for generations.',
    tags: 'Full-Grain  •  Hand-Cut  •  Numbered',
    image:
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=1800&q=85',
    target: 'men' as const,
  },
  {
    id: '03',
    code: '03 / 04',
    eyebrow: 'WOMEN’S COUTURE',
    titleTop: 'Grace in',
    titleBottom: 'Every Detail',
    subtitle: 'Mulberry silk, tailored leather & crisp Giza cotton elegance.',
    tags: 'Silk  •  Tailored  •  Timeless',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=85',
    target: 'women' as const,
  },
  {
    id: '04',
    code: '04 / 04',
    eyebrow: 'SUMMER HERITAGE',
    titleTop: 'Breathe',
    titleBottom: 'Pure Luxury',
    subtitle: 'Certified Belgian flax linen & extra-long-staple Egyptian cotton.',
    tags: 'Linen  •  Cotton  •  All Season',
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1800&q=85',
    target: 'men' as const,
  },
];

export const FABRIC_PILLARS = [
  {
    id: 'leather',
    title: 'LEATHER',
    tagline: 'Pure Leather. Timeless Class.',
    image:
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=900&q=85',
    filter: 'Pure Leather' as const,
  },
  {
    id: 'linen',
    title: 'LINEN',
    tagline: 'Breathe Luxury. Feel Fresh.',
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
    filter: 'Belgian Linen' as const,
  },
  {
    id: 'cotton',
    title: 'COTTON',
    tagline: 'Pure Comfort. Pure Style.',
    image:
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85',
    filter: 'Egyptian Cotton' as const,
  },
  {
    id: 'premium',
    title: 'PREMIUM',
    tagline: 'Exclusive Designs.',
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85',
    filter: 'Cashmere & Silk' as const,
  },
];

export const PRODUCTS: Product[] = [
  // ============ MEN (5 Bespoke Pieces) ============
  {
    id: 'mk-m-01',
    editionNo: 'NO. 01',
    sku: 'MK-M-LTH-01',
    name: 'Valerio Full-Grain Leather Jacket',
    subtitle: 'Hand-Cut Tuscan Lambskin · Horn Hardware',
    category: 'men',
    fabricType: 'Pure Leather',
    season: 'All Season',
    priceUSD: 1280,
    badge: 'SIGNATURE',
    rating: 5.0,
    reviewsCount: 64,
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Obsidian Noir', hex: '#141413' },
      { name: 'Burnished Cognac', hex: '#6B3E26' },
      { name: 'Deep Espresso', hex: '#2F231C' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Individually numbered and cut from a single Tuscan lambskin hide. Minimal collar architecture, brushed champagne-gold concealed zippers, and Bemberg silk-touch lining.',
    fabric: '100% Pure Vegetable-Tanned Tuscan Lambskin Leather',
    origin: 'Handcrafted in Florence, Italy',
    care: 'Specialist leather clean only. Store on wide cedar hanger.',
    fit: 'Structured tailored silhouette. True to size.',
    isFeatured: true,
    tags: ['leather', 'jacket', 'men', 'luxury', 'winter', 'black'],
  },
  {
    id: 'mk-m-02',
    editionNo: 'NO. 02',
    sku: 'MK-M-LIN-02',
    name: 'Riviera Double-Breasted Linen Suit',
    subtitle: '210gsm Unbleached Belgian Flax',
    category: 'men',
    fabricType: 'Belgian Linen',
    season: 'Summer',
    priceUSD: 890,
    badge: 'ATELIER',
    rating: 4.9,
    reviewsCount: 52,
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Warm Sand', hex: '#C6B49B' },
      { name: 'Royal Ivory', hex: '#EDE7DC' },
      { name: 'Midnight Slate', hex: '#24272B' },
    ],
    sizes: ['38', '40', '42', '44', '46'],
    description:
      'Soft-shouldered half-canvas tailoring cut from breathable Belgian linen. Engineered for effortless poise at summer estates, private yachts, and destination soirées.',
    fabric: '100% Pure Long-Staple Belgian Linen (210 GSM)',
    origin: 'Tailored in Naples, Italy',
    care: 'Dry clean or gentle cold steam.',
    fit: 'Classic relaxed Neapolitan drape.',
    isFeatured: true,
    tags: ['linen', 'suit', 'summer', 'men', 'tailored', 'bespoke'],
  },
  {
    id: 'mk-m-03',
    editionNo: 'NO. 03',
    sku: 'MK-M-COT-03',
    name: 'Sovereign Egyptian Cotton Shirt',
    subtitle: '140s Two-Ply Giza Poplin · Mother-of-Pearl',
    category: 'men',
    fabricType: 'Egyptian Cotton',
    season: 'Summer',
    priceUSD: 285,
    badge: 'BESPOKE',
    rating: 5.0,
    reviewsCount: 118,
    image:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Alabaster White', hex: '#F4F1EB' },
      { name: 'Champagne Ecru', hex: '#DFD2BC' },
      { name: 'Obsidian Ink', hex: '#1A1918' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Spun from rare Giza 45 Egyptian cotton with genuine Australian mother-of-pearl buttons and single-needle French seams. Silky cool in peak summer heat.',
    fabric: '100% Giza 45 Two-Ply Egyptian Cotton',
    origin: 'Crafted in Milan, Italy',
    care: 'Cold delicate wash; press while slightly damp.',
    fit: 'Refined slim-classic gentleman cut.',
    isFeatured: true,
    tags: ['cotton', 'shirt', 'summer', 'men', 'egyptian', 'classic'],
  },
  {
    id: 'mk-m-04',
    editionNo: 'NO. 04',
    sku: 'MK-M-CSH-04',
    name: 'Monarch Cashmere-Wool Tuxedo',
    subtitle: 'Peak Satin Lapel · Super 180s Finish',
    category: 'men',
    fabricType: 'Cashmere & Silk',
    season: 'Winter',
    priceUSD: 1450,
    badge: 'LIMITED',
    rating: 5.0,
    reviewsCount: 41,
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Noir Onyx', hex: '#111110' },
      { name: 'Imperial Charcoal', hex: '#2D2C2A' },
    ],
    sizes: ['38', '40', '42', '44', '46'],
    description:
      'Command every black-tie room. Sculpted peak lapels wrapped in pure Como silk satin over a featherlight virgin wool and Inner Mongolian cashmere blend.',
    fabric: '72% Super 180s Virgin Wool, 18% Cashmere, 10% Silk',
    origin: 'Hand-Finished in Savile Row Atelier',
    care: 'Dry clean only.',
    fit: 'Sharp architectural evening fit.',
    isFeatured: true,
    tags: ['suit', 'tuxedo', 'cashmere', 'silk', 'men', 'royal', 'evening'],
  },
  {
    id: 'mk-m-05',
    editionNo: 'NO. 05',
    sku: 'MK-M-LTH-05',
    name: 'Aurelius Leather Trench Coat',
    subtitle: 'Full-Length Matte Calfskin Outerwear',
    category: 'men',
    fabricType: 'Pure Leather',
    season: 'Winter',
    priceUSD: 1620,
    badge: 'LIMITED',
    rating: 4.9,
    reviewsCount: 29,
    image:
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Raven Black', hex: '#121211' },
      { name: 'Chestnut Bark', hex: '#4C3325' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'An unmistakable heirloom statement coat featuring clean storm-flap tailoring, concealed placket, and supple full-grain calfskin that moves like draped wool.',
    fabric: '100% Pure Full-Grain Calfskin Leather',
    origin: 'Handcrafted in Tuscany, Italy',
    care: 'Professional leather care only.',
    fit: 'Generous overcoat drape designed over suits.',
    isFeatured: false,
    tags: ['leather', 'coat', 'trench', 'men', 'winter', 'luxury'],
  },

  // ============ WOMEN (5 Bespoke Pieces) ============
  {
    id: 'mk-w-01',
    editionNo: 'NO. 06',
    sku: 'MK-W-CSH-01',
    name: 'Imperiale Ivory Silk Gown',
    subtitle: 'Heavyweight Mulberry Silk Charmeuse',
    category: 'women',
    fabricType: 'Cashmere & Silk',
    season: 'All Season',
    priceUSD: 1120,
    badge: 'SIGNATURE',
    rating: 5.0,
    reviewsCount: 83,
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Champagne Gold', hex: '#C9A96E' },
      { name: 'Obsidian Silk', hex: '#141312' },
      { name: 'Pearl Ivory', hex: '#F2ECE2' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Bias-cut in luminous 30-momme mulberry silk so it pours like liquid gold over the silhouette. Finished with delicate hand-rolled French hems and invisible silk closure.',
    fabric: '100% Grade-6A Mulberry Silk Charmeuse',
    origin: 'Atelier Crafted in Como, Italy',
    care: 'Gentle specialist dry clean.',
    fit: 'Fluid bias-cut silhouette with graceful drape.',
    isFeatured: true,
    tags: ['silk', 'gown', 'dress', 'women', 'royal', 'evening', 'luxury'],
  },
  {
    id: 'mk-w-02',
    editionNo: 'NO. 07',
    sku: 'MK-W-LTH-02',
    name: 'Duchess Tailored Coat & Edit',
    subtitle: 'Structured Wool & Pure Leather Trim',
    category: 'women',
    fabricType: 'Pure Leather',
    season: 'Winter',
    priceUSD: 980,
    badge: 'ATELIER',
    rating: 4.9,
    reviewsCount: 76,
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Royal Camel', hex: '#B48D60' },
      { name: 'Noir Leather', hex: '#161514' },
      { name: 'Antique Ivory', hex: '#EFEAE0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Sharp Parisian architectural shoulders meet butter-soft full-grain leather belt and lapel detailing. Timeless aristocratic authority for autumn and winter evenings.',
    fabric: 'Virgin Wool & Pure Full-Grain Italian Leather Trim',
    origin: 'Hand-Finished in Paris, France',
    care: 'Specialist dry clean only.',
    fit: 'Sculpted tailored fit with cinched waist sash.',
    isFeatured: true,
    tags: ['leather', 'coat', 'blazer', 'women', 'winter', 'luxury'],
  },
  {
    id: 'mk-w-03',
    editionNo: 'NO. 08',
    sku: 'MK-W-COT-03',
    name: 'Cote d’Azur Egyptian Cotton Ensemble',
    subtitle: 'Crisp Hand-Loomed Giza Poplin',
    category: 'women',
    fabricType: 'Egyptian Cotton',
    season: 'Summer',
    priceUSD: 540,
    badge: 'BESPOKE',
    rating: 4.9,
    reviewsCount: 94,
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Sunlit Ivory', hex: '#F3EEE4' },
      { name: 'Sandstone Gold', hex: '#CEBA9B' },
      { name: 'Noir Cotton', hex: '#1A1A18' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Effortless old-money summer elegance. Crafted from luminous long-staple Egyptian cotton engineered for featherlight breathability in sunlit destinations.',
    fabric: '100% Pure Giza Egyptian Cotton Poplin',
    origin: 'Crafted in Lake Como, Italy',
    care: 'Machine wash delicate cold or steam.',
    fit: 'Breezy tailored summer silhouette.',
    isFeatured: true,
    tags: ['cotton', 'summer', 'women', 'ivory', 'egyptian', 'classic'],
  },
  {
    id: 'mk-w-04',
    editionNo: 'NO. 09',
    sku: 'MK-W-LIN-04',
    name: 'Siena Pure Linen Resort Dress',
    subtitle: '200gsm Belgian Flax · Sculpted Drape',
    category: 'women',
    fabricType: 'Belgian Linen',
    season: 'Summer',
    priceUSD: 620,
    badge: 'ATELIER',
    rating: 5.0,
    reviewsCount: 68,
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Porcelain Linen', hex: '#F1ECE1' },
      { name: 'Warm Terracotta', hex: '#9E5B40' },
      { name: 'Olive Heritage', hex: '#4B5041' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Graceful floor-skimming proportions tailored from enzyme-softened Belgian flax. Clean lines, concealed side pockets, and naturally cooling luxury for warm climates.',
    fabric: '100% Certified Belgian Flax Linen (200 GSM)',
    origin: 'Tailored in Lisbon, Portugal',
    care: 'Cold hand wash or dry clean.',
    fit: 'Fluid empire silhouette.',
    isFeatured: true,
    tags: ['linen', 'dress', 'summer', 'women', 'resort', 'luxury'],
  },
  {
    id: 'mk-w-05',
    editionNo: 'NO. 10',
    sku: 'MK-W-CSH-05',
    name: 'Élysée Cashmere Trench & Drape',
    subtitle: 'Double-Faced Hand-Stitched Cashmere',
    category: 'women',
    fabricType: 'Cashmere & Silk',
    season: 'Winter',
    priceUSD: 1380,
    badge: 'LIMITED',
    rating: 5.0,
    reviewsCount: 47,
    image:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
    colors: [
      { name: 'Champagne Beige', hex: '#D4C3A8' },
      { name: 'Jet Obsidian', hex: '#141312' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Reversible hand-sewn double-faced cashmere crafted with 18 hours of invisible pick-stitching. Featherlight warmth with unmistakable regal poise.',
    fabric: '90% Pure Inner Mongolian Cashmere, 10% Mulberry Silk',
    origin: 'Hand-Finished in Biella, Italy',
    care: 'Specialist dry clean only.',
    fit: 'Relaxed wrap silhouette with tonal sash.',
    isFeatured: false,
    tags: ['cashmere', 'coat', 'silk', 'women', 'winter', 'royal'],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Vikramaditya Rao',
    role: 'Private Equity Partner',
    city: 'Mumbai',
    rating: 5,
    comment:
      'The Valerio Tuscan Leather Jacket has a weight and scent that rivals heritage European houses three times the price. Truly royal craftsmanship.',
    productName: 'Valerio Full-Grain Leather Jacket',
  },
  {
    id: 'rev-2',
    name: 'Meera Kapoor',
    role: 'Art Gallery Director',
    city: 'New Delhi',
    rating: 5,
    comment:
      'The Imperiale Silk Gown drapes like pure liquid gold. Arrived in a matte obsidian keepsake box with a numbered authenticity certificate.',
    productName: 'Imperiale Ivory Silk Gown',
  },
  {
    id: 'rev-3',
    name: 'Arjun & Priya Malhotra',
    role: 'Architects',
    city: 'London',
    rating: 5,
    comment:
      'We live in the Riviera Belgian Linen suit and Cote d’Azur Egyptian cotton every summer. Unmatched breathability and razor-sharp old-money tailoring.',
    productName: 'Riviera Double-Breasted Linen Suit',
  },
];
