import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { contacts } from '../../data/contacts';

export const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#experiencia' },
    { name: 'Antes & Depois', href: '#antes-depois' },
    { name: 'Avaliações', href: '#avaliacoes' },
  ];

  return (
    <footer className="relative border-t border-gold-main/10 bg-zinc-950 pt-16 pb-8">
      {/* Subtle light background shine */}
      <div className="light-beam bottom-0 left-1/2 -translate-x-1/2" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <a href="#inicio" className="flex flex-col">
              <span className="font-display text-2xl font-bold tracking-widest text-white-premium">
                <span className="gold-text-gradient">LR</span>
                <span className="font-light tracking-wide text-white-premium/90"> ESTÉTICA</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.25em] text-zinc-500 uppercase">
                Automotiva
              </span>
            </a>
            <p className="max-w-xs font-display text-base italic text-zinc-400">
              “Seu carro novo de novo.”
            </p>
            <p className="max-w-sm text-sm text-zinc-500">
              Cuidado artesanal, produtos de alto desempenho e dedicação nos mínimos detalhes para valorizar o seu patrimônio.
            </p>
          </div>

          {/* Site Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-main">
              Navegação
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white-premium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-main">
              Contato
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-1 text-gold-main" />
                <div className="space-y-1">
                  <p className="text-xs text-zinc-500">Agendamentos WhatsApp:</p>
                  <p className="text-sm font-medium text-zinc-300">
                    Leonir: <span className="text-white-premium">{contacts.leonir.displayPhone}</span>
                  </p>
                  <p className="text-sm font-medium text-zinc-300">
                    Ramon: <span className="text-white-premium">{contacts.ramon.displayPhone}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-gold-main" />
                <div className="text-sm text-zinc-400">
                  <span>Atendimento com hora marcada</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-zinc-900 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} LR Estética Automotiva. Todos os direitos reservados.
          </p>
          <p className="mt-4 text-xs text-zinc-600 md:mt-0">
            Desenvolvido por{' '}
            <span className="font-semibold text-zinc-500 hover:text-gold-main transition-colors">
              Inácio Pimenta
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
