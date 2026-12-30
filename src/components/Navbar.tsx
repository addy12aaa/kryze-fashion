import React, { useState, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Crown,
  Headphones,
  Package,
} from 'lucide-react';
import { CategorySlug, CurrencyCode, FabricFilter } from '../types';
import { CURRENCIES } from '../utils/currency';

interface NavbarProps {
  activeCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  onSelectFabric: (fabric: FabricFilter) => void;
  cartCount: number;
  wishlistCount: number;
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
}

const FABRIC_ITEMS: { label: string; value: FabricFilter }[] = [
  { label: 'Pure Leather', value: 'Pure Leather' },
  { label: 'Belgian Linen', value: 'Belgian Linen' },
  { label: 'Egyptian Cotton', value: 'Egyptian Cotton' },
  { label: 'Premium Silk & Cashmere', value: 'Cashmere & Silk' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onSelectCategory,
  onSelectFabric,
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
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    setCollectionsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goCategory = (slug: CategorySlug) => {
    onSelectCategory(slug);
    onSelectFabric('All');
    scrollTo('collection');
  };

  const goFabric = (fab: FabricFilter) => {
    onSelectCategory('all');
    onSelectFabric(fab);
    scrollTo('collection');
  };

  return (
    <>
      {/* Top Luxury Utility Strip */}
      <div className="bg-[#050504] border-b border-gold/15 text-[10px] sm:text-[11px] text-ivory/80">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <Crown className="w-3.5 h-3.5 text-gold shrink-0" strokeWidth={1.6} />
            <span className="truncate tracking-wide">
              Free Express Shipping Across India{' '}
              <span className="hidden sm:inline text-gold/50 mx-2">|</span>
              <span className="hidden sm:inline">100% Premium Quality</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[11px] text-ivory/75 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Package className="w-3.5 h-3.5 text-gold/80" strokeWidth={1.5} />
              Track Order
            </button>
            <a
              href="#stay-in-style"
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Headphones className="w-3.5 h-3.5 text-gold/80" strokeWidth={1.5} />
              Support
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'glass-noir border-line shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
            : 'bg-noir/95 border-gold/10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] lg:h-[78px] flex items-center justify-between gap-4">
          {/* Left: Mobile menu + Ornate Crown Brand Mark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5 text-ivory hover:text-gold transition-colors"
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('all');
                onSelectFabric('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hidden lg:flex items-center gap-3 group"
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <Crown className="w-8 h-8 text-gold drop-shadow-[0_2px_10px_rgba(201,169,110,0.35)]" strokeWidth={1.25} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-crest text-[24px] tracking-[0.26em] text-ivory group-hover:text-gold transition-colors">
                  KRYZE
                </span>
                <span className="text-[7px] tracking-[0.34em] uppercase text-gold/80 mt-1">
                  The Art of Quiet Luxury
                </span>
              </div>
            </a>
          </div>

          {/* Mobile Center Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="lg:hidden flex flex-col items-center leading-none"
          >
            <Crown className="w-4 h-4 text-gold mb-0.5" strokeWidth={1.4} />
            <span className="font-crest text-xl tracking-[0.28em] text-ivory pl-[0.28em]">
              KRYZE
            </span>
          </a>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectFabric('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`relative text-[13px] font-medium py-1 transition-colors ${
                activeCategory === 'all' ? 'text-gold' : 'text-ivory/85 hover:text-gold'
              }`}
            >
              Home
              {activeCategory === 'all' && (
                <span className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gold" />
              )}
            </button>

            <button
              type="button"
              onClick={() => goCategory('men')}
              className={`relative text-[13px] font-medium py-1 transition-colors ${
                activeCategory === 'men' ? 'text-gold' : 'text-ivory/85 hover:text-gold'
              }`}
            >
              Men
              {activeCategory === 'men' && (
                <span className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gold" />
              )}
            </button>

            <button
              type="button"
              onClick={() => goCategory('women')}
              className={`relative text-[13px] font-medium py-1 transition-colors ${
                activeCategory === 'women' ? 'text-gold' : 'text-ivory/85 hover:text-gold'
              }`}
            >
              Women
              {activeCategory === 'women' && (
                <span className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gold" />
              )}
            </button>

            {/* Collections Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCollectionsOpen((o) => !o)}
                className="flex items-center gap-1 text-[13px] font-medium text-ivory/85 hover:text-gold py-1 transition-colors"
              >
                Collections
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    collectionsOpen ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>
              {collectionsOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setCollectionsOpen(false)}
                  />
                  <div className="absolute left-0 mt-3 w-56 bg-charcoal border border-line rounded-lg shadow-2xl py-2 z-20 animate-scale-in">
                    {FABRIC_ITEMS.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => goFabric(item.value)}
                        className="w-full text-left px-4 py-2.5 text-xs tracking-wide text-ivory/85 hover:text-gold hover:bg-white/[0.04] transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <a
              href="#lifestyle"
              className="text-[13px] font-medium text-ivory/85 hover:text-gold py-1 transition-colors"
            >
              About
            </a>
            <a
              href="#fabrics"
              className="text-[13px] font-medium text-ivory/85 hover:text-gold py-1 transition-colors"
            >
              Journal
            </a>
            <a
              href="#stay-in-style"
              className="text-[13px] font-medium text-ivory/85 hover:text-gold py-1 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search"
              className="p-2 text-ivory/85 hover:text-gold transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="hidden sm:flex p-2 text-ivory/85 hover:text-gold transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="hidden sm:flex relative p-2 text-ivory/85 hover:text-gold transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-gold text-noir text-[9px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping bag"
              className="relative p-2 text-ivory hover:text-gold transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-gold text-noir text-[9px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[84%] max-w-sm bg-charcoal border-r border-line h-full flex flex-col shadow-2xl animate-slide-in-left z-10">
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <div className="flex items-center gap-2.5">
                <Crown className="w-5 h-5 text-gold" strokeWidth={1.4} />
                <span className="font-crest text-xl tracking-[0.26em] text-ivory">
                  KRYZE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-ivory hover:text-gold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
              <button
                type="button"
                onClick={() => goCategory('men')}
                className="text-left font-display text-3xl text-ivory hover:text-gold border-b border-line pb-3"
              >
                Men’s Collection
              </button>
              <button
                type="button"
                onClick={() => goCategory('women')}
                className="text-left font-display text-3xl text-ivory hover:text-gold border-b border-line pb-3"
              >
                Women’s Collection
              </button>

              <p className="text-[10px] tracking-[0.26em] uppercase text-gold pt-2">
                Signature Collections
              </p>
              <div className="flex flex-col gap-2.5 pl-1">
                {FABRIC_ITEMS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => goFabric(item.value)}
                    className="text-left text-sm text-ivory/80 hover:text-gold"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-line">
                <p className="text-[10px] tracking-[0.22em] uppercase text-ash mb-3">
                  Currency
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeCurrency(code)}
                      className={`py-2 px-3 text-[11px] rounded border transition-colors ${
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
