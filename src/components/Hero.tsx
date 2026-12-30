import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/products';
import { CategorySlug } from '../types';

interface HeroProps {
  onSelectCategory: (cat: CategorySlug) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory }) => {
  const [hoveredSide, setHoveredSide] = useState<'men' | 'women' | null>(null);

  const enterHouse = (cat: 'men' | 'women') => {
    onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative w-full h-[84vh] min-h-[600px] max-h-[900px] overflow-hidden bg-noir"
    >
      {/* Monumental Split Curtain — ONLY MEN & WOMEN */}
      <div className="w-full h-full flex flex-col sm:flex-row">
        {/* LEFT: MEN'S MAISON */}
        <button
          type="button"
          onClick={() => enterHouse('men')}
          onMouseEnter={() => setHoveredSide('men')}
          onMouseLeave={() => setHoveredSide(null)}
          className={`relative overflow-hidden text-left group transition-all duration-700 ease-out focus:outline-none h-1/2 sm:h-full border-b sm:border-b-0 sm:border-r border-gold/25 ${
            hoveredSide === 'men'
              ? 'sm:w-[57%]'
              : hoveredSide === 'women'
              ? 'sm:w-[43%]'
              : 'sm:w-1/2'
          } w-full`}
        >
          <img
            src={HERO_MEDIA.men}
            alt="Maison Kryze Men's Tailoring"
            className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105 brightness-[0.72] group-hover:brightness-[0.82]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/25 to-noir/35" />

          <div className="absolute inset-x-0 bottom-7 sm:bottom-12 px-6 sm:px-10 lg:px-14 flex items-end justify-between">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold font-medium mb-1.5">
                House I · Menswear
              </p>
              <h2 className="font-crest text-3xl sm:text-4xl lg:text-5xl tracking-[0.18em] text-ivory font-normal">
                MEN
              </h2>
              <p className="text-xs text-ivory/70 mt-1.5 font-light tracking-wide">
                Pure Leather · Belgian Linen · Cashmere Tailoring
              </p>
            </div>
            <span className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-gold border-b border-gold/50 pb-1 group-hover:gap-3 transition-all">
              Enter
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>

        {/* RIGHT: WOMEN'S MAISON */}
        <button
          type="button"
          onClick={() => enterHouse('women')}
          onMouseEnter={() => setHoveredSide('women')}
          onMouseLeave={() => setHoveredSide(null)}
          className={`relative overflow-hidden text-left group transition-all duration-700 ease-out focus:outline-none h-1/2 sm:h-full ${
            hoveredSide === 'women'
              ? 'sm:w-[57%]'
              : hoveredSide === 'men'
              ? 'sm:w-[43%]'
              : 'sm:w-1/2'
          } w-full`}
        >
          <img
            src={HERO_MEDIA.women}
            alt="Maison Kryze Women's Couture"
            className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105 brightness-[0.72] group-hover:brightness-[0.82]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/25 to-noir/35" />

          <div className="absolute inset-x-0 bottom-7 sm:bottom-12 px-6 sm:px-10 lg:px-14 flex items-end justify-between">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold font-medium mb-1.5">
                House II · Womenswear
              </p>
              <h2 className="font-crest text-3xl sm:text-4xl lg:text-5xl tracking-[0.18em] text-ivory font-normal">
                WOMEN
              </h2>
              <p className="text-xs text-ivory/70 mt-1.5 font-light tracking-wide">
                Mulberry Silk · Giza Cotton · Tailored Leather
              </p>
            </div>
            <span className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-gold border-b border-gold/50 pb-1 group-hover:gap-3 transition-all">
              Enter
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>
      </div>

      {/* Floating Center Royal Title Plaque */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10 px-4">
        <div className="text-center max-w-2xl px-6 sm:px-10 py-6 sm:py-8 bg-noir/40 backdrop-blur-[6px] border border-gold/25">
          <p className="text-[9px] sm:text-[10px] tracking-[0.42em] uppercase text-gold mb-2 sm:mb-3">
            Est. MMXXVI · Private Fashion House
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-ivory leading-[0.98] tracking-[0.02em]">
            Crafted For <span className="italic gold-gradient-text font-normal">Royalty.</span>
          </h1>
          <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-ivory/75">
            Only Two Houses · Men & Women
          </p>
        </div>
      </div>
    </section>
  );
};
