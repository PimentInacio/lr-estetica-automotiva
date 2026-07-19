import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowDown, Sparkles, Shield, Compass } from 'lucide-react';
import heroCarImg from '../../assets/images/hero_car.png';

interface HeroProps {
  onOpenWhatsapp: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWhatsapp }) => {
  const quickServices = [
    { name: 'Limpeza Completa', icon: Compass, desc: 'Cuidado interno e externo essencial' },
    { name: 'Limpeza Detalhada', icon: Sparkles, desc: 'Foco técnico em cada detalhe' },
    { name: 'Lavagem dos Estofados', icon: Shield, desc: 'Higienização profunda interna' },
  ];

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-dark-bg pt-24 md:pt-32"
    >
      {/* Background Golden Light Glows (Cinematic Lighting) */}
      <div className="absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-gold-main/5 blur-[120px]" />
      <div className="absolute bottom-20 left-10 h-[300px] w-[300px] rounded-full bg-gold-main/5 blur-[100px]" />

      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Column: Text & CTA */}
          <div className="z-10 flex flex-col text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white-premium md:text-6xl lg:text-7xl leading-tight">
                Seu carro <br className="hidden md:inline" />
                <span className="gold-text-gradient font-bold italic">novo de novo.</span>
              </h1>
              
              <p className="mx-auto max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg lg:mx-0 lg:max-w-md">
                Estética automotiva com cuidado em cada detalhe para deixar seu veículo limpo, renovado e impecável.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <button
                onClick={onOpenWhatsapp}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-main px-8 py-4 text-sm font-semibold uppercase tracking-wider text-dark-bg shadow-xl transition-all hover:bg-gold-glow hover:shadow-gold-main/20 active:scale-95 sm:w-auto"
                type="button"
              >
                <MessageSquare size={18} className="fill-dark-bg" />
                Agendar pelo WhatsApp
              </button>
              
              <a
                href="#servicos"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/40 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-zinc-300 transition-all hover:border-gold-main/30 hover:text-white-premium active:scale-95 sm:w-auto"
              >
                Ver serviços
                <ArrowDown size={16} className="text-zinc-500 animate-bounce" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Car Render */}
          <div className="relative flex justify-center lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[500px] lg:max-w-none"
            >
              {/* Gold backlight reflection behind car */}
              <div className="absolute inset-0 -z-10 bg-radial from-gold-main/15 to-transparent blur-3xl" />
              
              <img
                src={heroCarImg}
                alt="Carro Sedan Premium em estúdio de detalhamento da LR"
                className="h-auto w-full object-contain filter drop-shadow-[0_20px_50px_rgba(201,163,90,0.15)]"
                loading="eager"
              />
              
              {/* Radial shadow and ground reflection placeholder */}
              <div className="mx-auto -mt-6 h-6 w-[85%] rounded-full bg-black/80 blur-md" />
            </motion.div>
          </div>
        </div>

        {/* Quick Service Badges Row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 border-t border-zinc-900 pt-12 md:mt-24"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {quickServices.map((qs, i) => (
              <a
                href="#servicos"
                key={i}
                className="group flex items-start gap-4 rounded-2xl border border-gold-main/5 bg-zinc-950/40 p-5 transition-all hover:border-gold-main/20 hover:bg-zinc-900/30"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-main/5 text-gold-main transition-colors group-hover:bg-gold-main/15">
                  <qs.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-white-premium group-hover:text-gold-main transition-colors">
                    {qs.name}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1">
                    {qs.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
