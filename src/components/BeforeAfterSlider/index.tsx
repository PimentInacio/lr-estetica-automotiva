import React, { useState } from 'react';
import beforeSeatImg from '../../assets/images/before_seat.png';
import afterSeatImg from '../../assets/images/after_seat.png';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="antes-depois" className="relative bg-dark-bg py-24 md:py-32">
      {/* Background soft glow */}
      <div className="absolute left-10 top-1/4 h-[250px] w-[250px] rounded-full bg-gold-main/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-main">
            Transformação
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white-premium md:text-5xl">
            Resultado que aparece no detalhe.
          </h2>
          <p className="mx-auto max-w-2xl text-base text-zinc-400">
            Compare a transformação visual de um veículo após o cuidado e higienização dedicados da LR.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative mx-auto aspect-4/3 w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-900 shadow-2xl md:aspect-16/10">
          
          {/* AFTER Image (Background) */}
          <div className="absolute inset-0 h-full w-full select-none">
            <img
              src={afterSeatImg}
              alt="Estofado limpo e restaurado (Depois)"
              className="h-full w-full object-cover"
              draggable="false"
            />
            {/* After Label */}
            <div className="absolute bottom-4 right-4 z-25 rounded-md bg-zinc-950/80 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-gold-main uppercase border border-gold-main/10 backdrop-blur-xs">
              Depois
            </div>
          </div>

          {/* BEFORE Image (Foreground clipped by sliderPosition) */}
          <div
            className="absolute inset-0 h-full select-none"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          >
            <img
              src={beforeSeatImg}
              alt="Estofado sujo e manchado (Antes)"
              className="h-full w-full object-cover animate-fade-in"
              draggable="false"
            />
            {/* Before Label */}
            <div className="absolute bottom-4 left-4 z-25 rounded-md bg-zinc-950/80 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-gold-main uppercase border border-gold-main/10 backdrop-blur-xs">
              Antes
            </div>
          </div>

          {/* Sliding Divider Line */}
          <div
            className="absolute inset-y-0 z-20 w-1 bg-gold-main pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Golden glowing handle button in the center */}
            <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-glow bg-dark-bg text-gold-main shadow-2xl">
              <span className="text-xs select-none">↔</span>
            </div>
          </div>

          {/* Accessible Native Range Input overlay */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={handleSliderChange}
            className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            aria-label="Controle deslizante para comparar antes e depois"
          />

        </div>

        {/* Helpful Tip */}
        <p className="mt-6 text-center text-xs text-zinc-500">
          Arraste a barra para comparar o antes e depois da higienização.
        </p>

      </div>
    </section>
  );
};

export default BeforeAfterSlider;
