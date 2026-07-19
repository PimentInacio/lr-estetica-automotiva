import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryItems } from '../../data/gallery';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'interior' | 'estofados' | 'externo' | 'detalhes'>('todos');

  const filters = [
    { label: 'Todos', value: 'todos' },
    { label: 'Interior', value: 'interior' },
    { label: 'Estofados', value: 'estofados' },
    { label: 'Externo', value: 'externo' },
    { label: 'Detalhes', value: 'detalhes' },
  ];

  const filteredItems = activeFilter === 'todos'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="galeria" className="relative bg-dark-bg py-24 md:py-32">
      {/* Background decoration light */}
      <div className="absolute left-1/2 bottom-[10%] h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-gold-main/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-main">
            Galeria Premium
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl">
            Nosso trabalho em imagens.
          </h2>
          <p className="mx-auto max-w-2xl text-base text-zinc-400">
            Veja em detalhes a precisão do nosso trabalho de limpeza e higienização.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value as any)}
              className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter.value
                  ? 'bg-gold-main text-dark-bg font-semibold shadow-lg shadow-gold-main/15'
                  : 'border border-zinc-900 bg-zinc-950/40 text-zinc-400 hover:border-gold-main/20 hover:text-white-premium'
              }`}
              type="button"
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid with AnimatePresence for layout transition */}
        <motion.div
          layout
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="gallery-zoom group relative aspect-square overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950"
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />

                {/* Hover Overlay info */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/60 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-main">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white-premium">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Temporary Placeholder UI Notice */}
        <div className="mt-12 text-center">
          <p className="text-[10px] text-zinc-600">
            * Imagens ilustrativas para fins de desenvolvimento. Serão substituídas por fotos dos serviços reais da LR.
          </p>
        </div>

      </div>
    </section>
  );
};

export default GallerySection;
