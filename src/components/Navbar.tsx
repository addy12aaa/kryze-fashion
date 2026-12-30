import React, { useState, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronRight,
  Globe,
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

const NAV_LINKS: { label: string; slug: CategorySlug }[] = [
  { label: 'New In', slug: 'new-in' },
  { label: 'Women', slug: 'women' },
  { label: 'Men', slug: 'men' },
  { label: 'Streetwear', slug: 'streetwear' },
  { label: 'Kids', slug: 'kids' },
  { label: 'Footwear', slug: 'footwear' },
  { label: 'Accessories', slug: 'accessories' },
];

const ANNOUNCEMENTS = [
  'Complimentary express worldwide shipping on orders over $150',
  'New Drop · Autumn / Winter Collection 04 is now live',
  'Use code KRYZE15 for 15% off your first order',
];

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
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleNavClick = (slug: CategorySlug) => {
    onSelectCategory(slug);
    setMobileMenuOpen(false);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-obsidian text-porcelain text-[11px] sm:text-xs tracking-[0.14em] uppercase py-2.5 px-4 text-center relative z-50">
        <p key={announcementIdx} className="animate-fade-in truncate">
          {ANNOUNCEMENTS[announcementIdx]}
        </p>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'glass-header border-hairline shadow-[0_8px_30px_rgba(17,17,16,0.04)]'
            : 'bg-porcelain/95 border-hairline/70'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-3 lg:gap-8">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 text-obsidian hover:text-terracotta transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group"
            >
              <span className="font-display text-2xl sm:text-[28px] lg:text-[30px] font-semibold tracking-[0.22em] text-obsidian group-hover:text-terracotta transition-colors leading-none">
                KRYZE
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-terracotta mb-3" />
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = activeCategory === link.slug;
              return (
                <button
                  key={link.slug}
                  type="button"
                  onClick={() => handleNavClick(link.slug)}
                  className={`relative text-[12px] tracking-[0.14em] uppercase font-medium py-1 transition-colors ${
                    isActive
                      ? 'text-terracotta'
                      : 'text-obsidian/80 hover:text-obsidian'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-terracotta transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              );
            })}
            <a
              href="#lookbook"
              className="text-[12px] tracking-[0.14em] uppercase font-medium text-obsidian/80 hover:text-obsidian py-1 transition-colors"
            >
              Lookbook
            </a>
          </nav>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-3">
            {/* Currency Switcher (Desktop/Tablet) */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                className="flex items-center gap-1.5 text-[11px] tracking-[0.12em] uppercase font-medium text-obsidian/75 hover:text-obsidian px-2 py-1.5 rounded-full hover:bg-stonewarm transition-colors"
                aria-label="Select currency"
              >
                <Globe className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{CURRENCIES[currency].label}</span>
              </button>

              {currencyOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setCurrencyOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-36 bg-white border border-hairline shadow-xl py-1.5 z-20 animate-scale-in">
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          onChangeCurrency(code);
                          setCurrencyOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs tracking-wider flex items-center justify-between transition-colors ${
                          currency === code
                            ? 'bg-stonewarm text-obsidian font-semibold'
                            : 'text-graphite hover:bg-porcelain hover:text-obsidian'
                        }`}
                      >
                        <span>{CURRENCIES[code].label}</span>
                        <span className="text-[10px] text-graphite">{code}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search catalog"
              className="p-2 text-obsidian/80 hover:text-terracotta hover:bg-stonewarm/70 rounded-full transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="hidden sm:flex p-2 text-obsidian/80 hover:text-terracotta hover:bg-stonewarm/70 rounded-full transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-2 text-obsidian/80 hover:text-terracotta hover:bg-stonewarm/70 rounded-full transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-terracotta text-white text-[9px] font-semibold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping bag"
              className="relative flex items-center gap-2 pl-2 pr-2.5 sm:pr-3 py-1.5 rounded-full bg-obsidian text-porcelain hover:bg-terracotta transition-colors ml-1"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
              <span className="text-[11px] font-semibold tracking-wider">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-obsidian/45 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[86%] max-w-sm bg-porcelain h-full flex flex-col shadow-2xl animate-slide-in-left z-10">
            <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
              <span className="font-display text-2xl font-semibold tracking-[0.22em]">
                KRYZE
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 -mr-2 text-obsidian hover:text-terracotta transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              <p className="px-6 pb-2 text-[10px] tracking-[0.2em] uppercase text-graphite font-semibold">
                Departments
              </p>
              <nav className="divide-y divide-hairline/60">
                <button
                  type="button"
                  onClick={() => handleNavClick('all')}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-stonewarm transition-colors"
                >
                  <span className="font-display text-2xl font-medium">Shop All</span>
                  <ChevronRight className="w-4 h-4 text-graphite" />
                </button>
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.slug}
                    type="button"
                    onClick={() => handleNavClick(link.slug)}
                    className={`w-full px-6 py-4 flex items-center justify-between text-left hover:bg-stonewarm transition-colors ${
                      activeCategory === link.slug ? 'text-terracotta' : 'text-obsidian'
                    }`}
                  >
                    <span className="font-display text-2xl font-medium">{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-graphite" />
                  </button>
                ))}
                <a
                  href="#lookbook"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-stonewarm transition-colors"
                >
                  <span className="font-display text-2xl font-medium">Lookbook</span>
                  <ChevronRight className="w-4 h-4 text-graphite" />
                </a>
              </nav>

              <div className="px-6 mt-8 pt-6 border-t border-hairline">
                <p className="text-[10px] tracking-[0.2em] uppercase text-graphite font-semibold mb-3">
                  Currency
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeCurrency(code)}
                      className={`py-2 px-3 text-xs tracking-wider border transition-colors ${
                        currency === code
                          ? 'bg-obsidian text-porcelain border-obsidian'
                          : 'border-hairline text-obsidian hover:border-obsidian'
                      }`}
                    >
                      {CURRENCIES[code].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-hairline bg-stonewarm/60 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full py-3 bg-obsidian text-porcelain text-xs tracking-[0.16em] uppercase font-medium flex items-center justify-center gap-2 hover:bg-terracotta transition-colors"
              >
                <User className="w-4 h-4" />
                Member Account
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
