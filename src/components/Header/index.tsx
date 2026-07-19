import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onOpenWhatsapp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenWhatsapp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll to apply premium glass effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#experiencia' },
    { name: 'Antes & Depois', href: '#antes-depois' },
    { name: 'Avaliações', href: '#avaliacoes' },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-gold-main/10 bg-dark-bg/85 py-4 backdrop-blur-md shadow-lg shadow-black/20'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          {/* Logo / Text Brand */}
          <a href="#inicio" className="group flex flex-col gap-0">
            <div className="font-display text-xl font-bold tracking-widest text-white-premium md:text-2xl">
              <span className="gold-text-gradient">LR</span>
              <span className="font-light tracking-wide text-white-premium/90"> ESTÉTICA</span>
            </div>
            <span className="text-[9px] font-bold tracking-[0.25em] text-zinc-500 uppercase transition-colors group-hover:text-gold-main">
              Automotiva
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-300 transition-colors hover:text-gold-main"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden md:block">
            <button
              onClick={onOpenWhatsapp}
              className="flex items-center gap-2 rounded-full border border-gold-main/40 bg-gold-main/5 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold-main transition-all hover:bg-gold-main hover:text-dark-bg hover:shadow-[0_0_15px_rgba(201,163,90,0.3)] active:scale-95"
              type="button"
            >
              <Calendar size={14} />
              Agendar agora
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="rounded-lg border border-dark-border bg-dark-card p-2 text-zinc-300 transition-colors hover:border-gold-main/20 hover:text-gold-main md:hidden"
            type="button"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full z-30 border-b border-gold-main/10 bg-dark-bg/95 p-6 shadow-2xl backdrop-blur-lg md:hidden"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="rounded-lg bg-zinc-950/40 px-4 py-3 text-base font-medium text-zinc-300 transition-colors hover:text-gold-main active:bg-zinc-900/60"
                  >
                    {link.name}
                  </a>
                ))}
                <button
                  onClick={() => {
                    handleLinkClick();
                    onOpenWhatsapp();
                  }}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-main py-3.5 text-center text-sm font-semibold uppercase tracking-wider text-dark-bg active:scale-[0.98]"
                  type="button"
                >
                  <Calendar size={16} />
                  Agendar agora
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
