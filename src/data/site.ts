export const SITE = {
  brandName: 'Pricilla Nail Designer',
  monogram: 'PV',
  tagline: 'Unhas pensadas sob medida para a beleza natural das suas mãos.',
  location: 'Setor dos Afonsos, Aparecida de Goiânia - GO',
  whatsappNumber: '5562999999999', // Substituir pelo número real com DDI + DDD
  whatsappDisplay: '(62) 99999-9999',
  instagramHandle: '@pricillanaildesigner', // Substituir pelo @ real
  instagramUrl: 'https://instagram.com/pricillanaildesigner',
  whatsappBaseUrl: 'https://wa.me/5562999999999',
};

export interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  styleTag: string;
  technique: string;
  description: string;
  rotationClass: string;
  offsetClass: string;
  aspectClass: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'unha-1',
    image: '/images/unha1.webp',
    title: 'Glazed Champagne & Laços 3D',
    styleTag: 'Coquette Chic',
    technique: 'Esmaltação em Gel • Efeito Aurora',
    description:
      'Acabamento perolado champagne com brilho espelhado e apliques delicados de laço 3D translúcidos no indicador e anelar.',
    rotationClass: 'md:-rotate-2',
    offsetClass: 'md:mt-2',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'unha-4',
    image: '/images/unha4.webp',
    title: 'Amendoada Brilho Cristal',
    styleTag: 'Almond Sugar Glow',
    technique: 'Unha de Fibra • Formato Amendoado',
    description:
      'Alongamento em formato amendoado delicado com fundo leitoso rosado e microbrilhos cristalinos para um visual sofisticado e leve.',
    rotationClass: 'md:rotate-2',
    offsetClass: 'md:mt-14',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'unha-3',
    image: '/images/unha3.webp',
    title: 'Perolado Espelhado Quadrado',
    styleTag: 'Glazed Pearl',
    technique: 'Blindagem + Esmaltação em Gel',
    description:
      'Unhas naturais reforçadas no formato quadrado com cantos suaves, cutilagem limpa e efeito perolado rosado de alto brilho.',
    rotationClass: 'md:-rotate-1',
    offsetClass: 'md:-mt-4',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'unha-2',
    image: '/images/unha2.webp',
    title: 'Cat Eye Rosê & Laço 3D',
    styleTag: 'Velvet Rosê',
    technique: 'Esmaltação em Gel Magnética',
    description:
      'Efeito olho de gato em rosa translúcido cintilante com filha única decorada por laço 3D iridescente.',
    rotationClass: 'md:rotate-3',
    offsetClass: 'md:mt-10',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'unha-5',
    image: '/images/unha5.webp',
    title: 'Lavanda Perolado Amendoado',
    styleTag: 'Lilac Chrome',
    technique: 'Fibra de Vidro • Efeito Furta-Cor',
    description:
      'Formato amendoado clássico com esmaltação em gel lavanda suave e reflexo perolado que ilumina as mãos em qualquer luz.',
    rotationClass: 'md:-rotate-2',
    offsetClass: 'md:mt-2',
    aspectClass: 'aspect-[3/4]',
  },
];

export const SERVICES = [
  {
    id: 'fibra',
    badge: 'Alongamento Sob Medida',
    title: 'Unha de Fibra de Vidro',
    description:
      'Construção fina, leve e extremamente resistente que acompanha a curvatura natural da sua unha. Ideal para quem busca comprimento, elegância e durabilidade no dia a dia.',
    highlights: [
      'Aspecto natural sem aspecto grosso',
      'Curvatura e ponto de tensão pensados para sua rotina',
      'Acabamento personalizado com ou sem nail art',
    ],
  },
  {
    id: 'blindagem',
    badge: 'Reforço Natural',
    title: 'Blindagem de Unhas',
    description:
      'Uma camada protetora aplicada sobre a sua própria unha natural, sem aumentar o comprimento. Perfeita para unhas finas, flexíveis ou que lascam com facilidade.',
    highlights: [
      'Preserva o comprimento natural com mais força',
      'Aumenta a durabilidade da esmaltação',
      'Ideal para quem quer deixar a unha natural crescer',
    ],
  },
  {
    id: 'esmaltacao',
    badge: 'Brilho Prolongado',
    title: 'Esmaltação em Gel',
    description:
      'Cor uniforme, brilho espelhado e secagem imediata em cabine. Você sai do atendimento pronta para a rotina sem risco de borrar ou descascar nos primeiros dias.',
    highlights: [
      'Brilho intenso por semanas',
      'Efeitos perolados, cat eye, leitosos e clássicos',
      'Cutilagem técnica incluída para acabamento impecável',
    ],
  },
];

export const FAQS = [
  {
    q: 'O alongamento em fibra de vidro enfraquece a unha natural?',
    a: 'Não quando é feito com técnica correta, preparação suave e retirada profissional. Avaliamos a saúde da sua unha antes de iniciar e respeitamos a estrutura natural em todas as etapas, inclusive na manutenção.',
  },
  {
    q: 'Posso trocar o formato da minha unha na manutenção (ex: de amendoada para quadrada)?',
    a: 'Sim! A troca de formato é um dos nossos diferenciais. Analisamos o comprimento atual e a estrutura da fibra ou da unha natural para fazer a transição de amendoada para quadrada (ou vice-versa) mantendo simetria e resistência.',
  },
  {
    q: 'Qual a diferença entre Blindagem e Unha de Fibra?',
    a: 'A blindagem reforça a sua unha natural sem aumentar o comprimento, ideal para evitar quebras e lascas. Já a fibra de vidro constrói uma extensão sobre a ponta, permitindo ganhar comprimento e moldar o formato que você deseja.',
  },
  {
    q: 'A cutilagem machuca ou tira pele demais?',
    a: 'De forma alguma. Trabalhamos com cutilagem técnica que faz a leitura do seu tipo de cutícula antes do corte, removendo apenas o excesso de pele morta e preservando a cutícula viva — garantindo conforto, saúde e um acabamento limpo.',
  },
  {
    q: 'Como funciona a higiene e esterilização dos materiais?',
    a: 'Biossegurança vem antes de qualquer técnica. Todos os instrumentos metálicos são higienizados e esterilizados entre um atendimento e outro, permanecendo lacrados até o uso. Lixas, palitos e luvas são descartáveis ou individuais.',
  },
  {
    q: 'Onde fica o atendimento e como agendo meu horário?',
    a: 'Atendemos com hora marcada no Setor dos Afonsos, em Aparecida de Goiânia (GO). Você pode preencher o pré-agendamento aqui na página ou chamar diretamente no WhatsApp para consultar os horários disponíveis.',
  },
];
