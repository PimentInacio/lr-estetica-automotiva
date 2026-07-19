import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, SprayCan, CheckCircle2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const trustPoints = [
    {
      icon: Clock,
      title: 'Hora Marcada',
      desc: 'Atendimento pontual com agendamento prévio, garantindo que seu veículo receba atenção exclusiva no tempo certo.'
    },
    {
      icon: ShieldCheck,
      title: 'Cuidado Focado',
      desc: 'Processo minucioso que atinge desde frestas de painéis até as partes externas menos visíveis.'
    },
    {
      icon: SprayCan,
      title: 'Produtos de Linha',
      desc: 'Uso exclusivo de limpadores e condicionadores específicos para superfícies automotivas, evitando danos aos materiais.'
    },
    {
      icon: CheckCircle2,
      title: 'Resultado Profissional',
      desc: 'Entrega de um carro limpo, com acabamento seco, agradável ao toque e com aroma suave de renovação.'
    }
  ];

  return (
    <section id="experiencia" className="relative bg-zinc-950 py-24 md:py-32">
      {/* Glow highlight */}
      <div className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full bg-gold-main/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          
          {/* Left Block: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-main">
              Experiência LR
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl leading-tight">
              Cuidado em cada detalhe.
            </h2>
            <p className="text-base leading-relaxed text-zinc-400 md:text-lg">
              Na LR Estética Automotiva, acreditamos que a limpeza vai muito além da estética. Cada veículo é tratado com respeito e atenção dedicada para recuperar a agradável sensação de carro limpo, bem cuidado e valorizado.
            </p>
            
            <div className="border-l-2 border-gold-main/40 pl-4 py-1">
              <p className="text-sm italic text-zinc-500">
                "Não trabalhamos com pressa. Focamos no acabamento ideal para devolver a você o prazer de dirigir um carro novo de novo."
              </p>
            </div>
          </motion.div>

          {/* Right Block: Trust Points Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {trustPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="rounded-xl border border-zinc-900 bg-dark-bg p-6 transition-colors hover:border-gold-main/10"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-main/5 text-gold-main">
                  <point.icon size={20} />
                </div>
                <h3 className="text-base font-bold tracking-wide text-white-premium">
                  {point.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
