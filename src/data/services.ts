export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
}

export const services: Service[] = [
  {
    id: 'limpeza-completa',
    title: 'Limpeza Completa',
    description: 'Cuidado interno e externo para devolver ao veículo uma aparência limpa, renovada e bem cuidada.',
    details: [
      'Lavagem externa detalhada',
      'Limpeza de caixas de rodas',
      'Aspiração interna profunda',
      'Higienização de painel e console',
      'Limpeza de vidros internos e externos',
      'Aplicação de proteção básica de plásticos e pneus'
    ]
  },
  {
    id: 'limpeza-detalhada',
    title: 'Limpeza Detalhada',
    description: 'Atenção especial aos detalhes para valorizar cada parte do veículo.',
    details: [
      'Remoção de sujeiras incrustadas em frestas e emblemas',
      'Limpeza técnica de motor com proteção',
      'Descontaminação de pintura básica',
      'Limpeza de cantos de portas e dobradiças',
      'Revitalização detalhada de plásticos externos e internos',
      'Acabamento premium de pneus e borrachas'
    ]
  },
  {
    id: 'lavagem-estofados',
    title: 'Lavagem dos Estofados',
    description: 'Limpeza dedicada aos bancos e tecidos para renovar o interior do carro.',
    details: [
      'Extração de manchas de tecidos',
      'Remoção de odores e ácaros',
      'Limpeza profunda de bancos (tecido ou couro)',
      'Higienização de carpetes e porta-malas',
      'Hidratação de bancos de couro (se aplicável)',
      'Secagem técnica controlada para evitar mofo'
    ]
  }
];
