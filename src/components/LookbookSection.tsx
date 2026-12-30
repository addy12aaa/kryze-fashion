import React, { useState } from 'react';
import { Plus, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_HOTSPOTS, LOOKBOOK_IMAGE } from '../data/products';
import { ColorOption, CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/currency';

interface LookbookSectionProps {
  products: Product[];
  currency: CurrencyCode;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({
  products,
  currency,
  onQuickView,
  onAddToCart,
}) => {
  const [activeHotspotId, setActiveHotspotId] = useState(LOOKBOOK_HOTSPOTS[0].id);

  const activeHotspot =
    LOOKBOOK_HOTSPOTS.find((h) => h.id === activeHotspotId) || LOOKBOOK_HOTSPOTS[0];
  const activeProduct = products.find((p) => p.id === activeHotspot.productId) || products[0];

  return (
    <section
      id="lookbook"
      className="bg-stonewarm py-16 sm:py-20 lg:py-24 border-y border-hairline"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold mb-2">
              Shop The Look
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-obsidian">
              Interactive <span className="italic font-light">Lookbook</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-graphite max-w-sm">
            Tap any marker on the campaign frame to inspect fabrics, compare silhouettes, and add directly to your bag.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive Editorial Image */}
          <div className="lg:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-obsidian">
            <img
              src={LOOKBOOK_IMAGE}
              alt="KRYZE Autumn Winter Shoppable Lookbook"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-obsidian/15 pointer-events-none" />

            {/* Hotspot Dots */}
            {LOOKBOOK_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  aria-label={`View ${spot.label}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isSelected
                      ? 'bg-terracotta text-white scale-110 shadow-xl ring-4 ring-white/40'
                      : 'bg-porcelain/95 text-obsidian hover:scale-110 hotspot-pulse'
                  }`}
                >
                  <Plus
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isSelected ? 'rotate-45' : ''
                    }`}
                  />
                </button>
              );
            })}

            <div className="hidden sm:flex items-center gap-2 absolute bottom-4 left-4 bg-obsidian/75 backdrop-blur-md text-porcelain px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
              Editorial 04 · City Minimalism
            </div>
          </div>

          {/* Active Spotlight Product Card */}
          <div className="lg:col-span-4 bg-porcelain border border-hairline p-5 sm:p-6 flex flex-col justify-between">
            <div key={activeProduct.id} className="animate-fade-in">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-graphite font-semibold mb-4">
                <span>Featured Piece</span>
                <span>
                  0{LOOKBOOK_HOTSPOTS.findIndex((h) => h.id === activeHotspotId) + 1} / 0
                  {LOOKBOOK_HOTSPOTS.length}
                </span>
              </div>

              <div
                onClick={() => onQuickView(activeProduct)}
                className="aspect-[4/3] lg:aspect-[3/4] max-h-[340px] w-full overflow-hidden bg-stonewarm mb-5 cursor-pointer group"
              >
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <p className="text-[10px] tracking-[0.18em] uppercase text-terracotta font-semibold mb-1">
                {activeProduct.customerType} · {activeProduct.category}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-obsidian leading-tight">
                {activeProduct.name}
              </h3>
              <p className="text-xs text-graphite mt-1.5 line-clamp-2 leading-relaxed">
                {activeProduct.description}
              </p>
              <p className="text-lg font-semibold text-obsidian mt-3">
                {formatPrice(activeProduct.priceUSD, currency)}
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onAddToCart(
                    activeProduct,
                    activeProduct.sizes[Math.min(1, activeProduct.sizes.length - 1)],
                    activeProduct.colors[0]
                  )
                }
                className="w-full py-3.5 bg-obsidian text-porcelain text-xs tracking-[0.16em] uppercase font-semibold hover:bg-terracotta transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add To Bag
              </button>
              <button
                type="button"
                onClick={() => onQuickView(activeProduct)}
                className="w-full py-3 border border-obsidian text-obsidian text-xs tracking-[0.16em] uppercase font-medium hover:bg-obsidian hover:text-porcelain transition-colors flex items-center justify-center gap-2"
              >
                View Details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {/* Quick switcher dots for mobile */}
              <div className="flex items-center justify-center gap-2 pt-2">
                {LOOKBOOK_HOTSPOTS.map((spot, idx) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    aria-label={`Select look item ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      spot.id === activeHotspotId
                        ? 'w-7 bg-obsidian'
                        : 'w-2 bg-hairline hover:bg-graphite'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
