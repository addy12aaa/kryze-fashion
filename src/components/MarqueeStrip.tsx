import React from 'react';

const ITEMS = [
  'Complimentary Global Express Shipping',
  'Designed For Every Silhouette · XXS–3XL',
  'GOTS-Certified Organic Fabrics',
  '30-Day Effortless Returns',
  'Small-Batch Artisanal Craft',
  'Carbon-Neutral Packaging',
];

export const MarqueeStrip: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="bg-obsidian text-porcelain/90 border-y border-white/10 overflow-hidden py-3.5 select-none">
      <div className="flex w-max animate-marquee marquee-track">
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 px-6 whitespace-nowrap">
            <span className="text-[11px] tracking-[0.2em] uppercase font-medium">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
