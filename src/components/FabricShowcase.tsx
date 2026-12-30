import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
      className="bg-charcoal border-b border-line py-20 sm:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <p className="text-[10px] tracking-[0.36em] uppercase text-gold font-medium mb-3">
            Provenance & Purity
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-ivory leading-[1.05]">
            Only The World’s <span className="italic gold-gradient-text">Finest Cloths</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-ash leading-relaxed font-light">
            Every Maison Kryze garment begins with raw natural nobility — hand-selected hides, sunlit European flax, and rare long-staple Egyptian cotton engineered for all seasons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FABRIC_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => handleSelect(pillar.filter)}
              className="group bg-noir border border-line hover:border-gold/70 transition-all duration-500 text-left flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top brightness-[0.82] transition-transform duration-1000 group-hover:scale-105 group-hover:brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-transparent" />
                <span className="absolute top-4 left-4 font-crest text-sm tracking-[0.2em] text-gold bg-noir/75 backdrop-blur-sm border border-gold/30 px-3 py-1">
                  {pillar.no}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.26em] uppercase text-gold/90 mb-2">
                    {pillar.origin} · {pillar.spec}
                  </p>
                  <h3 className="font-display text-3xl text-ivory font-light leading-tight group-hover:text-gold transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs text-ash leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-ivory/85 group-hover:text-gold transition-colors">
                  <span>Explore {pillar.filter}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
