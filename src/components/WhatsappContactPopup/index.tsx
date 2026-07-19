import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, User, ArrowUpRight } from 'lucide-react';
import { contacts, getWhatsappLink } from '../../data/contacts';

interface WhatsappContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsappContactPopup: React.FC<WhatsappContactPopupProps> = ({ isOpen, onClose }) => {
  const popupRef = useRef<HTMLDivElement>(null);

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      // Prevent background scrolling on mobile when sheet is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Close on click outside
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs md:items-end md:justify-end md:p-6"
          onClick={handleOverlayClick}
        >
          {/* Overlay animation background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-transparent"
          />

          {/* Desktop/Mobile Popup container */}
          <motion.div
            ref={popupRef}
            aria-modal="true"
            role="dialog"
            aria-label="Escolha um profissional para agendamento"
            // Mobile: bottom sheet slide up, Desktop: fade in slide up
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full rounded-t-3xl border-t border-gold-main/20 bg-dark-card p-6 pb-9 shadow-2xl md:mb-20 md:mr-4 md:w-96 md:rounded-2xl md:border md:pb-6"
          >
            {/* Top Indicator for Mobile Drag-like feel */}
            <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-dark-border md:hidden" />

            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold tracking-wide text-white-premium">
                  Agende seu Horário
                </h3>
                <p className="text-xs text-zinc-400">
                  Escolha com quem deseja falar no WhatsApp:
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Fechar popup"
                className="rounded-full border border-dark-border bg-dark-bg p-2 text-zinc-400 transition-colors hover:border-gold-main/30 hover:text-gold-main"
              >
                <X size={18} />
              </button>
            </div>

            {/* Contacts options */}
            <div className="space-y-3">
              {[contacts.leonir, contacts.ramon].map((contact) => (
                <a
                  key={contact.name}
                  href={getWhatsappLink(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="group flex items-center justify-between rounded-xl border border-dark-border bg-dark-bg p-4 transition-all hover:border-gold-main/40 hover:bg-zinc-900/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-main/10 text-gold-main transition-colors group-hover:bg-gold-main/20">
                      <User size={18} />
                    </div>
                    <div>
                      <div className="font-medium text-white-premium transition-colors group-hover:text-gold-main">
                        {contact.name}
                      </div>
                      <div className="text-xs text-zinc-500">{contact.displayPhone}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-main opacity-80 transition-opacity group-hover:opacity-100">
                    Conectar
                    <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>

            {/* Footer / Safety Badge */}
            <div className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] text-zinc-500">
              <MessageSquare size={12} className="text-gold-main/60" />
              <span>Resposta média em até 15 minutos</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default WhatsappContactPopup;
