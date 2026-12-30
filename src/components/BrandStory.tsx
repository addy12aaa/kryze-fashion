import React from 'react';
import { Leaf, Ruler, ShieldCheck, Globe } from 'lucide-react';
import { EDITORIAL_SPLIT_IMAGE } from '../data/products';

const PILLARS = [
  {
    icon: Ruler,
    title: 'Inclusive Sizing',
    desc: 'Tailored across XXS to 3XL and Kids 3Y–12Y with real-body drape testing.',
  },
  {
    icon: Leaf,
    title: 'Certified Organic',
    desc: 'GOTS-certified cotton, recycled Italian wool, and vegetable-tanned leathers.',
  },
  {
    icon: ShieldCheck,
    title: 'Built To Endure',
    desc: 'Reinforced seams, heavy 480gsm fleece, and timeless logo-free silhouettes.',
  },
  {
    icon: Globe,
    title: 'Global Express',
    desc: 'Fast carbon-neutral delivery to 60+ countries with 30-day free returns.',
  },
];

export const BrandStory: React.FC = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Image Frame */}
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden bg-stonewarm">
            <img
              src={EDITORIAL_SPLIT_IMAGE}
              alt="KRYZE Design Studio Craftsmanship"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating Editorial Stat Card */}
          <div className="absolute -bottom-5 right-4 sm:right-6 bg-obsidian text-porcelain px-6 py-5 shadow-2xl max-w-[230px]">
            <p className="font-display text-4xl font-light leading-none">94%</p>
            <p className="text-[11px] tracking-[0.12em] uppercase text-porcelain/75 mt-2 leading-snug">
              Organic & recycled fabrics across Collection 04
            </p>
          </div>
        </div>

        {/* Right Narrative & Pillars */}
        <div className="lg:col-span-6 pt-6 lg:pt-0">
          <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold mb-3">
            The KRYZE Standard
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.03] text-obsidian">
            Designed For <span className="italic font-light">Every Body,</span>
            <br />
            Every Mood.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-graphite leading-relaxed max-w-xl">
            KRYZE was created with a single conviction: remarkable design should belong to everyone. Whether you are dressing for a boardroom presentation, a weekend city walk, or your child’s first adventure, every piece shares the same obsession with proportion, comfort, and permanence.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-stonewarm text-terracotta flex items-center justify-center">
                    <Icon className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-obsidian">{pillar.title}</h3>
                    <p className="text-xs text-graphite mt-1 leading-relaxed">
                      {pillar.desc}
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
