import React from 'react';
import { Star, Quote } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/products';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="bg-obsidian text-porcelain py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-terracotta font-semibold mb-2">
              Community Voices
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium">
              Worn Around The <span className="italic font-light">World</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex gap-0.5 text-terracotta">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="font-semibold">4.9 / 5</span>
            <span className="text-porcelain/60 text-xs">(1,840+ reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white/[0.04] border border-white/10 p-6 flex flex-col justify-between hover:border-terracotta/60 transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5 text-terracotta">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-white/20" />
                </div>
                <p className="text-sm text-porcelain/85 leading-relaxed font-light">
                  “{review.comment}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-sm font-medium text-porcelain">{review.name}</p>
                <p className="text-[11px] text-porcelain/55 mt-0.5">
                  {review.role} · {review.city}
                </p>
                <p className="text-[10px] tracking-[0.14em] uppercase text-terracotta mt-2">
                  {review.productName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
