import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Flame } from 'lucide-react';

export const ImpactSection: React.FC = () => {
  const pillars = [
    {
      icon: Sparkles,
      title: 'Aparência Renovada',
      desc: 'Revitalização completa do interior e exterior para devolver o aspecto de carro recém-saído da concessionária.'
    },
    {
      icon: Trophy,
      title: 'Padrão de Excelência',
      desc: 'Processo rigoroso e manual de higienização com foco na conservação de longo prazo.'
    },
    {
      icon: Flame,
      title: 'Valorização Imediata',
      desc: 'Um veículo limpo e bem cuidado se destaca no trânsito e retém significativamente mais valor de mercado.'
    }
  ];

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-24 md:py-32">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-[15%] w-px bg-linear-to-b from-transparent via-gold-main/10 to-transparent pointer-events-none hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[15%] w-px bg-linear-to-b from-transparent via-gold-main/10 to-transparent pointer-events-none hidden md:block" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        
        {/* Core Slogan/Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          {/* Subtle gold line divider */}
          <div className="mx-auto h-0.5 w-16 bg-gold-main" />
          
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl leading-tight">
            Detalhes que transformam a <br className="hidden md:inline" />
            aparência do seu carro.
          </h2>
          
          <p className="mx-auto max-w-2xl text-base text-zinc-400 md:text-lg">
            Da limpeza ao acabamento, cada etapa é pensada com carinho e precisão técnica para restaurar o brilho e valorizar o seu veículo.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative rounded-2xl border border-zinc-900 bg-dark-bg/60 p-8 text-center transition-all hover:border-gold-main/20"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold-main/5 text-gold-main transition-colors group-hover:bg-gold-main/15">
                <pillar.icon size={20} />
              </div>
              <h3 className="text-lg font-bold tracking-wide text-white-premium group-hover:text-gold-main transition-colors">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-500 leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ImpactSection;
