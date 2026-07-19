import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsappFloatingButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

export const WhatsappFloatingButton: React.FC<WhatsappFloatingButtonProps> = ({ onClick, isOpen }) => {
  // If the popup is open, we can hide the button or style it differently.
  // The spec says: "botão flutuante de WhatsApp no canto inferior direito. Ao clicar, abrir popup..."
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold-main/30 bg-dark-card text-gold-main shadow-2xl transition-all duration-300 hover:scale-105 hover:border-gold-glow active:scale-95 md:bottom-8 md:right-8 ${
        isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
      }`}
      aria-label="Abrir opções de agendamento por WhatsApp"
      type="button"
    >
      {/* Pulse rings for subtle animation */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-main/20 opacity-75" />
      
      {/* Main button gradient and icon */}
      <div className="relative flex h-full w-full items-center justify-center rounded-full bg-linear-to-tr from-dark-card to-zinc-900 text-gold-main shadow-inner">
        <MessageCircle size={26} className="fill-gold-main/10 text-gold-main" />
      </div>
    </button>
  );
};

export default WhatsappFloatingButton;
