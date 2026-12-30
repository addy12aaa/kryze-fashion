import React from 'react';

const ITEMS = [
  'Pure Tuscan Full-Grain Leather',
  '100% Belgian Flax Linen',
  'Giza 45 Egyptian Cotton',
  'Grade-6A Mulberry Silk',
  'Inner Mongolian Cashmere',
  'Individually Numbered Editions',
  'Complimentary Bespoke Alterations',
];

export const MarqueeStrip: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="bg-[#060605] border-y border-line overflow-hidden py-4 select-none">
      <div className="flex w-max animate-marquee marquee-track">
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-10 px-8 whitespace-nowrap">
            <span className="font-crest text-[10px] tracking-[0.3em] uppercase text-ivory/80">
              {text}
            </span>
            <span className="text-gold text-xs">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
};
