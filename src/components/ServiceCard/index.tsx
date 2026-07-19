import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  description: string;
  details: string[];
  icon: LucideIcon;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, details, icon: Icon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-dark-card p-6 transition-all duration-300 hover:border-gold-main/20 hover:shadow-[0_15px_40px_-15px_rgba(201,163,90,0.15)] md:p-8"
    >
      {/* Subtle corner hover highlight */}
      <div className="absolute top-0 right-0 h-[80px] w-[80px] rounded-bl-full bg-gold-main/[0.02] transition-colors group-hover:bg-gold-main/[0.06]" />

      <div className="space-y-6">
        {/* Icon & Title Header */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-main/5 text-gold-main transition-colors group-hover:bg-gold-main/15">
            <Icon size={22} />
          </div>
          <h3 className="font-display text-xl font-bold tracking-wide text-white-premium group-hover:text-gold-main transition-colors">
            {title}
          </h3>
        </div>

        {/* Short Description */}
        <p className="text-sm text-zinc-400 leading-relaxed">
          {description}
        </p>

        {/* Feature List */}
        <ul className="space-y-2.5 border-t border-zinc-900 pt-6">
          {details.map((detail, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-500">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-main/60" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Decorative Gold accent line on bottom card */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 bg-linear-to-r from-transparent via-gold-main to-transparent transition-transform duration-500 group-hover:scale-x-100" />
    </motion.div>
  );
};

export default ServiceCard;
