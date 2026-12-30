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
  const [orderId] = useState(() => `KRZ-${Math.floor(100000 + Math.random() * 900000)}`);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postal: '',
    country: 'India',
    shippingMethod: 'express',
  });

  if (!isOpen) return null;

  const subtotalUSD = items.reduce(
    (sum, item) => sum + item.product.priceUSD * item.quantity,
    0
  );
  const discountUSD = promoApplied ? subtotalUSD * 0.15 : 0;
  const shippingUSD = form.shippingMethod === 'priority' ? 25 : subtotalUSD >= 150 ? 0 : 15;
  const totalUSD = Math.max(0, subtotalUSD - discountUSD + shippingUSD);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('done');
    onOrderComplete();
  };

  const resetAndClose = () => {
    setStep('shipping');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div
        className="fixed inset-0 bg-obsidian/60 backdrop-blur-sm animate-fade-in"
        onClick={resetAndClose}
      />

      <div className="relative bg-porcelain w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl animate-scale-in z-10 p-6 sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close checkout"
          className="absolute top-4 right-4 p-2 text-obsidian hover:text-terracotta transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'done' ? (
          <div className="py-10 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-olive text-white flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8" />
            </div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold">
              Order Confirmed
            </p>
            <h2 className="font-display text-4xl font-medium text-obsidian mt-2">
              Thank You For Your Order
            </h2>
            <p className="text-sm text-graphite mt-3 max-w-md mx-auto">
              Your KRYZE pieces are being prepared at our atelier. A confirmation receipt has been prepared for{' '}
              <span className="font-medium text-obsidian">{form.email || 'your email'}</span>.
            </p>
            <div className="mt-6 inline-block px-6 py-3 bg-stonewarm border border-hairline">
              <p className="text-[10px] tracking-[0.2em] uppercase text-graphite">
                Order Reference
              </p>
              <p className="font-mono text-lg font-semibold text-obsidian mt-0.5">
                {orderId}
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-8 py-3.5 bg-obsidian text-porcelain text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-[10px] tracking-[0.22em] uppercase text-terracotta font-semibold">
                KRYZE Atelier Checkout
              </p>
              <h2 className="font-display text-3xl font-medium text-obsidian mt-1">
                {step === 'shipping' ? 'Shipping Details' : 'Payment Summary'}
              </h2>
              <div className="flex gap-2 mt-4">
                <div className="h-1 flex-1 bg-obsidian" />
                <div
                  className={`h-1 flex-1 ${
                    step === 'payment' ? 'bg-obsidian' : 'bg-hairline'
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
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Aarav Mehta"
                      className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                    Street Address *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="24 Atelier Avenue, Suite 4B"
                    className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                      City *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Mumbai"
                      className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                      Postal Code *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.postal}
                      onChange={(e) => setForm({ ...form, postal: e.target.value })}
                      placeholder="400001"
                      className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-[11px] uppercase tracking-wider text-graphite mb-2">
                    Delivery Method
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, shippingMethod: 'express' })}
                      className={`p-3.5 text-left border transition-colors ${
                        form.shippingMethod === 'express'
                          ? 'border-obsidian bg-white'
                          : 'border-hairline hover:border-obsidian/50'
                      }`}
                    >
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Standard Express</span>
                        <span>{subtotalUSD >= 150 ? 'FREE' : formatPrice(15, currency)}</span>
                      </div>
                      <p className="text-[11px] text-graphite mt-0.5">3–5 business days</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, shippingMethod: 'priority' })}
                      className={`p-3.5 text-left border transition-colors ${
                        form.shippingMethod === 'priority'
                          ? 'border-obsidian bg-white'
                          : 'border-hairline hover:border-obsidian/50'
                      }`}
                    >
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Priority Air</span>
                        <span>{formatPrice(25, currency)}</span>
                      </div>
                      <p className="text-[11px] text-graphite mt-0.5">1–2 business days</p>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 py-4 bg-obsidian text-porcelain text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta transition-colors flex items-center justify-center gap-2"
                >
                  Continue To Payment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div className="p-4 bg-stonewarm border border-hairline space-y-2 text-xs">
                  <div className="flex justify-between text-graphite">
                    <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                    <span>{formatPrice(subtotalUSD, currency)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-olive">
                      <span>Discount (KRYZE15)</span>
                      <span>-{formatPrice(discountUSD, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-graphite">
                    <span>Shipping</span>
                    <span>{shippingUSD === 0 ? 'FREE' : formatPrice(shippingUSD, currency)}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-obsidian pt-2 border-t border-hairline">
                    <span>Total Due</span>
                    <span>{formatPrice(totalUSD, currency)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[11px] uppercase tracking-wider text-graphite">
                    Demo Payment Details (No real charge)
                  </p>
                  <input
                    required
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    aria-label="Card number"
                    className="w-full px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian font-mono"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      defaultValue="09/28"
                      aria-label="Expiry"
                      className="px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian font-mono"
                    />
                    <input
                      required
                      type="text"
                      defaultValue="842"
                      aria-label="CVC"
                      className="px-3.5 py-2.5 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian font-mono"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="px-5 py-4 border border-obsidian text-obsidian text-xs tracking-[0.14em] uppercase font-semibold hover:bg-stonewarm transition-colors flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-obsidian text-porcelain text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Place Order · {formatPrice(totalUSD, currency)}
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
