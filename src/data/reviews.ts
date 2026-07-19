export interface Review {
  id: number;
  name: string;
  rating: number;
  service: string;
  comment: string;
  date: string;
}

/**
 * ATENÇÃO: As avaliações abaixo são PLACEHOLDERS TEMPORÁRIOS para fins de desenvolvimento.
 * Elas devem ser substituídas por avaliações reais de clientes da LR Estética Automotiva antes da publicação final.
 */
export const reviews: Review[] = [
  {
    id: 1,
    name: 'Mateus Oliveira',
    rating: 5,
    service: 'Limpeza Detalhada',
    comment: 'Serviço impecável. Levei meu carro com o motor bastante sujo e marcas de chuva ácida. O nível de detalhe na limpeza superou minhas expectativas. Recomendo muito!',
    date: 'Há 1 semana'
  },
  {
    id: 2,
    name: 'Carolina Santos',
    rating: 5,
    service: 'Lavagem dos Estofados',
    comment: 'Fiz a lavagem dos estofados e o interior do carro voltou a ter cheiro de novo. Removeram manchas antigas dos bancos de tecido que eu achava que não sairiam mais.',
    date: 'Há 2 semanas'
  },
  {
    id: 3,
    name: 'Gabriel Souza',
    rating: 5,
    service: 'Limpeza Completa',
    comment: 'Atendimento pontual e serviço muito caprichado. O carro foi entregue no horário combinado e extremamente limpo, tanto por fora quanto por dentro. Excelente custo-benefício.',
    date: 'Há 3 semanas'
  },
  {
    id: 4,
    name: 'Mariana Costa',
    rating: 5,
    service: 'Limpeza Detalhada',
    comment: 'Fiquei impressionada com o cuidado nos cantinhos de porta e saídas de ar. Eles realmente prestam atenção a cada detalhe. O carro ficou impecável!',
    date: 'Há 1 mês'
  }
];
