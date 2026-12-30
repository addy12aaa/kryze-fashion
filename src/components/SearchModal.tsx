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

const TRENDING = ['Blazer', 'Hoodie', 'Sneakers', 'Kids', 'Leather Tote', 'Chelsea Boot'];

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
        p.category.toLowerCase().includes(q) ||
        p.customerType.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="fixed inset-0 bg-obsidian/55 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 bg-porcelain w-full border-b border-hairline shadow-2xl max-h-[85vh] flex flex-col animate-fade-in">
        {/* Search Input Header */}
        <div className="max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-6">
          <div className="flex items-center gap-4 border-b-2 border-obsidian pb-3">
            <Search className="w-5 h-5 text-obsidian shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blazers, hoodies, kids, sneakers, leather..."
              className="flex-1 bg-transparent text-lg sm:text-2xl font-display text-obsidian placeholder:text-graphite/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2 text-obsidian hover:text-terracotta transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Trending Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-[10px] tracking-[0.18em] uppercase text-graphite font-semibold mr-1">
              Trending:
            </span>
            {TRENDING.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-3 py-1 rounded-full bg-stonewarm text-[11px] text-obsidian hover:bg-obsidian hover:text-porcelain transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto border-t border-hairline">
          <div className="max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-6">
            <p className="text-[11px] tracking-[0.18em] uppercase text-graphite font-semibold mb-4">
              {query.trim() ? `${results.length} results for "${query}"` : 'Popular Pieces'}
            </p>

            {results.length === 0 ? (
              <p className="py-10 text-center text-sm text-graphite">
                No pieces matched your search. Try searching for "Blazer", "Hoodie", or "Kids".
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="group flex items-center gap-4 p-2.5 bg-white border border-hairline hover:border-obsidian text-left transition-colors"
                  >
                    <div className="w-16 h-20 bg-stonewarm shrink-0 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] tracking-[0.14em] uppercase text-graphite">
                        {product.customerType}
                      </p>
                      <h4 className="text-sm font-medium text-obsidian truncate group-hover:text-terracotta transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs font-semibold text-obsidian mt-1">
                        {formatPrice(product.priceUSD, currency)}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-graphite group-hover:text-terracotta shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
