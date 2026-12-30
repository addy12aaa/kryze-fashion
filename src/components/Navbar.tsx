import React, { useState, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Globe,
  Crown,
} from 'lucide-react';
import { CategorySlug, CurrencyCode } from '../types';
import { CURRENCIES } from '../utils/currency';

interface NavbarProps {
  activeCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  cartCount: number;
  wishlistCount: number;
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onSelectCategory,
  cartCount,
  wishlistCount,
  currency,
  onChangeCurrency,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goCategory = (slug: CategorySlug) => {
    onSelectCategory(slug);
    setMobileMenuOpen(false);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Subtle Royal Top Line */}
      <div className="bg-[#050504] border-b border-line text-gold/90 text-[10px] tracking-[0.26em] uppercase py-2 px-4 text-center">
        Private Atelier · Pure Leather · Belgian Linen · Egyptian Cotton · Complimentary Global White-Glove Delivery
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 border-b ${
          scrolled
            ? 'glass-noir border-line shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'bg-noir/90 border-white/[0.06]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Trigger & Strictly Two Categories (Desktop) */}
          <div className="flex items-center gap-4 lg:gap-9 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5 text-ivory hover:text-gold transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>

            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
              <button
                type="button"
                onClick={() => goCategory('men')}
                className={`relative text-[11px] tracking-[0.26em] uppercase font-medium py-1 transition-colors ${
                  activeCategory === 'men'
                    ? 'text-gold'
                    : 'text-ivory/80 hover:text-gold'
                }`}
              >
                Men
                {activeCategory === 'men' && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-gold" />
                )}
              </button>
              <button
                type="button"
                onClick={() => goCategory('women')}
                className={`relative text-[11px] tracking-[0.26em] uppercase font-medium py-1 transition-colors ${
                  activeCategory === 'women'
                    ? 'text-gold'
                    : 'text-ivory/80 hover:text-gold'
                }`}
              >
                Women
                {activeCategory === 'women' && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-gold" />
                )}
              </button>
              <a
                href="#fabrics"
                className="text-[11px] tracking-[0.26em] uppercase font-medium text-ivory/75 hover:text-gold py-1 transition-colors"
              >
                Fabrics
              </a>
              <a
                href="#atelier"
                className="text-[11px] tracking-[0.26em] uppercase font-medium text-ivory/75 hover:text-gold py-1 transition-colors"
              >
                Atelier
              </a>
            </nav>
          </div>

          {/* Center: Chiseled Roman Crest Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-col items-center group shrink-0"
          >
            <Crown className="w-3.5 h-3.5 text-gold mb-0.5 opacity-90" strokeWidth={1.5} />
            <span className="font-crest text-xl sm:text-2xl lg:text-[26px] tracking-[0.34em] text-ivory group-hover:text-gold transition-colors leading-none pl-[0.34em]">
              KRYZE
            </span>
          </a>

          {/* Right: Utility Controls */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 lg:gap-3 flex-1">
            {/* Currency Switcher */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-ivory/75 hover:text-gold px-2 py-1.5 transition-colors"
                aria-label="Select currency"
              >
                <Globe className="w-3.5 h-3.5" strokeWidth={1.4} />
                <span>{CURRENCIES[currency].label}</span>
              </button>

              {currencyOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setCurrencyOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-36 bg-charcoal border border-line shadow-2xl py-1 z-20 animate-scale-in">
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          onChangeCurrency(code);
                          setCurrencyOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-[11px] tracking-[0.15em] flex items-center justify-between transition-colors ${
                          currency === code
                            ? 'text-gold bg-white/[0.04]'
                            : 'text-ivory/75 hover:text-ivory hover:bg-white/[0.03]'
                        }`}
                      >
                        <span>{CURRENCIES[code].label}</span>
                        <span className="text-[9px] text-ash">{code}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search collection"
              className="p-2 text-ivory/80 hover:text-gold transition-colors"
            >
              <Search className="w-[17px] h-[17px]" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Private client account"
              className="hidden sm:flex p-2 text-ivory/80 hover:text-gold transition-colors"
            >
              <User className="w-[17px] h-[17px]" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Saved pieces"
              className="relative p-2 text-ivory/80 hover:text-gold transition-colors"
            >
              <Heart className="w-[17px] h-[17px]" strokeWidth={1.4} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-0.5 w-3.5 h-3.5 rounded-full bg-gold text-noir text-[8px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Private bag"
              className="relative flex items-center gap-2 px-3 py-1.5 border border-gold/50 text-gold hover:bg-gold hover:text-noir transition-all duration-300 ml-1"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="text-[10px] tracking-[0.2em] font-semibold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Out Velvet Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[84%] max-w-sm bg-charcoal border-r border-line h-full flex flex-col shadow-2xl animate-slide-in-left z-10">
            <div className="flex items-center justify-between px-6 py-6 border-b border-line">
              <div className="flex items-center gap-2.5">
                <Crown className="w-4 h-4 text-gold" strokeWidth={1.5} />
                <span className="font-crest text-xl tracking-[0.3em] text-ivory">
                  KRYZE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-ivory/80 hover:text-gold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8 flex flex-col gap-6">
              <p className="text-[10px] tracking-[0.28em] uppercase text-gold/80">
                The Two Houses
              </p>
              <button
                type="button"
                onClick={() => goCategory('men')}
                className="text-left font-display text-4xl font-light text-ivory hover:text-gold transition-colors border-b border-line pb-4"
              >
                Men’s Maison
              </button>
              <button
                type="button"
                onClick={() => goCategory('women')}
                className="text-left font-display text-4xl font-light text-ivory hover:text-gold transition-colors border-b border-line pb-4"
              >
                Women’s Maison
              </button>
              <a
                href="#fabrics"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left font-display text-3xl font-light text-ivory/80 hover:text-gold transition-colors"
              >
                Signature Fabrics
              </a>
              <a
                href="#atelier"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left font-display text-3xl font-light text-ivory/80 hover:text-gold transition-colors"
              >
                Private Atelier
              </a>

              <div className="mt-auto pt-6 border-t border-line">
                <p className="text-[10px] tracking-[0.26em] uppercase text-ash mb-3">
                  Currency
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeCurrency(code)}
                      className={`py-2 px-3 text-[11px] tracking-[0.16em] border transition-colors ${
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
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
