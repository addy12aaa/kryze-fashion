import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Play, X } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import { CategorySlug } from '../types';

interface HeroProps {
  onSelectCategory: (cat: CategorySlug) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectCategory }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  const handleExplore = () => {
    onSelectCategory(slide.target);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section
        id="top"
        className="relative w-full h-[76vh] min-h-[540px] max-h-[820px] overflow-hidden bg-noir border-b border-line"
      >
        {/* Cinematic Background Slides */}
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === activeSlide ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={s.image}
              alt={`${s.titleTop} ${s.titleBottom}`}
              className={`w-full h-full object-cover object-[70%_25%] transition-transform duration-[7000ms] ease-out ${
                idx === activeSlide ? 'scale-105' : 'scale-100'
              }`}
            />
            {/* Rich espresso-black left vignette for gold typography */}
            <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/45 to-noir/25 sm:bg-gradient-to-r sm:from-[#090807]/95 sm:via-[#090807]/70 sm:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-transparent" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex flex-col justify-end sm:justify-center pb-16 sm:pb-0">
          <div key={slide.id} className="max-w-xl animate-fade-in-up">
            <p className="font-crest text-[11px] sm:text-xs tracking-[0.42em] uppercase text-gold/90 mb-3 sm:mb-4">
              {slide.eyebrow}
            </p>

            <h1 className="font-display text-[52px] sm:text-7xl lg:text-[86px] font-normal leading-[0.94] tracking-[-0.01em] gold-gradient-text">
              {slide.titleTop}
              <br />
              {slide.titleBottom}
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-ivory/90 font-light">
              {slide.subtitle}
            </p>
            <p className="mt-2 text-[11px] sm:text-xs tracking-[0.16em] text-ivory/65">
              {slide.tags}
            </p>

            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleExplore}
                className="group px-7 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E0C389] to-[#C29B59] text-noir text-xs sm:text-[13px] font-semibold tracking-wide hover:brightness-110 transition-all shadow-[0_8px_28px_rgba(201,169,110,0.3)] flex items-center gap-2.5"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="hidden sm:inline-flex items-center gap-3 text-xs sm:text-[13px] text-ivory/90 hover:text-gold transition-colors group"
              >
                <span className="w-10 h-10 rounded-full border border-ivory/40 group-hover:border-gold flex items-center justify-center transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                Watch Video
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Left Slide Controls (Desktop) */}
        <div className="hidden sm:flex absolute bottom-8 inset-x-0 z-10">
          <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous slide"
              className="text-ivory/70 hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] tracking-[0.26em] text-ivory/85 font-medium">
              {slide.code}
            </span>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="text-ivory/70 hover:text-gold transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Center Pagination Dots */}
        <div className="flex sm:hidden absolute bottom-5 inset-x-0 justify-center gap-2 z-10">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeSlide ? 'w-6 bg-gold' : 'w-1.5 bg-ivory/35'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Campaign Film Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-sm animate-fade-in"
            onClick={() => setVideoOpen(false)}
          />
          <div className="relative z-10 w-full max-w-3xl bg-charcoal border border-gold/40 rounded-xl overflow-hidden shadow-2xl animate-scale-in">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close film"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-noir/80 text-ivory hover:text-gold flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative aspect-video bg-noir flex items-center justify-center">
              <img
                src={slide.image}
                alt="Campaign preview"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/40 to-transparent flex flex-col items-center justify-center text-center p-6">
                <p className="font-crest text-xs tracking-[0.4em] text-gold mb-2">
                  KRYZE CAMPAIGN FILM · 2026
                </p>
                <h3 className="font-display text-4xl sm:text-5xl text-ivory">
                  The Art of Quiet Luxury
                </h3>
                <p className="text-xs sm:text-sm text-ash mt-3 max-w-md">
                  Filmed across Tuscany, Flanders, and Lake Como — showcasing pure full-grain leather, Belgian flax linen, and Giza Egyptian cotton.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
