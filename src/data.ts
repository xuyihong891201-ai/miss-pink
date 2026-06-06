export interface Shade {
  id: string;
  name: string;
  frenchName: string;
  colorCode: string; // Hex color for preview
  glowColor: string; // Tailwind glow border/shadow color
  accentBg: string; // Tailwind background shade
  description: string;
  personality: string;
  grwmTips: string;
  image: string; // Product photo or related premium scene
  swatchImage: string; // Swatch close-up or swatch tone
}

export interface GRWMStep {
  id: number;
  time: string;
  activity: string;
  frenchTitle: string;
  description: string;
  tip: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  skinTone: string;
  rating: number;
  text: string;
  shadePicked: string;
  verified: boolean;
}

export const SHADES: Shade[] = [
  {
    id: "01",
    name: "Rosa de Paresse",
    frenchName: "Rose De Paresse",
    colorCode: "#e07a8b",
    glowColor: "rgba(224, 122, 139, 0.5)",
    accentBg: "bg-rose-100/50",
    description: "Um sofisticado tom rosa envelhecido frio com baixa saturação, que evoca a frescura matinal parisiense. Proporciona um aspeto elegante, discreto e luxuoso em apenas três segundos.",
    personality: "Chic Francês, Elegância Natural, Beleza Minimalista, Essência de Luanda",
    grwmTips: "Este tom rosado húmido combina perfeitamente com um visual 'clean' e uma camisa de linho branca, emanando um luxo silencioso sem qualquer esforço.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=85",
    swatchImage: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=82"
  },
  {
    id: "02",
    name: "Néroli Espumante",
    frenchName: "Sparkling Néroli",
    colorCode: "#de765d",
    glowColor: "rgba(222, 118, 93, 0.5)",
    accentBg: "bg-orange-100/30",
    description: "Um tom cítrico translúcido e luminoso, inspirado por um entardecer dourado à beira da piscina. Traz frescura imediata e luminosidade vibrante aos lábios, combatendo o aspeto cansado.",
    personality: "Vibrante & Radiante, Frescura Tropical, Luminosidade Estelar",
    grwmTips: "Ideal para usar em passeios descontraídos ou num fim de tarde na Marginal de Luanda. Combina incrivelmente bem com roupas claras e tons pasteis.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
    swatchImage: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=800&q=82"
  },
  {
    id: "03",
    name: "Noite de Borgonha",
    frenchName: "Nuit de Bourgogne",
    colorCode: "#993248",
    glowColor: "rgba(153, 50, 72, 0.5)",
    accentBg: "bg-red-950/10",
    description: "Um carmim profundo e luxuoso, com um toque sedutor de frutos vermelhos maduros. Um clássico da moda parisiense que ilumina intensamente o rosto e impõe uma presença marcante.",
    personality: "Moderno & Sensual, Elegância Noturna, Máxima Pigmentação",
    grwmTips: "Perfeito para eventos sofisticados, jantares formais ou festas no rooftop em Talatona. Destaca-se soberbamente quando contrastado com um vestido preto minimalista.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=85",
    swatchImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=82"
  },
  {
    id: "04",
    name: "Chá de Pêssego Gelado",
    frenchName: "Thé Glacé Pêche",
    colorCode: "#e39da4",
    glowColor: "rgba(227, 157, 164, 0.5)",
    accentBg: "bg-pink-100/50",
    description: "A essência do visual puro e natural do aclamado 'look sem makeup'. Um tom pêssego nude incrivelmente natural e suave que proporciona volume hidratado e vitalidade instantânea.",
    personality: "Puro & Leve, Visual Saudável Sem Esforço, Calma Sob o Sol",
    grwmTips: "A sua primeira escolha para o dia a dia, reuniões ou brunchs. Dá aos lábios uma aparência suculenta, hidratada e naturalmente aperfeiçoada.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85",
    swatchImage: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=82"
  }
];

export const GRWM_STEPS: GRWMStep[] = [
  {
    id: 1,
    time: "08:30 AM",
    activity: "Ritual da Manhã · Brisa de Luanda",
    frenchTitle: "Le Petit Déjeuner",
    description: "A luz suave do sol matinal entra pelas cortinas de linho. Um café expresso encorpado e o toque fresco dos cuidados de pele. Nesta hora, os seus lábios merecem uma hidratação pura.",
    tip: "Dica: Aplique o Miss Pink logo após a rotina de skincare. Em 3 segundos, a fórmula cria uma película protetora microfilm que impede a secura labial perante o calor e o ar condicionado durante todo o dia.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    time: "14:15 PM",
    activity: "Reunião de Trabalho ou Almoço na Ilha · Toque Final",
    frenchTitle: "La Promenade",
    description: "Caminhando pelos melhores locais de Talatona ou num almoço relaxante à beira-mar na Ilha de Luanda. O espelho compacto acompanha-a para aplicar de forma rápida e precisa um brilho cristalino.",
    tip: "Dica: O Miss Pink possui alta resistência. Mesmo após refeições leves ou cocktails gelados, o brilho luminoso e a cor suave permanecem intactos, dispensando retoques constantes.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    time: "20:00 PM",
    activity: "Cocktail e Música ao Vivo no Rooftop · Irradiar Estilo",
    frenchTitle: "Soirée Romantique",
    description: "Vapor de jazz, brisas mornas de Angola e boa companhia. Transicione para a envolvência romântica com o tom marcante 'Noite de Borgonha' que brilha sob as estrelas e a iluminação acolhedora.",
    tip: "Dica: Para um efeito tridimensional cintilante instantâneo, aplique uma segunda camada fina na curvatura do arco do cupido para intensificar o reflexo da luz sob os holofotes noturnos.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Marguerite L.",
    skinTone: "Subtom Frio / Fã de 'Rose De Paresse'",
    rating: 5,
    text: "Meu Deus! Parece que os lábios apanharam chuva de tão sumarentos e frescos que ficam. Detesto batons pegajosos, mas este Miss Pink cria uma película líquida sedosa que seca num segundo. Mesmo com vento na Marginal, o cabelo não cola no lábio. Fenomenal!",
    shadePicked: "01 Rose De Paresse",
    verified: true
  },
  {
    id: 2,
    name: "Jandira K. (Sofi)",
    skinTone: "Pele Negra Mel / Amante de 'Sparkling Néroli'",
    rating: 5,
    text: "O Néroli Espumante é simplesmente maravilhoso na minha pele! É o tom perfeito para trazer saúde imediata ao rosto. A textura é levíssima, esconde as ruguinhas dos lábios por completo e dá um bocão hidratado de gloss premium. Uso todos os dias!",
    shadePicked: "02 Sparkling Néroli",
    verified: true
  },
  {
    id: 3,
    name: "Maria Cláudia S.",
    skinTone: "Pele Dourada / Apaixonada por 'Noite de Borgonha'",
    rating: 5,
    text: "Aquele look francês super descontraído mas elegante é super fácil com o Bourgogne. A cor é incrível e sofisticada, e após horas na mesa continua lá um vermelhinho hidratado lindo. Não seca nadinha, é super confortável!",
    shadePicked: "03 Nuit de Bourgogne",
    verified: true
  }
];
