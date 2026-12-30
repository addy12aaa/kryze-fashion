import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  Star,
  ShoppingBag,
  Ruler,
  Check,
  ChevronDown,
  ShieldCheck,
  MapPin,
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
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative bg-charcoal border border-gold/30 w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl animate-scale-in z-10 grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 w-9 h-9 bg-noir/80 border border-line text-ivory hover:text-gold hover:border-gold flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Gallery */}
        <div className="bg-noir flex flex-col border-b md:border-b-0 md:border-r border-line">
          <div className="relative aspect-[3/4] md:flex-1 overflow-hidden">
            <img
              src={images[activeImageIdx]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute top-4 left-4 font-crest text-[10px] tracking-[0.22em] px-3 py-1 bg-noir/85 text-gold border border-gold/40">
              {product.editionNo}
            </span>
          </div>
          <div className="flex gap-2 p-3 bg-noir border-t border-line">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImageIdx(i)}
                className={`w-14 h-16 overflow-hidden border transition-colors ${
                  activeImageIdx === i
                    ? 'border-gold opacity-100'
                    : 'border-line opacity-50 hover:opacity-100'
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
            <div className="flex items-center justify-between gap-2 text-[9px] tracking-[0.24em] uppercase text-gold font-medium">
              <span>
                {product.category === 'men' ? 'Men’s Maison' : 'Women’s Maison'} · {product.fabricType}
              </span>
              <span className="text-ash">{product.sku}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-light text-ivory mt-2 leading-tight">
              {product.name}
            </h2>
            <p className="text-xs text-ash mt-1 font-light">{product.subtitle}</p>

            <div className="mt-4 flex items-center justify-between pb-4 border-b border-line">
              <span className="text-2xl tracking-wider text-gold font-medium">
                {formatPrice(product.priceUSD, currency)}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-ivory/85">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-ash">({product.reviewsCount})</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-ash leading-relaxed mt-4 font-light">
              {product.description}
            </p>

            <div className="mt-3 flex items-center gap-2 text-[11px] text-ivory/80">
              <MapPin className="w-3.5 h-3.5 text-gold" strokeWidth={1.5} />
              <span>{product.origin}</span>
            </div>

            {/* Color Picker */}
            <div className="mt-5">
              <p className="text-[10px] tracking-[0.22em] uppercase text-ivory mb-2">
                Shade: <span className="text-gold">{selectedColor.name}</span>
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
                        ? 'ring-2 ring-offset-2 ring-offset-charcoal ring-gold scale-105 border-gold'
                        : 'border-white/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] tracking-[0.22em] uppercase text-ivory">
                  Size: <span className="text-gold">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((s) => !s)}
                  className="inline-flex items-center gap-1 text-[10px] tracking-[0.16em] uppercase text-gold hover:underline"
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
                    className={`min-w-[44px] px-3 py-2 text-xs border transition-colors ${
                      selectedSize === size
                        ? 'bg-gold text-noir border-gold font-semibold'
                        : 'border-line text-ivory hover:border-gold'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {showSizeGuide && (
                <div className="mt-3 p-3 bg-noir border border-line text-[11px] text-ash space-y-1">
                  <p className="text-gold uppercase tracking-[0.2em] text-[9px]">
                    Atelier Fit Measurements
                  </p>
                  <p>S / 38: Chest 38" · M / 40: Chest 40" · L / 42: Chest 42" · XL / 44: Chest 44"</p>
                  <p>Complimentary private tailoring credit included on all orders.</p>
                </div>
              )}
            </div>

            {/* Accordions */}
            <div className="mt-6 border-t border-line divide-y divide-line">
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'fabric' ? null : 'fabric')}
                className="w-full py-3 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-ivory"
              >
                <span>Cloth & Care</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold transition-transform ${
                    openAccordion === 'fabric' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'fabric' && (
                <div className="pb-3 text-xs text-ash space-y-1 font-light">
                  <p>{product.fabric}</p>
                  <p>{product.care}</p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'fit' ? null : 'fit')}
                className="w-full py-3 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-ivory"
              >
                <span>Tailoring & Fit</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold transition-transform ${
                    openAccordion === 'fit' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'fit' && (
                <p className="pb-3 text-xs text-ash font-light">{product.fit}</p>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-4 text-[10px] tracking-[0.26em] uppercase font-semibold transition-colors flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-ivory text-noir'
                    : 'bg-gold text-noir hover:bg-gold-light'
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
                    Acquire Piece
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Save piece"
                className={`w-14 border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'bg-gold text-noir border-gold'
                    : 'border-line text-ivory hover:border-gold hover:text-gold'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
            <p className="text-[10px] tracking-[0.16em] uppercase text-center text-ash flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              Certificate of authenticity & white-glove delivery included
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
