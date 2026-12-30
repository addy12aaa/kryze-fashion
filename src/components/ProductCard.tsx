import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { Product, CurrencyCode, ColorOption } from '../types';
import { formatPrice } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [hovered, setHovered] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const handleQuickAdd = (size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, size, selectedColor);
    setAddedFeedback(size);
    setTimeout(() => setAddedFeedback(null), 1300);
  };

  return (
    <article
      className="group flex flex-col bg-charcoal/60 border border-line/80 hover:border-gold/60 transition-all duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Stage */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[3/4] overflow-hidden bg-espresso cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out brightness-[0.88] ${
            hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />
        <img
          src={product.secondaryImage}
          alt={`${product.name} alternate view`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out brightness-[0.9] ${
            hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-noir/20 pointer-events-none" />

        {/* Edition Number + Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <span className="font-crest text-[9px] tracking-[0.22em] px-2.5 py-1 bg-noir/80 backdrop-blur-sm text-gold border border-gold/30">
            {product.editionNo}
          </span>
          {product.badge && (
            <span className="text-[9px] tracking-[0.22em] uppercase px-2 py-1 bg-gold/95 text-noir font-semibold">
              {product.badge}
            </span>
          )}
        </div>

        {/* Top-Right Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? 'Remove from saved' : 'Save piece'}
            className={`w-8 h-8 flex items-center justify-center backdrop-blur-sm border transition-all duration-300 ${
              isWishlisted
                ? 'bg-gold text-noir border-gold'
                : 'bg-noir/70 text-ivory border-line hover:border-gold hover:text-gold'
            }`}
          >
            <Heart
              className="w-3.5 h-3.5"
              fill={isWishlisted ? 'currentColor' : 'none'}
              strokeWidth={1.5}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label="Inspect piece"
            className="hidden sm:flex w-8 h-8 items-center justify-center bg-noir/70 text-ivory border border-line hover:border-gold hover:text-gold backdrop-blur-sm opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Desktop Hover Quick-Add Size Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden md:block absolute inset-x-3 bottom-3 bg-noir/90 backdrop-blur-md border border-line p-2.5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10"
        >
          {addedFeedback ? (
            <div className="py-1.5 flex items-center justify-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-gold font-medium">
              <Check className="w-3.5 h-3.5" />
              Added · Size {addedFeedback}
            </div>
          ) : (
            <>
              <p className="text-[9px] tracking-[0.26em] uppercase text-gold/80 text-center mb-2">
                Select Size To Acquire
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => handleQuickAdd(size, e)}
                    className="min-w-[34px] px-2 py-1 text-[10px] tracking-wider border border-line text-ivory hover:bg-gold hover:text-noir hover:border-gold transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Mobile Quick Add */}
        <button
          type="button"
          onClick={(e) => handleQuickAdd(product.sizes[Math.min(1, product.sizes.length - 1)], e)}
          aria-label="Add to bag"
          className="md:hidden absolute bottom-2.5 right-2.5 w-9 h-9 bg-gold text-noir flex items-center justify-center shadow-xl active:scale-95 transition-transform z-10"
        >
          {addedFeedback ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
        </button>
      </div>

      {/* Museum Plaque Metadata */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[9px] tracking-[0.24em] uppercase text-gold/90 mb-1.5">
            <span>{product.category === 'men' ? 'Men' : 'Women'}</span>
            <span>{product.fabricType}</span>
          </div>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left group/title"
          >
            <h3 className="font-display text-xl sm:text-[22px] text-ivory font-light leading-snug group-hover/title:text-gold transition-colors line-clamp-1">
              {product.name}
            </h3>
          </button>
          <p className="text-[11px] text-ash mt-0.5 line-clamp-1 font-light">
            {product.subtitle}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between gap-2">
          <span className="text-sm sm:text-[15px] tracking-wider text-ivory font-medium">
            {formatPrice(product.priceUSD, currency)}
          </span>

          <div className="flex items-center gap-1.5">
            {product.colors.map((color) => (
              <button
                key={color.name}
                type="button"
                title={color.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color);
                }}
                aria-label={`Color ${color.name}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedColor.name === color.name
                    ? 'ring-1 ring-offset-2 ring-offset-charcoal ring-gold scale-110 border-gold'
                    : 'border-white/25 hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
