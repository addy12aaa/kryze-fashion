import React, { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CategorySlug,
  ColorOption,
  CurrencyCode,
  FabricFilter,
  Product,
} from '../types';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  activeFabric: FabricFilter;
  onSelectFabric: (fabric: FabricFilter) => void;
  currency: CurrencyCode;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
}

const HOUSE_TABS: { label: string; slug: CategorySlug }[] = [
  { label: 'All Editions', slug: 'all' },
  { label: 'Men', slug: 'men' },
  { label: 'Women', slug: 'women' },
];

const FABRIC_TABS: FabricFilter[] = [
  'All',
  'Pure Leather',
  'Belgian Linen',
  'Egyptian Cotton',
  'Cashmere & Silk',
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  activeFabric,
  onSelectFabric,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const fabMatch = activeFabric === 'All' || p.fabricType === activeFabric;
      return catMatch && fabMatch;
    });
  }, [products, activeCategory, activeFabric]);

  const hasFilter = activeCategory !== 'all' || activeFabric !== 'All';

  return (
    <section
      id="collection"
      className="bg-noir py-20 sm:py-28 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-line">
        <div>
          <p className="text-[10px] tracking-[0.36em] uppercase text-gold font-medium mb-3">
            The Archive · Season MMXXVI
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-ivory leading-none">
            {activeCategory === 'men'
              ? 'Men’s '
              : activeCategory === 'women'
              ? 'Women’s '
              : 'Private '}
            <span className="italic gold-gradient-text">Collection</span>
          </h2>
        </div>

        {/* Strictly Two Categories Switcher (+ All) */}
        <div className="inline-flex border border-line bg-charcoal p-1 self-start md:self-auto">
          {HOUSE_TABS.map((tab) => {
            const active = activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => onSelectCategory(tab.slug)}
                className={`px-5 sm:px-7 py-2.5 text-[10px] tracking-[0.26em] uppercase font-medium transition-all duration-300 ${
                  active
                    ? 'bg-gold text-noir font-semibold'
                    : 'text-ivory/75 hover:text-gold'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material Filter Ribbon */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-line/60">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[9px] tracking-[0.28em] uppercase text-ash mr-2 shrink-0">
            Cloth:
          </span>
          {FABRIC_TABS.map((fab) => {
            const active = activeFabric === fab;
            return (
              <button
                key={fab}
                type="button"
                onClick={() => onSelectFabric(fab)}
                className={`px-4 py-1.5 text-[10px] tracking-[0.18em] uppercase whitespace-nowrap border transition-all duration-300 ${
                  active
                    ? 'border-gold text-gold bg-gold/10'
                    : 'border-line text-ivory/70 hover:border-gold/50 hover:text-ivory'
                }`}
              >
                {fab}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 shrink-0 text-[11px] text-ash">
          <span>
            <strong className="text-ivory font-medium">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'edition' : 'editions'}
          </span>
          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectFabric('All');
              }}
              className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-gold hover:text-ivory transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center border border-line bg-charcoal/40 mt-10">
          <p className="font-display text-3xl text-ivory mb-2">
            No editions match this selection
          </p>
          <p className="text-xs text-ash mb-6">
            Explore all Men’s and Women’s signature pieces.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSelectFabric('All');
            }}
            className="px-7 py-3 bg-gold text-noir text-[10px] tracking-[0.24em] uppercase font-semibold hover:bg-gold-light transition-colors"
          >
            View All Editions
          </button>
        </div>
      ) : (
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-7">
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
