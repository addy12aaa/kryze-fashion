import React, { useState } from 'react';
import { X, Check, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { CartItem, CurrencyCode } from '../types';
import { formatPrice } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  promoApplied: boolean;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  promoApplied,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'done'>('shipping');
  const [orderId] = useState(() => `MK-${Math.floor(100000 + Math.random() * 900000)}`);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postal: '',
    country: 'India',
  });

  if (!isOpen) return null;

  const subtotalUSD = items.reduce(
    (sum, item) => sum + item.product.priceUSD * item.quantity,
    0
  );
  const discountUSD = promoApplied ? subtotalUSD * 0.15 : 0;
  const totalUSD = Math.max(0, subtotalUSD - discountUSD);

  const resetAndClose = () => {
    setStep('shipping');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={resetAndClose}
      />

      <div className="relative bg-charcoal border border-gold/30 w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl animate-scale-in z-10 p-6 sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close checkout"
          className="absolute top-4 right-4 p-2 text-ivory/80 hover:text-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'done' ? (
          <div className="py-10 text-center animate-fade-in">
            <div className="w-16 h-16 bg-gold text-noir flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8" />
            </div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold font-medium">
              Reservation Confirmed
            </p>
            <h2 className="font-display text-4xl font-light text-ivory mt-2">
              Thank You For Choosing Maison Kryze
            </h2>
            <p className="text-xs sm:text-sm text-ash mt-3 max-w-md mx-auto font-light">
              Your numbered garments are being prepared in matte obsidian keepsake packaging for{' '}
              <span className="text-ivory">{form.email || 'your private email'}</span>.
            </p>
            <div className="mt-6 inline-block px-6 py-3 bg-noir border border-gold/40">
              <p className="text-[9px] tracking-[0.26em] uppercase text-ash">
                Edition Reference
              </p>
              <p className="font-crest text-lg tracking-widest text-gold mt-0.5">
                {orderId}
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-8 py-3.5 bg-gold text-noir text-[10px] tracking-[0.26em] uppercase font-semibold hover:bg-gold-light transition-colors"
              >
                Return To Maison
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold">
                Private Client Checkout
              </p>
              <h2 className="font-display text-3xl font-light text-ivory mt-1">
                {step === 'shipping' ? 'Delivery Details' : 'Confirm Reservation'}
              </h2>
              <div className="flex gap-2 mt-4">
                <div className="h-[2px] flex-1 bg-gold" />
                <div
                  className={`h-[2px] flex-1 ${
                    step === 'payment' ? 'bg-gold' : 'bg-line'
                  }`}
                />
              </div>
            </div>

            {step === 'shipping' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep('payment');
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Private Email"
                    className="w-full px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
                  />
                </div>
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street Address / Residence"
                  className="w-full px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
                />
                <div className="grid grid-cols-3 gap-3">
                  <input
                    required
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="City"
                    className="px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
                  />
                  <input
                    required
                    type="text"
                    value={form.postal}
                    onChange={(e) => setForm({ ...form, postal: e.target.value })}
                    placeholder="Postal Code"
                    className="px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
                  />
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    placeholder="Country"
                    className="px-4 py-3 bg-noir border border-line text-sm text-ivory focus:outline-none focus:border-gold"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full mt-4 py-4 bg-gold text-noir text-[10px] tracking-[0.26em] uppercase font-semibold hover:bg-gold-light transition-colors flex items-center justify-center gap-2"
                >
                  Continue To Payment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep('done');
                  onOrderComplete();
                }}
                className="space-y-5"
              >
                <div className="p-4 bg-noir border border-line space-y-2 text-xs">
                  <div className="flex justify-between text-ash">
                    <span>Subtotal</span>
                    <span className="text-ivory">{formatPrice(subtotalUSD, currency)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-gold">
                      <span>Private Privilege (KRYZE15)</span>
                      <span>-{formatPrice(discountUSD, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-ash">
                    <span>White-Glove Courier</span>
                    <span className="text-gold">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between text-base font-medium text-ivory pt-2 border-t border-line">
                    <span>Total Due</span>
                    <span className="text-gold">{formatPrice(totalUSD, currency)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-ash">
                    Demo Payment Preview (No real charge)
                  </p>
                  <input
                    required
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    aria-label="Card number"
                    className="w-full px-4 py-3 bg-noir border border-line text-sm text-ivory font-mono focus:outline-none focus:border-gold"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      defaultValue="09/28"
                      aria-label="Expiry"
                      className="px-4 py-3 bg-noir border border-line text-sm text-ivory font-mono focus:outline-none focus:border-gold"
                    />
                    <input
                      required
                      type="text"
                      defaultValue="842"
                      aria-label="CVC"
                      className="px-4 py-3 bg-noir border border-line text-sm text-ivory font-mono focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="px-5 py-4 border border-line text-ivory text-[10px] tracking-[0.2em] uppercase hover:border-gold flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-gold text-noir text-[10px] tracking-[0.26em] uppercase font-semibold hover:bg-gold-light flex items-center justify-center gap-2"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Confirm · {formatPrice(totalUSD, currency)}
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
