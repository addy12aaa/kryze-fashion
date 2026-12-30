import React from 'react';
import { ArrowRight, Gem, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { HERO_MEDIA } from '../data/products';

const TRUST_ITEMS = [
  { icon: Gem, title: 'Premium Quality', short: 'Quality' },
  { icon: Truck, title: 'Free Shipping Across India', short: 'Shipping' },
  { icon: ShieldCheck, title: 'Secure Payments', short: 'Secure' },
  { icon: Headphones, title: 'Dedicated Support', short: 'Support' },
];

export const LifestyleBanner: React.FC = () => {
  return (
    <section id="lifestyle" className="w-full pt-6">
      {/* Panoramic "More Than Fashion" Campaign Banner */}
      <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] overflow-hidden border-y border-line">
        <img
          src={HERO_MEDIA.lifestyle}
          alt="More Than Fashion — Kryze Lifestyle"
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/55 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex flex-col justify-center">
          <div className="max-w-lg">
            <p className="font-crest text-xs tracking-[0.34em] uppercase text-gold mb-2.5">
              K &nbsp; KRYZE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-ivory leading-[1.02]">
              More Than Fashion
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory/80 font-light">
              A Lifestyle of Freedom, Style & Exploration.
            </p>
            <a
              href="#collection"
              className="mt-6 inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#E0C389] to-[#C29B59] text-noir text-xs font-semibold tracking-wide hover:brightness-110 transition-all shadow-lg"
            >
              Join the Journey
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 4-Column Trust Ribbon */}
      <div className="bg-[#0B0A09] border-b border-line">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-9 grid grid-cols-4 gap-3 sm:gap-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center sm:text-left"
              >
                <Icon className="w-6 h-6 text-gold shrink-0" strokeWidth={1.35} />
                <span className="hidden sm:inline text-xs lg:text-sm text-ivory/90 font-light leading-snug">
                  {item.title}
                </span>
                <span className="sm:hidden text-[10px] text-ivory/80">{item.short}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
