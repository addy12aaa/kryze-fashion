import React from 'react';
import { Award, Scissors, ShieldCheck, Globe } from 'lucide-react';
import { HERO_MEDIA } from '../data/products';

const PROMISES = [
  {
    icon: Award,
    title: 'Numbered Authenticity',
    desc: 'Every garment carries an engraved woven edition number and provenance certificate.',
  },
  {
    icon: Scissors,
    title: 'Complimentary Tailoring',
    desc: 'Private alteration credits included with every suit, coat, and silk gown.',
  },
  {
    icon: ShieldCheck,
    title: 'Heirloom Materials',
    desc: 'Strictly pure leather, Belgian flax, Egyptian cotton, cashmere, and mulberry silk.',
  },
  {
    icon: Globe,
    title: 'White-Glove Dispatch',
    desc: 'Delivered in matte obsidian keepsake boxes via insured global courier.',
  },
];

export const BrandStory: React.FC = () => {
  return (
    <section
      id="atelier"
      className="bg-espresso border-y border-line py-20 sm:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/3] lg:aspect-[4/5] overflow-hidden border border-line bg-noir">
            <img
              src={HERO_MEDIA.atelier}
              alt="Maison Kryze Private Atelier"
              loading="lazy"
              className="w-full h-full object-cover brightness-[0.78]"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-6 -right-4 bg-noir border border-gold/40 px-7 py-6 shadow-2xl max-w-[260px]">
            <p className="font-crest text-3xl text-gold leading-none tracking-widest">
              100%
            </p>
            <p className="text-[10px] tracking-[0.22em] uppercase text-ivory/75 mt-2 leading-relaxed">
              Natural noble fibers. Zero synthetic blends.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-[10px] tracking-[0.36em] uppercase text-gold font-medium mb-3">
            The Private Atelier
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-ivory leading-[1.04]">
            Silence Is The Loudest <span className="italic gold-gradient-text">Luxury.</span>
          </h2>
          <p className="mt-6 text-sm text-ash leading-relaxed font-light max-w-xl">
            Maison Kryze was founded for the discerning gentleman and lady who refuse fleeting trends and loud logos. Across strictly two houses — <span className="text-ivory">Men</span> and <span className="text-ivory">Women</span> — we release limited small-batch editions sculpted from pure Tuscan leather, Belgian linen, and Giza Egyptian cotton.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-7">
            {PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 border border-gold/40 text-gold flex items-center justify-center bg-noir/60">
                    <Icon className="w-4 h-4" strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-ivory font-normal">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-ash mt-1 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
