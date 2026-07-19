import React from 'react';
import { reviews } from '../../data/reviews';
import ReviewCard from './ReviewCard';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="relative bg-zinc-950 py-24 md:py-32">
      {/* Background radial glow */}
      <div className="absolute right-10 bottom-10 h-[300px] w-[300px] rounded-full bg-gold-main/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-main">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl">
            Clientes que confiaram na LR
          </h2>
          <p className="mx-auto max-w-2xl text-base text-zinc-400">
            Mais do que limpar veículos, nosso compromisso é entregar cuidado, atenção e resultado em cada detalhe.
          </p>
        </div>

        {/* Reviews Grid & Mobile Carousel */}
        {/* We use horizontal overflow-x-auto on mobile/tablet for a native, smooth horizontal scroll experience, and standard grid layout on desktop */}
        <div className="mt-16 -mx-6 flex gap-6 overflow-x-auto px-6 pb-6 snap-x snap-mandatory scroll-smooth md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:p-0 md:pb-0">
          {reviews.slice(0, 3).map((review, index) => (
            <div key={review.id} className="w-[85vw] shrink-0 snap-center snap-always md:w-auto">
              <ReviewCard
                name={review.name}
                rating={review.rating}
                service={review.service}
                comment={review.comment}
                date={review.date}
                index={index}
              />
            </div>
          ))}
        </div>

        {/* Temporary Placeholder UI Notice */}
        <div className="mt-12 text-center">
          <p className="text-[10px] text-zinc-600">
            * Avaliações temporárias ilustrativas para fins de demonstração do layout.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;
