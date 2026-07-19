import interiorImg from '../assets/images/gallery_interior.png';
import detailsImg from '../assets/images/gallery_details.png';
import seatImg from '../assets/images/after_seat.png';
import exteriorImg from '../assets/images/hero_car.png';

export interface GalleryItem {
  id: number;
  category: 'interior' | 'estofados' | 'externo' | 'detalhes';
  title: string;
  image: string;
  description: string;
}

/**
 * ATENÇÃO: As imagens da galeria abaixo são PLACEHOLDERS TEMPORÁRIOS para desenvolvimento.
 * Devem ser substituídas por fotos reais de serviços da LR Estética Automotiva antes da publicação.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: 'interior',
    title: 'Higienização de Painel',
    image: interiorImg,
    description: 'Cockpit higienizado, com proteção UV e acabamento fosco premium.'
  },
  {
    id: 2,
    category: 'detalhes',
    title: 'Acabamento de Pintura',
    image: detailsImg,
    description: 'Repulsão à água e brilho profundo após limpeza técnica externa.'
  },
  {
    id: 3,
    category: 'estofados',
    title: 'Bancos Restaurados',
    image: seatImg,
    description: 'Remoção completa de sujidade e revitalização da textura do couro/tecido.'
  },
  {
    id: 4,
    category: 'externo',
    title: 'Limpeza Externa Técnica',
    image: exteriorImg,
    description: 'Brilho valorizado e pintura totalmente livre de contaminações superficiais.'
  }
];
