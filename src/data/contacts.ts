export interface Contact {
  name: string;
  phone: string;
  displayPhone: string;
  message: string;
}

export const contacts: { leonir: Contact; ramon: Contact } = {
  leonir: {
    name: 'Leonir',
    phone: '5532999391337',
    displayPhone: '(32) 99939-1337',
    message: 'Olá, Leonir! Vim pelo site da LR Estética Automotiva e quero agendar um horário.',
  },
  ramon: {
    name: 'Ramon',
    phone: '5532999232156',
    displayPhone: '(32) 99923-2156',
    message: 'Olá, Ramon! Vim pelo site da LR Estética Automotiva e quero agendar um horário.',
  },
};

/**
 * Generates a WhatsApp API link for a contact.
 * Uses the official wa.me format with encoded text.
 */
export function getWhatsappLink(contact: Contact): string {
  const baseUrl = 'https://wa.me/';
  const encodedText = encodeURIComponent(contact.message);
  return `${baseUrl}${contact.phone}?text=${encodedText}`;
}
