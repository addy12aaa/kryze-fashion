import React, { useState } from 'react';
import { ArrowRight, Check, ArrowUp, Crown, Globe } from 'lucide-react';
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
    <footer className="bg-[#060605] border-t border-line">
      {/* Private Registry */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-20 border-b border-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-[10px] tracking-[0.36em] uppercase text-gold font-medium mb-3">
              Private Client Registry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-ivory leading-tight">
              Receive <span className="italic gold-gradient-text">Private Invitations</span> & 15% Privilege
            </h2>
            <p className="text-xs sm:text-sm text-ash mt-3 max-w-md font-light">
              Reserved access to numbered leather drops, summer linen capsules, and bespoke trunk shows.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-6 bg-charcoal border border-gold/50 flex items-center gap-4 animate-fade-in">
                <div className="w-10 h-10 bg-gold text-noir flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-ivory">
                    Welcome to the Maison Kryze Registry.
                  </p>
                  <p className="text-xs text-ash mt-1">
                    Present code{' '}
                    <span className="font-semibold text-gold tracking-widest">
                      KRYZE15
                    </span>{' '}
                    in your bag for 15% private privilege.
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
                  placeholder="Enter your private email"
                  className="flex-1 px-5 py-4 bg-charcoal border border-line text-sm text-ivory placeholder:text-ash/70 focus:outline-none focus:border-gold transition-colors"
                />
                <button
                  type="submit"
                  className="px-7 py-4 bg-gold text-noir text-[10px] tracking-[0.26em] uppercase font-semibold hover:bg-gold-light transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  Request Access
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-4 lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <Crown className="w-4 h-4 text-gold" strokeWidth={1.5} />
            <span className="font-crest text-2xl tracking-[0.32em] text-ivory">
              KRYZE
            </span>
          </div>
          <p className="mt-4 text-xs sm:text-sm text-ash leading-relaxed max-w-sm font-light">
            A private luxury maison dedicated exclusively to Men’s and Women’s classic silhouettes — forged in pure leather, Belgian linen, Giza cotton, cashmere, and silk.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-crest text-[10px] tracking-[0.26em] uppercase text-gold mb-5">
            The Houses
          </h4>
          <ul className="space-y-3 text-xs text-ash">
            <li>
              <button
                type="button"
                onClick={() => goCategory('men')}
                className="hover:text-gold transition-colors"
              >
                Men’s Maison
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goCategory('women')}
                className="hover:text-gold transition-colors"
              >
                Women’s Maison
              </button>
            </li>
            <li>
              <a href="#fabrics" className="hover:text-gold transition-colors">
                Signature Fabrics
              </a>
            </li>
            <li>
              <a href="#atelier" className="hover:text-gold transition-colors">
                Private Atelier
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-crest text-[10px] tracking-[0.26em] uppercase text-gold mb-5">
            Client Services
          </h4>
          <ul className="space-y-3 text-xs text-ash">
            <li>Bespoke Alterations</li>
            <li>White-Glove Delivery</li>
            <li>Garment Provenance</li>
            <li>Care & Leather Spa</li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-2 lg:col-span-3">
          <h4 className="font-crest text-[10px] tracking-[0.26em] uppercase text-gold mb-5">
            Currency
          </h4>
          <div className="flex items-center gap-2 text-[11px] text-ash mb-3">
            <Globe className="w-3.5 h-3.5 text-gold" />
            <span>Global live conversion</span>
          </div>
          <div className="grid grid-cols-2 gap-2 max-w-[230px]">
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`py-2 px-3 text-[11px] tracking-wider border transition-colors ${
                  currency === code
                    ? 'bg-gold text-noir border-gold font-semibold'
                    : 'border-line text-ivory/80 hover:border-gold'
                }`}
              >
                {CURRENCIES[code].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="border-t border-line">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.2em] uppercase text-ash">
          <p>© {new Date().getFullYear()} Maison Kryze. All Rights Reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Return to top"
            className="w-9 h-9 border border-line flex items-center justify-center text-gold hover:bg-gold hover:text-noir transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
