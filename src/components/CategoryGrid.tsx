import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/products';
import { CategorySlug } from '../types';

interface CategoryGridProps {
  onSelectCategory: (cat: CategorySlug) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  const handleClick = (slug: CategorySlug) => {
    onSelectCategory(slug);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold mb-2">
            Shop By Department
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.01em] text-obsidian">
            Curated For <span className="italic font-light">Everyone</span>
          </h2>
        </div>
        <button
          type="button"
          onClick={() => handleClick('all')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-semibold text-obsidian border-b border-obsidian pb-1 hover:text-terracotta hover:border-terracotta transition-colors self-start sm:self-auto"
        >
          View Full Collection
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Responsive 2 -> 3 -> 6 bento editorial grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
        {CATEGORY_CARDS.map((card) => (
          <button
            key={card.slug}
            type="button"
            onClick={() => handleClick(card.slug)}
            className="group relative aspect-[3/4] overflow-hidden bg-stonewarm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <img
              src={card.image}
              alt={card.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent transition-opacity duration-300 group-hover:from-obsidian/90" />

            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-porcelain/90 text-obsidian flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <p className="text-[10px] tracking-[0.18em] uppercase text-porcelain/75 mb-1">
                {card.count}
              </p>
              <h3 className="font-display text-2xl sm:text-[26px] text-porcelain font-medium leading-none">
                {card.title}
              </h3>
              <p className="mt-1.5 text-[11px] text-porcelain/80 line-clamp-2 leading-snug opacity-90 sm:opacity-0 sm:max-h-0 sm:group-hover:opacity-100 sm:group-hover:max-h-12 transition-all duration-300 overflow-hidden">
                {card.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
