import React from 'react';
import { ArrowRight, Crown } from 'lucide-react';
import { HERO_MEDIA } from '../data/products';
import { CategorySlug, FabricFilter } from '../types';

interface DualHouseCardsProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onSelectFabric: (fab: FabricFilter) => void;
}

export const DualHouseCards: React.FC<DualHouseCardsProps> = ({
  onSelectCategory,
  onSelectFabric,
}) => {
  const enter = (cat: 'men' | 'women') => {
    onSelectCategory(cat);
    onSelectFabric('All');
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {/* MEN'S COLLECTION CARD */}
        <button
          type="button"
          onClick={() => enter('men')}
          className="group relative h-[220px] sm:h-[260px] lg:h-[290px] rounded-xl overflow-hidden border border-gold/25 hover:border-gold/70 transition-all duration-500 text-left bg-[#1A140F]"
        >
          <img
            src={HERO_MEDIA.men}
            alt="Men's Collection"
            className="absolute right-0 top-0 w-[62%] h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241B12] via-[#1B140E]/92 to-transparent" />

          <div className="relative z-10 h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between max-w-[65%]">
            <Crown className="w-6 h-6 text-gold/80" strokeWidth={1.3} />

            <div>
              <h2 className="font-crest text-xl sm:text-2xl lg:text-[28px] tracking-[0.08em] text-ivory leading-tight">
                MEN’S
                <br />
                COLLECTION
              </h2>
              <p className="text-xs text-ivory/70 mt-2 font-light leading-snug">
                Timeless Style.
                <br className="hidden sm:block" /> Infinite Confidence.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-gold mt-4 group-hover:gap-3 transition-all">
                Shop Men
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </button>

        {/* WOMEN'S COLLECTION CARD */}
        <button
          type="button"
          onClick={() => enter('women')}
          className="group relative h-[220px] sm:h-[260px] lg:h-[290px] rounded-xl overflow-hidden border border-gold/25 hover:border-gold/70 transition-all duration-500 text-left bg-[#1A140F]"
        >
          <img
            src={HERO_MEDIA.women}
            alt="Women's Collection"
            className="absolute right-0 top-0 w-[62%] h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241B12] via-[#1B140E]/92 to-transparent" />

          <div className="relative z-10 h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between max-w-[65%]">
            <Crown className="w-6 h-6 text-gold/80" strokeWidth={1.3} />

            <div>
              <h2 className="font-crest text-xl sm:text-2xl lg:text-[28px] tracking-[0.08em] text-ivory leading-tight">
                WOMEN’S
                <br />
                COLLECTION
              </h2>
              <p className="text-xs text-ivory/70 mt-2 font-light leading-snug">
                Grace in Every Detail.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-gold mt-4 group-hover:gap-3 transition-all">
                Shop Women
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
};
