import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  Star,
  ShoppingBag,
  Ruler,
  Check,
  ChevronDown,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { ColorOption, CurrencyCode, Product } from '../types';
import { formatPrice } from '../utils/currency';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onClose,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'fit' | null>('fabric');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)]);
      setActiveImageIdx(0);
      setShowSizeGuide(false);
      setAdded(false);
    }
  }, [product]);

  if (!product || !selectedColor) return null;

  const images = [product.image, product.secondaryImage];

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div
        className="fixed inset-0 bg-obsidian/55 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative bg-porcelain w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl animate-scale-in z-10 grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-porcelain/90 text-obsidian hover:bg-obsidian hover:text-white flex items-center justify-center transition-colors shadow-md"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Gallery */}
        <div className="bg-stonewarm flex flex-col">
          <div className="relative aspect-[3/4] md:flex-1 overflow-hidden">
            <img
              src={images[activeImageIdx]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-2.5 py-1 bg-obsidian text-porcelain text-[10px] tracking-[0.16em] uppercase font-semibold">
                {product.badge}
              </span>
            )}
          </div>
          <div className="flex gap-2 p-3 bg-white border-t border-hairline">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImageIdx(i)}
                className={`w-14 h-16 overflow-hidden border-2 transition-colors ${
                  activeImageIdx === i ? 'border-obsidian' : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] uppercase text-graphite font-semibold">
              <span>
                {product.customerType} · {product.category}
              </span>
              <span>SKU: {product.sku}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-medium text-obsidian mt-2 leading-tight">
              {product.name}
            </h2>
            <p className="text-xs text-graphite mt-1">{product.subtitle}</p>

            {/* Price & Rating */}
            <div className="mt-4 flex items-center justify-between pb-4 border-b border-hairline">
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-semibold text-obsidian">
                  {formatPrice(product.priceUSD, currency)}
                </span>
                {product.compareAtPriceUSD && (
                  <span className="text-sm text-graphite line-through">
                    {formatPrice(product.compareAtPriceUSD, currency)}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Star className="w-3.5 h-3.5 fill-terracotta text-terracotta" />
                <span className="font-semibold">{product.rating}</span>
                <span className="text-graphite">({product.reviewsCount})</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-graphite leading-relaxed mt-4">
              {product.description}
            </p>

            {/* Color Picker */}
            <div className="mt-5">
              <p className="text-[11px] tracking-[0.14em] uppercase font-semibold text-obsidian mb-2">
                Color: <span className="font-normal text-graphite">{selectedColor.name}</span>
              </p>
              <div className="flex gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={color.name}
                    className={`w-7 h-7 rounded-full border transition-all ${
                      selectedColor.name === color.name
                        ? 'ring-2 ring-offset-2 ring-obsidian scale-105 border-black/30'
                        : 'border-black/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] tracking-[0.14em] uppercase font-semibold text-obsidian">
                  Size: <span className="font-normal text-graphite">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((s) => !s)}
                  className="inline-flex items-center gap-1 text-[11px] text-terracotta hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  Size Guide
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] px-3 py-2 text-xs font-medium border transition-colors ${
                      selectedSize === size
                        ? 'bg-obsidian text-porcelain border-obsidian'
                        : 'bg-white border-hairline text-obsidian hover:border-obsidian'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {showSizeGuide && (
                <div className="mt-3 p-3 bg-stonewarm text-[11px] text-obsidian space-y-1 animate-fade-in">
                  <p className="font-semibold uppercase tracking-wider text-[10px]">
                    KRYZE Standard Fit Guide
                  </p>
                  <p>XS: Chest 34–36" · S: 36–38" · M: 38–40" · L: 40–42" · XL: 42–45"</p>
                  <p className="text-graphite">Kids sizing runs true to age with growth ease.</p>
                </div>
              )}
            </div>

            {/* Accordions */}
            <div className="mt-6 border-t border-hairline divide-y divide-hairline">
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'fabric' ? null : 'fabric')}
                className="w-full py-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-obsidian"
              >
                <span>Fabric & Care</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'fabric' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'fabric' && (
                <div className="pb-3 text-xs text-graphite space-y-1">
                  <p>{product.fabric}</p>
                  <p>{product.care}</p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'fit' ? null : 'fit')}
                className="w-full py-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-obsidian"
              >
                <span>Fit & Sizing Notes</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'fit' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'fit' && (
                <p className="pb-3 text-xs text-graphite">{product.fit}</p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-4 text-xs tracking-[0.18em] uppercase font-semibold transition-colors flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-olive text-white'
                    : 'bg-obsidian text-porcelain hover:bg-terracotta'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added To Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    Add To Bag
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-14 border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'bg-terracotta text-white border-terracotta'
                    : 'border-hairline text-obsidian hover:border-obsidian'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="flex items-center justify-center gap-5 text-[11px] text-graphite pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-terracotta" />
                Free express over $150
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-terracotta" />
                30-day returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
