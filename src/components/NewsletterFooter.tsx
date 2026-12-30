import React, { useState } from 'react';
import { ArrowRight, Check, ArrowUp, Instagram, Globe } from 'lucide-react';
import { CategorySlug, CurrencyCode } from '../types';
import { CURRENCIES } from '../utils/currency';

interface NewsletterFooterProps {
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onSelectCategory: (cat: CategorySlug) => void;
}

export const NewsletterFooter: React.FC<NewsletterFooterProps> = ({
  currency,
  onChangeCurrency,
  onSelectCategory,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const goCategory = (slug: CategorySlug) => {
    onSelectCategory(slug);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-porcelain border-t border-hairline">
      {/* Newsletter Club Banner */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold mb-2">
              KRYZE Private Club
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-obsidian leading-tight">
              Unlock <span className="italic font-light">15% Off</span> Your First Order
            </h2>
            <p className="text-sm text-graphite mt-3 max-w-md">
              Early access to limited seasonal drops, private archive sales, and editorial styling notes. No noise — ever.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-6 bg-stonewarm border border-olive/30 flex items-center gap-4 animate-fade-in">
                <div className="w-10 h-10 rounded-full bg-olive text-white flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-obsidian">
                    Welcome to the KRYZE Private Club.
                  </p>
                  <p className="text-xs text-graphite mt-1">
                    Use promo code{' '}
                    <span className="font-bold text-terracotta tracking-widest">
                      KRYZE15
                    </span>{' '}
                    at checkout for 15% off your bag.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-xl lg:ml-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-5 py-4 bg-white border border-hairline text-sm text-obsidian placeholder:text-graphite/70 focus:outline-none focus:border-obsidian transition-colors"
                />
                <button
                  type="submit"
                  className="px-7 py-4 bg-obsidian text-porcelain text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  Join Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-4 lg:col-span-4">
          <span className="font-display text-3xl font-semibold tracking-[0.22em] text-obsidian">
            KRYZE
          </span>
          <p className="mt-4 text-xs sm:text-sm text-graphite leading-relaxed max-w-xs">
            A modern global fashion house crafted for women, men, kids, and the contemporary street. Timeless proportions, responsible fabrics, quiet confidence.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="#top"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-obsidian hover:bg-obsidian hover:text-porcelain transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <span className="text-[11px] tracking-[0.14em] uppercase text-graphite">
              @kryze.official
            </span>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-obsidian mb-4">
            Departments
          </h4>
          <ul className="space-y-2.5 text-xs text-graphite">
            {[
              { label: 'New Arrivals', slug: 'new-in' as CategorySlug },
              { label: 'Women', slug: 'women' as CategorySlug },
              { label: 'Men', slug: 'men' as CategorySlug },
              { label: 'Streetwear', slug: 'streetwear' as CategorySlug },
              { label: 'Kids', slug: 'kids' as CategorySlug },
              { label: 'Footwear', slug: 'footwear' as CategorySlug },
              { label: 'Accessories', slug: 'accessories' as CategorySlug },
            ].map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => goCategory(item.slug)}
                  className="hover:text-terracotta transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-obsidian mb-4">
            Client Care
          </h4>
          <ul className="space-y-2.5 text-xs text-graphite">
            <li>Shipping & Express Delivery</li>
            <li>30-Day Returns & Exchanges</li>
            <li>Inclusive Size Guide</li>
            <li>Fabric Care & Repair</li>
            <li>Track Your Order</li>
            <li>Contact Concierge</li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-2 lg:col-span-3">
          <h4 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-obsidian mb-4">
            Region & Currency
          </h4>
          <div className="flex items-center gap-2 text-xs text-graphite mb-3">
            <Globe className="w-3.5 h-3.5" />
            <span>Prices update across the entire store</span>
          </div>
          <div className="grid grid-cols-2 gap-2 max-w-[240px]">
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`py-2 px-3 text-xs border transition-colors ${
                  currency === code
                    ? 'bg-obsidian text-porcelain border-obsidian font-medium'
                    : 'border-hairline text-obsidian hover:border-obsidian'
                }`}
              >
                {CURRENCIES[code].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-graphite">
          <p>© {new Date().getFullYear()} KRYZE Fashion House. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Sustainability Report</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="w-8 h-8 rounded-full border border-hairline flex items-center justify-center text-obsidian hover:bg-obsidian hover:text-porcelain transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
