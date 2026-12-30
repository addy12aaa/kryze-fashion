import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/currency';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
}

const TRENDING = ['Leather', 'Linen', 'Egyptian Cotton', 'Silk Gown', 'Tuxedo', 'Cashmere'];

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  currency,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.fabricType.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 bg-charcoal w-full border-b border-line shadow-2xl max-h-[85vh] flex flex-col animate-fade-in">
        <div className="max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-6">
          <div className="flex items-center gap-4 border-b border-gold/50 pb-3">
            <Search className="w-5 h-5 text-gold shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pure leather, Belgian linen, silk gowns..."
              className="flex-1 bg-transparent text-lg sm:text-2xl font-display text-ivory placeholder:text-ash/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2 text-ivory/80 hover:text-gold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-[9px] tracking-[0.26em] uppercase text-gold mr-1">
              Curated:
            </span>
            {TRENDING.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-3 py-1 border border-line text-[10px] tracking-wider text-ivory/80 hover:border-gold hover:text-gold transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto border-t border-line">
          <div className="max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="group flex items-center gap-4 p-2.5 bg-noir border border-line hover:border-gold text-left transition-colors"
                >
                  <div className="w-16 h-20 bg-espresso shrink-0 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-gold">
                      {product.category} · {product.fabricType}
                    </p>
                    <h4 className="font-display text-lg text-ivory truncate group-hover:text-gold">
                      {product.name}
                    </h4>
                    <p className="text-xs text-ivory/80 mt-0.5">
                      {formatPrice(product.priceUSD, currency)}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ash group-hover:text-gold shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
