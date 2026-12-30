import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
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
  const totalUSD = Math.max(0, subtotalUSD - discountUSD);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput.trim());
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid invitation code. Try KRYZE15.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-charcoal border-l border-line h-full flex flex-col shadow-2xl animate-slide-in-right z-10">
        <div className="px-6 py-5 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-gold" strokeWidth={1.5} />
            <h2 className="font-display text-2xl font-light text-ivory">
              Private Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 -mr-2 text-ivory/80 hover:text-gold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 border border-line flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-gold" strokeWidth={1.2} />
              </div>
              <p className="font-display text-2xl text-ivory font-light">
                Your bag is empty
              </p>
              <p className="text-xs text-ash mt-2 max-w-[240px] font-light">
                Explore Maison Kryze’s numbered leather, linen, and silk editions.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <div className="w-20 h-24 shrink-0 bg-noir border border-line overflow-hidden">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg text-ivory leading-snug">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove"
                          className="text-ash hover:text-gold p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-ash mt-0.5">
                        {item.selectedColor.name} · Size {item.selectedSize}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-line bg-noir">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease"
                          className="w-7 h-7 flex items-center justify-center text-ivory hover:text-gold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs text-ivory">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase"
                          className="w-7 h-7 flex items-center justify-center text-ivory hover:text-gold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm text-gold font-medium">
                        {formatPrice(item.product.priceUSD * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-line bg-noir space-y-4">
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-gold absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Privilege code (KRYZE15)"
                    className="w-full pl-9 pr-3 py-2 text-xs border border-line bg-charcoal text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold uppercase tracking-wider"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 border border-gold text-gold text-[10px] tracking-[0.18em] uppercase font-semibold hover:bg-gold hover:text-noir transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="text-[11px] text-gold">
                  ✓ Private privilege KRYZE15 applied (15% off)
                </p>
              )}
              {promoError && <p className="text-[11px] text-ash">{promoError}</p>}
            </form>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-ash">
                <span>Subtotal</span>
                <span className="text-ivory">{formatPrice(subtotalUSD, currency)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-gold">
                  <span>Privilege (15%)</span>
                  <span>-{formatPrice(discountUSD, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-ash">
                <span>White-Glove Courier</span>
                <span className="text-gold">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between text-base font-medium text-ivory pt-3 border-t border-line">
                <span>Total</span>
                <span className="text-gold">{formatPrice(totalUSD, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full py-4 bg-gold text-noir text-[10px] tracking-[0.26em] uppercase font-semibold hover:bg-gold-light transition-colors flex items-center justify-center gap-2"
            >
              Complete Reservation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
