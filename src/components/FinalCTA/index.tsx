import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Calendar } from 'lucide-react';

interface FinalCTAProps {
  onOpenWhatsapp: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenWhatsapp }) => {
  return (
    <section className="relative overflow-hidden bg-dark-bg py-24 md:py-32">
      {/* Intense golden ambient glow behind the card */}
      <div className="absolute inset-0 bg-radial from-gold-main/10 via-transparent to-transparent opacity-60 pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl border border-gold-main/20 bg-zinc-950 px-8 py-16 text-center shadow-2xl md:px-16 md:py-20"
        >
          {/* Glass design effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-gold-main/[0.02] to-transparent pointer-events-none" />

          {/* Glowing back lights inside the panel */}
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-gold-main/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-gold-main/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            {/* Header info */}
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-main/20 bg-gold-main/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-main">
                <Calendar size={12} />
                Agendas Abertas
              </span>
              
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl max-w-2xl mx-auto leading-tight">
                Pronto para deixar seu carro <br className="hidden sm:inline" />
                <span className="gold-text-gradient italic">impecável</span> essa semana?
              </h2>
              
              <p className="mx-auto max-w-md text-sm text-zinc-400 md:text-base">
                Fale com a LR Estética Automotiva, tire suas dúvidas e agende seu horário pelo WhatsApp.
              </p>
            </div>

            {/* Action button */}
            <div className="flex justify-center">
              <button
                onClick={onOpenWhatsapp}
                className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-main px-10 py-4.5 text-sm font-semibold uppercase tracking-wider text-dark-bg shadow-xl transition-all hover:bg-gold-glow hover:scale-[1.02] hover:shadow-gold-main/25 active:scale-98 sm:w-auto"
                type="button"
              >
                <MessageSquare size={18} className="fill-dark-bg transition-transform group-hover:scale-110" />
                Agendar pelo WhatsApp
              </button>
            </div>

            {/* Additional Info / Slogan */}
            <div className="border-t border-zinc-900/60 pt-8 text-center text-xs text-zinc-500">
              <span>LR Estética Automotiva — "Seu carro novo de novo."</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
