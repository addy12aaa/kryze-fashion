import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import { CategorySlug } from '../types';

interface HeroProps {
  onSelectCategory: (cat: CategorySlug) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const handleExplore = (cat: CategorySlug) => {
    onSelectCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative w-full h-[78vh] min-h-[540px] max-h-[860px] overflow-hidden bg-obsidian"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={`${s.title} ${s.italicWord}`}
            className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
              idx === activeSlide ? 'scale-105' : 'scale-100'
            }`}
          />
          {/* Rich editorial gradient scrim for crystal-clear typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/35 to-obsidian/15 sm:bg-gradient-to-r sm:from-obsidian/80 sm:via-obsidian/40 sm:to-transparent" />
        </div>
      ))}

      {/* Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex flex-col justify-end sm:justify-center pb-14 sm:pb-0">
        <div key={slide.id} className="max-w-xl xl:max-w-2xl animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <span className="w-8 h-[1px] bg-terracotta" />
            <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-porcelain/90 font-medium">
              {slide.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] text-porcelain font-normal leading-[0.98] tracking-[-0.02em]">
            {slide.title}
            <br />
            <span className="italic font-light text-porcelain/95">
              {slide.italicWord}
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-porcelain/80 font-light leading-relaxed max-w-lg">
            {slide.subtitle}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => handleExplore(slide.targetCategory)}
              className="group px-7 sm:px-8 py-3.5 sm:py-4 bg-porcelain text-obsidian text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta hover:text-white transition-all duration-300 flex items-center gap-2.5"
            >
              {slide.primaryCta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#lookbook"
              className="px-7 sm:px-8 py-3.5 sm:py-4 border border-porcelain/50 text-porcelain text-xs tracking-[0.18em] uppercase font-medium hover:bg-porcelain/15 backdrop-blur-sm transition-all duration-300"
            >
              {slide.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="absolute bottom-5 sm:bottom-8 inset-x-0 z-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          {/* Slide Progress Indicators */}
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-[2px] transition-all duration-500 ${
                  idx === activeSlide
                    ? 'w-12 sm:w-16 bg-porcelain'
                    : 'w-5 sm:w-7 bg-porcelain/35 hover:bg-porcelain/65'
                }`}
              />
            ))}
            <span className="ml-2 text-[11px] tracking-[0.2em] text-porcelain/80 font-medium hidden sm:inline">
              {slide.seasonTag}
            </span>
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveSlide(
                  (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              aria-label="Previous slide"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-porcelain/35 text-porcelain hover:bg-porcelain hover:text-obsidian transition-colors flex items-center justify-center backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-porcelain/35 text-porcelain hover:bg-porcelain hover:text-obsidian transition-colors flex items-center justify-center backdrop-blur-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
