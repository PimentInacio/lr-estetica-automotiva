import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReviewCardProps {
  name: string;
  rating: number;
  service: string;
  comment: string;
  date: string;
  index: number;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ name, rating, service, comment, date, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex h-full flex-col justify-between rounded-2xl border border-zinc-900 bg-dark-card p-6 transition-colors hover:border-gold-main/20 md:p-8"
    >
      <div className="space-y-4">
        {/* Rating Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className={`${
                i < rating ? 'fill-gold-main text-gold-main' : 'text-zinc-700'
              }`}
            />
          ))}
        </div>

        {/* Comment Text */}
        <p className="text-sm text-zinc-300 leading-relaxed italic">
          "{comment}"
        </p>
      </div>

      {/* Author details */}
      <div className="mt-8 border-t border-zinc-950 pt-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-white-premium">{name}</div>
          <div className="text-xs text-gold-main/80 mt-0.5">{service}</div>
        </div>
        <span className="text-[10px] text-zinc-500">{date}</span>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
