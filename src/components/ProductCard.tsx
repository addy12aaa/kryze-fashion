import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, Check } from 'lucide-react';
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
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Stage */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[3/4] overflow-hidden bg-stonewarm cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
            hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />
        <img
          src={product.secondaryImage}
          alt={`${product.name} alternate view`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
            hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase font-semibold z-10 ${
              product.badge === '-20%'
                ? 'bg-terracotta text-white'
                : product.badge === 'LIMITED'
                ? 'bg-obsidian text-porcelain'
                : 'bg-porcelain/95 text-obsidian'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Top-Right Action Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 ${
              isWishlisted
                ? 'bg-terracotta text-white'
                : 'bg-porcelain/90 text-obsidian hover:bg-obsidian hover:text-white'
            }`}
          >
            <Heart
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill={isWishlisted ? 'currentColor' : 'none'}
              strokeWidth={1.7}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label="Quick view"
            className="hidden sm:flex w-9 h-9 rounded-full bg-porcelain/90 text-obsidian hover:bg-obsidian hover:text-white items-center justify-center backdrop-blur-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
          >
            <Eye className="w-4 h-4" strokeWidth={1.7} />
          </button>
        </div>

        {/* Desktop Hover Quick-Add Size Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden md:block absolute inset-x-3 bottom-3 bg-porcelain/95 backdrop-blur-md p-2.5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10 shadow-lg"
        >
          {addedFeedback ? (
            <div className="py-1.5 flex items-center justify-center gap-1.5 text-[11px] tracking-[0.14em] uppercase font-semibold text-olive">
              <Check className="w-3.5 h-3.5" />
              Added ({addedFeedback})
            </div>
          ) : (
            <>
              <p className="text-[9px] tracking-[0.18em] uppercase text-graphite text-center mb-1.5 font-medium">
                Quick Add Size
              </p>
              <div className="flex flex-wrap justify-center gap-1">
                {product.sizes.slice(0, 6).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => handleQuickAdd(size, e)}
                    className="min-w-[34px] px-2 py-1 text-[10px] font-medium border border-hairline bg-white hover:bg-obsidian hover:text-porcelain hover:border-obsidian transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Mobile Quick-Add Floating Button */}
        <button
          type="button"
          onClick={(e) => handleQuickAdd(product.sizes[Math.min(1, product.sizes.length - 1)], e)}
          aria-label="Quick add to bag"
          className="md:hidden absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-obsidian text-porcelain flex items-center justify-center shadow-lg active:scale-95 transition-transform z-10"
        >
          {addedFeedback ? (
            <Check className="w-4 h-4 text-white" />
          ) : (
            <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
          )}
        </button>
      </div>

      {/* Product Meta */}
      <div className="pt-3.5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] tracking-[0.16em] uppercase text-graphite font-medium">
            {product.customerType} · {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-obsidian/80">
            <Star className="w-3 h-3 fill-terracotta text-terracotta" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left group/title"
        >
          <h3 className="text-sm sm:text-[15px] font-medium text-obsidian group-hover/title:text-terracotta transition-colors line-clamp-1">
            {product.name}
          </h3>
        </button>
        <p className="text-xs text-graphite mt-0.5 line-clamp-1">{product.subtitle}</p>

        {/* Price & Color Swatches */}
        <div className="mt-2.5 pt-2 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-[15px] font-semibold text-obsidian">
              {formatPrice(product.priceUSD, currency)}
            </span>
            {product.compareAtPriceUSD && (
              <span className="text-xs text-graphite line-through">
                {formatPrice(product.compareAtPriceUSD, currency)}
              </span>
            )}
          </div>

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
                aria-label={`Select color ${color.name}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedColor.name === color.name
                    ? 'ring-1 ring-offset-1 ring-obsidian scale-110 border-obsidian/40'
                    : 'border-black/15 hover:scale-110'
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
