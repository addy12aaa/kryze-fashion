import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, Truck, Tag, ArrowRight } from 'lucide-react';
import { CartItem, CurrencyCode } from '../types';
import { formatPrice } from '../utils/currency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  promoApplied: boolean;
  onApplyPromo: (code: string) => boolean;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 150;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  promoApplied,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotalUSD = items.reduce(
    (sum, item) => sum + item.product.priceUSD * item.quantity,
    0
  );
  const discountUSD = promoApplied ? subtotalUSD * 0.15 : 0;
  const shippingUSD = subtotalUSD === 0 || subtotalUSD >= FREE_SHIPPING_THRESHOLD ? 0 : 15;
  const totalUSD = Math.max(0, subtotalUSD - discountUSD + shippingUSD);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalUSD);
  const progressPct = Math.min(100, (subtotalUSD / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput.trim());
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try KRYZE15 for 15% off.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-obsidian/45 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-porcelain h-full flex flex-col shadow-2xl animate-slide-in-right z-10">
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-obsidian" strokeWidth={1.6} />
            <h2 className="font-display text-2xl font-medium">
              Your Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 -mr-2 text-obsidian hover:text-terracotta transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-stonewarm border-b border-hairline">
            <div className="flex items-center gap-2 text-xs text-obsidian mb-2">
              <Truck className="w-3.5 h-3.5 text-terracotta" />
              {remainingForFree === 0 ? (
                <span className="font-medium">
                  Unlocked <span className="text-olive font-semibold">complimentary express shipping</span>
                </span>
              ) : (
                <span>
                  Add{' '}
                  <span className="font-semibold">
                    {formatPrice(remainingForFree, currency)}
                  </span>{' '}
                  more for free express shipping
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-hairline overflow-hidden rounded-full">
              <div
                className="h-full bg-terracotta transition-all duration-500 rounded-full"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-stonewarm flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-graphite" strokeWidth={1.3} />
              </div>
              <p className="font-display text-2xl text-obsidian">Your bag is empty</p>
              <p className="text-xs text-graphite mt-2 max-w-[240px]">
                Explore Collection 04 to discover tailored essentials and modern streetwear.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-7 py-3 bg-obsidian text-porcelain text-xs tracking-[0.16em] uppercase font-semibold hover:bg-terracotta transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <div className="w-20 h-24 shrink-0 bg-stonewarm overflow-hidden">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-medium text-obsidian leading-snug">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
                          className="text-graphite hover:text-terracotta transition-colors p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-graphite mt-1">
                        {item.selectedColor.name} · Size {item.selectedSize}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-hairline bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-stonewarm transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-stonewarm transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-obsidian">
                        {formatPrice(item.product.priceUSD * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-hairline bg-white space-y-4">
            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-graphite absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try KRYZE15)"
                    className="w-full pl-9 pr-3 py-2 text-xs border border-hairline bg-porcelain focus:outline-none focus:border-obsidian uppercase tracking-wider"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 border border-obsidian text-[11px] tracking-[0.14em] uppercase font-semibold hover:bg-obsidian hover:text-porcelain transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="text-[11px] text-olive font-medium">
                  ✓ Code KRYZE15 applied (15% off)
                </p>
              )}
              {promoError && <p className="text-[11px] text-terracotta">{promoError}</p>}
            </form>

            {/* Totals */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-graphite">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalUSD, currency)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-olive">
                  <span>Member Discount (15%)</span>
                  <span>-{formatPrice(discountUSD, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-graphite">
                <span>Express Shipping</span>
                <span>
                  {shippingUSD === 0 ? 'FREE' : formatPrice(shippingUSD, currency)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-obsidian pt-2 border-t border-hairline">
                <span>Total</span>
                <span>{formatPrice(totalUSD, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full py-4 bg-obsidian text-porcelain text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta transition-colors flex items-center justify-center gap-2"
            >
              Proceed To Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
