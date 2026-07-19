import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Shield, AlertCircle } from 'lucide-react';
import { services } from '../../data/services';
import ServiceCard from '../ServiceCard';

interface ServicesSectionProps {
  onOpenWhatsapp: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsapp }) => {
  // Map our text IDs to Lucide Icon components
  const iconMap: Record<string, typeof Compass> = {
    'limpeza-completa': Compass,
    'limpeza-detalhada': Sparkles,
    'lavagem-estofados': Shield,
  };

  return (
    <section id="servicos" className="relative bg-dark-bg py-24 md:py-32">
      {/* Background soft lighting effects */}
      <div className="absolute top-[20%] left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-gold-main/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-gold-main"
          >
            Serviços Especializados
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl"
          >
            Cuidados que seu veículo merece.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto max-w-2xl text-base text-zinc-400"
          >
            Executamos processos detalhados com produtos específicos para resgatar e manter a integridade visual do seu veículo.
          </motion.p>
        </div>

        {/* Services Grid (Responsive: stacked on mobile, side by side on desktop) */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.id] || Sparkles;
            return (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                details={service.details}
                icon={IconComponent}
                index={index}
              />
            );
          })}
        </div>

        {/* Budget Disclaimer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-gold-main/10 bg-zinc-950/40 p-6 text-center md:flex-row md:p-8 md:text-left"
        >
          <div className="flex flex-col items-center gap-4 md:flex-row md:text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-main/10 text-gold-main">
              <AlertCircle size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold tracking-wide text-white-premium">
                Precisa de um orçamento personalizado?
              </h4>
              <p className="text-xs text-zinc-500 max-w-xl">
                O valor de cada serviço varia de acordo com o tamanho e estado de conservação do veículo. Fale conosco para alinhar a melhor solução.
              </p>
            </div>
          </div>
          
          <button
            onClick={onOpenWhatsapp}
            className="w-full rounded-full bg-gold-main px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-dark-bg transition-all hover:bg-gold-glow active:scale-[0.97] md:w-auto"
            type="button"
          >
            Consultar via WhatsApp
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesSection;
