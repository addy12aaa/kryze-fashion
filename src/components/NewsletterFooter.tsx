import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Crown,
  Instagram,
  Youtube,
  Facebook,
  Globe,
} from 'lucide-react';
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
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080706] border-t border-line overflow-hidden">
      {/* Silk-Wave "Stay in Style" Newsletter Band */}
      <div
        id="stay-in-style"
        className="relative border-b border-line"
        style={{
          background:
            'radial-gradient(ellipse at 85% 50%, rgba(201,169,110,0.16) 0%, rgba(24,18,12,0.92) 45%, rgba(8,7,6,1) 100%)',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-sm">
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-ivory">
              Stay in Style
            </h2>
            <p className="text-xs sm:text-sm text-ivory/70 mt-1.5 font-light">
              Get exclusive offers, new arrivals and luxury updates.
            </p>
          </div>

          <div className="w-full lg:max-w-lg flex-1">
            {subscribed ? (
              <div className="p-4 rounded-lg bg-charcoal border border-gold/50 flex items-center gap-3 animate-fade-in">
                <span className="w-8 h-8 rounded-full bg-gold text-noir flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" />
                </span>
                <p className="text-xs sm:text-sm text-ivory">
                  Subscribed! Use code{' '}
                  <strong className="text-gold tracking-widest">KRYZE15</strong> for 15% off.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex rounded-md overflow-hidden shadow-xl">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 sm:px-5 py-3.5 bg-white text-noir text-sm placeholder:text-neutral-500 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="px-5 sm:px-7 py-3.5 bg-gradient-to-r from-[#DFC388] to-[#C29B59] text-noir text-xs sm:text-sm font-semibold flex items-center gap-2 hover:brightness-110 transition-all shrink-0"
                >
                  <span className="hidden sm:inline">Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          <div className="hidden xl:flex items-center justify-center opacity-85">
            <Crown className="w-16 h-16 text-gold/70 drop-shadow-[0_4px_20px_rgba(201,169,110,0.25)]" strokeWidth={1.1} />
          </div>
        </div>
      </div>

      {/* Main Luxury Footer */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-center">
            <Crown className="w-10 h-10 text-gold mb-1.5" strokeWidth={1.2} />
            <span className="font-crest text-3xl tracking-[0.28em] text-ivory pl-[0.28em]">
              KRYZE
            </span>
            <span className="text-[8px] tracking-[0.34em] uppercase text-gold/80 mt-1.5">
              The Art of Quiet Luxury
            </span>
          </div>

          {/* Subtle Currency Selector */}
          <div className="mt-6 flex items-center gap-2 text-[11px] text-ash">
            <Globe className="w-3.5 h-3.5 text-gold" />
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`px-2 py-0.5 rounded transition-colors ${
                  currency === code
                    ? 'bg-gold text-noir font-semibold'
                    : 'hover:text-gold'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 hidden sm:block">
          <h4 className="text-xs font-semibold tracking-wider text-ivory mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-xs text-ash">
            <li>
              <a href="#top" className="hover:text-gold transition-colors">
                Home
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goCategory('men')}
                className="hover:text-gold transition-colors"
              >
                Men
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goCategory('women')}
                className="hover:text-gold transition-colors"
              >
                Women
              </button>
            </li>
            <li>
              <a href="#fabrics" className="hover:text-gold transition-colors">
                Collections
              </a>
            </li>
            <li>
              <a href="#lifestyle" className="hover:text-gold transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#stay-in-style" className="hover:text-gold transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="lg:col-span-3 hidden sm:block">
          <h4 className="text-xs font-semibold tracking-wider text-ivory mb-4">
            Customer Care
          </h4>
          <ul className="space-y-2.5 text-xs text-ash">
            <li>Shipping Policy</li>
            <li>Returns & Exchanges</li>
            <li>Size Guide</li>
            <li>FAQs</li>
            <li>Track Order</li>
            <li>Support</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="lg:col-span-3 flex flex-col items-center sm:items-start">
          <h4 className="text-xs font-semibold tracking-wider text-ivory mb-4">
            Follow Us
          </h4>
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Youtube, label: 'YouTube' },
              { icon: Facebook, label: 'Facebook' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#top"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-gold/30 text-ivory/80 hover:border-gold hover:text-gold flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Signature Line */}
      <div className="border-t border-gold/15">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-ash">
          <p>© {new Date().getFullYear()} KRYZE. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gold/50 hidden sm:inline-block" />
            <span className="font-crest text-[10px] tracking-[0.26em] uppercase text-gold/90">
              Dress Different. Live Premium.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
