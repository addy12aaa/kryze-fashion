import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FABRIC_PILLARS } from '../data/products';
import { FabricFilter } from '../types';

interface FabricShowcaseProps {
  onSelectFabric: (fabric: FabricFilter) => void;
}

export const FabricShowcase: React.FC<FabricShowcaseProps> = ({ onSelectFabric }) => {
  const handleSelect = (filter: FabricFilter) => {
    onSelectFabric(filter);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="fabrics"
      className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      {/* Decorative Centered Section Header */}
      <div className="text-center mb-10 sm:mb-12">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="h-[1px] w-12 sm:w-28 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-gold font-medium">
            Our Signature Collections
          </span>
          <span className="h-[1px] w-12 sm:w-28 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-light text-ivory">
          Crafted for a Luxurious Life
        </h2>
      </div>

      {/* 4 Rounded Portrait Pillar Cards: LEATHER, LINEN, COTTON, PREMIUM */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
        {FABRIC_PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => handleSelect(pillar.filter)}
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-gold/20 hover:border-gold/70 bg-charcoal text-left transition-all duration-500"
          >
            <img
              src={pillar.image}
              alt={pillar.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 brightness-[0.86] group-hover:brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/92 via-noir/25 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
              <div>
                <h3 className="font-crest text-base sm:text-xl tracking-[0.14em] text-ivory group-hover:text-gold transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-ivory/75 mt-1 font-light">
                  {pillar.tagline}
                </p>
              </div>
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-ivory/45 group-hover:border-gold group-hover:bg-gold group-hover:text-noir text-ivory flex items-center justify-center shrink-0 transition-all">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
