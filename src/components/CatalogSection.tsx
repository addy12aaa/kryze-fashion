import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, RotateCcw, Grid2X2, LayoutGrid } from 'lucide-react';
import {
  CategorySlug,
  ColorOption,
  CurrencyCode,
  CustomerType,
  Product,
} from '../types';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  currency: CurrencyCode;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
}

const CATEGORY_TABS: { label: string; slug: CategorySlug }[] = [
  { label: 'All', slug: 'all' },
  { label: 'New In', slug: 'new-in' },
  { label: 'Women', slug: 'women' },
  { label: 'Men', slug: 'men' },
  { label: 'Streetwear', slug: 'streetwear' },
  { label: 'Kids', slug: 'kids' },
  { label: 'Footwear', slug: 'footwear' },
  { label: 'Accessories', slug: 'accessories' },
];

const CUSTOMER_TYPES: CustomerType[] = ['All', 'Women', 'Men', 'Kids', 'Unisex'];

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  const [customerFilter, setCustomerFilter] = useState<CustomerType>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(400);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [compactGrid, setCompactGrid] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory === 'new-in') {
      list = list.filter((p) => p.isNew);
    } else if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (customerFilter !== 'All') {
      list = list.filter((p) => p.customerType === customerFilter);
    }

    list = list.filter((p) => p.priceUSD <= maxPrice);

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.priceUSD - b.priceUSD);
        break;
      case 'price-desc':
        list.sort((a, b) => b.priceUSD - a.priceUSD);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return list;
  }, [products, activeCategory, customerFilter, sortBy, maxPrice]);

  const hasActiveFilters =
    activeCategory !== 'all' || customerFilter !== 'All' || maxPrice < 400;

  const resetAll = () => {
    onSelectCategory('all');
    setCustomerFilter('All');
    setMaxPrice(400);
    setSortBy('featured');
  };

  return (
    <section
      id="catalog"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 border-t border-hairline"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold mb-2">
            The Edit · Season 04
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-obsidian">
            Featured <span className="italic font-light">Collection</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-graphite">
          Showing <span className="font-semibold text-obsidian">{filteredProducts.length}</span>{' '}
          {filteredProducts.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      {/* Category Ribbon + Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-hairline">
        {/* Scrollable Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => onSelectCategory(tab.slug)}
                className={`px-4 py-2 text-[11px] tracking-[0.14em] uppercase font-medium whitespace-nowrap rounded-full transition-all duration-200 border ${
                  active
                    ? 'bg-obsidian text-porcelain border-obsidian'
                    : 'bg-transparent text-obsidian/80 border-hairline hover:border-obsidian'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase font-medium border transition-colors ${
              filtersOpen
                ? 'bg-stonewarm border-obsidian text-obsidian'
                : 'border-hairline text-obsidian hover:border-obsidian'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase font-medium bg-transparent border border-hairline text-obsidian focus:outline-none focus:border-obsidian cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <div className="hidden lg:flex items-center border border-hairline">
            <button
              type="button"
              onClick={() => setCompactGrid(false)}
              aria-label="3 column grid"
              className={`p-2 transition-colors ${
                !compactGrid ? 'bg-obsidian text-porcelain' : 'text-graphite hover:text-obsidian'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCompactGrid(true)}
              aria-label="4 column grid"
              className={`p-2 transition-colors ${
                compactGrid ? 'bg-obsidian text-porcelain' : 'text-graphite hover:text-obsidian'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      {filtersOpen && (
        <div className="py-5 px-5 sm:px-6 bg-stonewarm/70 border-b border-hairline grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-graphite font-semibold mb-2.5">
              Customer Type
            </p>
            <div className="flex flex-wrap gap-2">
              {CUSTOMER_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setCustomerFilter(type)}
                  className={`px-3.5 py-1.5 text-xs border transition-colors ${
                    customerFilter === type
                      ? 'bg-obsidian text-porcelain border-obsidian'
                      : 'bg-white border-hairline text-obsidian hover:border-obsidian'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[10px] tracking-[0.2em] uppercase text-graphite font-semibold">
                Max Price (USD Base)
              </p>
              <span className="text-xs font-semibold text-obsidian">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={60}
              max={400}
              step={20}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-terracotta cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-graphite mt-1">
              <span>$60</span>
              <span>$400+</span>
            </div>
          </div>

          <div className="flex items-end justify-start lg:justify-end">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase font-semibold text-terracotta hover:text-obsidian transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset All Filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-stonewarm/40 mt-8">
          <p className="font-display text-3xl text-obsidian mb-2">
            No matching pieces found
          </p>
          <p className="text-sm text-graphite mb-6">
            Try adjusting your filters or explore our full seasonal edit.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="px-7 py-3 bg-obsidian text-porcelain text-xs tracking-[0.16em] uppercase font-semibold hover:bg-terracotta transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={`mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-11 lg:gap-x-6 ${
            compactGrid ? 'lg:grid-cols-4' : 'lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currency={currency}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
};
