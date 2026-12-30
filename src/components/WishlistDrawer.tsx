import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { ColorOption, CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/currency';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currency: CurrencyCode;
  onRemove: (id: string) => void;
  onMoveToCart: (product: Product, size: string, color: ColorOption) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  products,
  currency,
  onRemove,
  onMoveToCart,
  onQuickView,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-charcoal border-l border-line h-full flex flex-col shadow-2xl animate-slide-in-right z-10">
        <div className="px-6 py-5 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-gold" strokeWidth={1.5} />
            <h2 className="font-display text-2xl font-light text-ivory">
              Saved ({products.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved"
            className="p-2 -mr-2 text-ivory/80 hover:text-gold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 border border-line flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-gold" strokeWidth={1.2} />
              </div>
              <p className="font-display text-2xl text-ivory font-light">No saved editions</p>
              <p className="text-xs text-ash mt-2 max-w-[230px] font-light">
                Reserve your favorite leather, linen, and silk silhouettes here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {products.map((product) => (
                <li key={product.id} className="py-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onQuickView(product);
                      onClose();
                    }}
                    className="w-20 h-24 shrink-0 bg-noir border border-line overflow-hidden"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-2">
                        <h3 className="font-display text-lg text-ivory leading-snug">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label="Remove"
                          className="text-ash hover:text-gold p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-gold mt-1">
                        {formatPrice(product.priceUSD, currency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onMoveToCart(
                          product,
                          product.sizes[Math.min(1, product.sizes.length - 1)],
                          product.colors[0]
                        );
                        onRemove(product.id);
                      }}
                      className="mt-2 py-2 px-3 bg-gold text-noir text-[10px] tracking-[0.18em] uppercase font-semibold hover:bg-gold-light transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      Move To Bag
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
