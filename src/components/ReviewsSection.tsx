import React from 'react';
import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/products';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="bg-noir py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-[10px] tracking-[0.36em] uppercase text-gold font-medium mb-3">
            Patron Impressions
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-ivory">
            Trusted By <span className="italic gold-gradient-text">Collectors</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-charcoal border border-line p-8 flex flex-col justify-between hover:border-gold/50 transition-colors duration-500"
            >
              <div>
                <div className="flex gap-1 text-gold mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-display text-xl sm:text-2xl font-light italic text-ivory/90 leading-relaxed">
                  “{review.comment}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-line">
                <p className="font-crest text-xs tracking-[0.2em] uppercase text-ivory">
                  {review.name}
                </p>
                <p className="text-[11px] text-ash mt-1">
                  {review.role} · {review.city}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold mt-2">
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
