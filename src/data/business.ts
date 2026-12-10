export const BUSINESS = {
  name: "Thomas Nani - Auto Mecânica em Geral",
  shortName: "Thomas Nani",
  subtitle: "Auto Mecânica em Geral",
  category: "Mecânica para carros · Mecânica & Elétrica",
  city: "Caçapava - SP",
  neighborhood: "Parque Res. Alvorada",
  address: "R. Maranhão, 236 - Parque Res. Alvorada, Caçapava - SP, 12289-366",
  shortAddress: "R. Maranhão, 236 · Parque Res. Alvorada",
  plusCode: "W7JQ+78 Parque Res. Alvorada, Caçapava - SP",
  phoneDisplay: "(12) 99124-3775",
  phoneHref: "tel:+5512991243775",
  whatsappBase: "https://api.whatsapp.com/send?phone=5512991243775",
  mapsUrl: "https://maps.google.com/maps?cid=12211004116483781818",
  hoursSummary: "Seg a Sáb · 08:00–18:00",
  hoursDetail: [
    { day: "Segunda a Sexta", hours: "08:00 – 18:00" },
    { day: "Sábado", hours: "08:00 – 18:00" },
    { day: "Domingo", hours: "Fechado" },
  ],
  accessibility: [
    "Entrada com acessibilidade para pessoas em cadeira de rodas",
    "Estacionamento com acessibilidade para pessoas em cadeira de rodas",
  ],
  rating: {
    average: 4.7,
    averageLabel: "4,7",
    total: 95,
    distribution: [
      { stars: 5, count: 83 },
      { stars: 4, count: 4 },
      { stars: 3, count: 2 },
      { stars: 2, count: 1 },
      { stars: 1, count: 5 },
    ],
    topics: [
      { label: "Honestidade", count: 6 },
      { label: "Preço justo", count: 6 },
      { label: "Nota 10", count: 5 },
      { label: "Confiança", count: 4 },
      { label: "Rapidez", count: 2 },
      { label: "Eficiência", count: 2 },
    ],
  },
};

export function getWhatsAppUrl(message: string) {
  return `${BUSINESS.whatsappBase}&text=${encodeURIComponent(message)}`;
}

export interface TelemetrySystem {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  category: "motor-injecao" | "transmissao-rodagem" | "eletrica-socorro";
  summary: string;
  symptoms: string[];
  handwritingNote: string;
  hotspot: { x: number; y: number };
  whatsappMessage: string;
}

export const TELEMETRY_SYSTEMS: TelemetrySystem[] = [
  {
    id: "motor",
    code: "SYS-01",
    name: "Motor",
    shortLabel: "Motor",
    category: "motor-injecao",
    summary:
      "Revisão mecânica completa, correias, arrefecimento, vedação e diagnóstico preciso sem trocas desnecessárias.",
    symptoms: ["Superaquecimento", "Ruído metálico ou falha", "Vazamento de óleo"],
    handwritingNote: "Foco na raiz do problema, sem empurrar peça.",
    hotspot: { x: 24, y: 50 },
    whatsappMessage:
      "Olá, Thomas! Gostaria de agendar uma avaliação para o motor do meu carro.",
  },
  {
    id: "injecao",
    code: "SYS-02",
    name: "Injeção Eletrônica",
    shortLabel: "Injeção",
    category: "motor-injecao",
    summary:
      "Leitura com equipamento de ponta, limpeza e troca de TBI, bicos, sensores e ajuste de consumo.",
    symptoms: ["Luz da injeção acesa", "Marcha lenta irregular", "Perda de força / TBI"],
    handwritingNote: "Diagnóstico eletrônico com scanner antes de desmontar.",
    hotspot: { x: 31, y: 40 },
    whatsappMessage:
      "Olá, Thomas! Preciso verificar a injeção eletrônica / luz acesa no painel.",
  },
  {
    id: "cambio",
    code: "SYS-03",
    name: "Câmbio",
    shortLabel: "Câmbio",
    category: "transmissao-rodagem",
    summary:
      "Manutenção de caixa de marchas, trambulador, retentores e troca de fluido para engates macios.",
    symptoms: ["Marcha arranhando", "Dificuldade no engate", "Vazamento no câmbio"],
    handwritingNote: "Engate firme e revisão de retentores no elevador.",
    hotspot: { x: 43, y: 57 },
    whatsappMessage:
      "Olá, Thomas! Gostaria de um orçamento para revisão de câmbio.",
  },
  {
    id: "embreagem",
    code: "SYS-04",
    name: "Embreagem",
    shortLabel: "Embreagem",
    category: "transmissao-rodagem",
    summary:
      "Substituição de kit completo (platô, disco e atuador) com alinhamento e teste de rodagem.",
    symptoms: ["Pedal duro ou alto", "Embreagem patinando", "Trepidação na saída"],
    handwritingNote: "Kit completo conferido e testado antes da entrega.",
    hotspot: { x: 49, y: 63 },
    whatsappMessage:
      "Olá, Thomas! Preciso avaliar a embreagem do meu carro.",
  },
  {
    id: "suspensao",
    code: "SYS-05",
    name: "Suspensão",
    shortLabel: "Suspensão",
    category: "transmissao-rodagem",
    summary:
      "Amortecedores, molas, pivôs, bandejas e bieletas inspecionados no elevador para estabilidade total.",
    symptoms: ["Estalos em lombadas", "Carro puxando ou instável", "Desgaste irregular de pneu"],
    handwritingNote: "Inspeção visual item a item com cliente ciente.",
    hotspot: { x: 75, y: 64 },
    whatsappMessage:
      "Olá, Thomas! Quero agendar uma checagem da suspensão.",
  },
  {
    id: "freios",
    code: "SYS-06",
    name: "Freios",
    shortLabel: "Freios",
    category: "transmissao-rodagem",
    summary:
      "Pastilhas, discos, lonas, cilindros e sangria de fluido para frenagem segura e silenciosa.",
    symptoms: ["Chiado ao frear", "Pedal baixo ou esponjoso", "Vibração no volante"],
    handwritingNote: "Segurança rigorosa na entrega do veículo.",
    hotspot: { x: 20, y: 65 },
    whatsappMessage:
      "Olá, Thomas! Gostaria de revisar os freios do meu veículo.",
  },
];

export const EXTRA_SERVICE = {
  id: "eletrica-bateria",
  code: "SYS-07",
  name: "Elétrica & Bateria",
  shortLabel: "Elétrica",
  category: "eletrica-socorro" as const,
  summary:
    "Diagnóstico elétrico completo, alternador, partida, iluminação e troca/socorro de bateria quando você precisar.",
  symptoms: ["Carro não dá partida", "Bateria arriada na rua", "Falha elétrica ou alternador"],
  handwritingNote: "Mecânica e elétrica resolvidas no mesmo lugar.",
  whatsappMessage:
    "Olá, Thomas! Preciso de atendimento para parte elétrica / bateria.",
};

export const ALL_SERVICES = [...TELEMETRY_SYSTEMS, EXTRA_SERVICE];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Diagnóstico na raiz",
    description:
      "Análise técnica com equipamento de ponta na mecânica e na elétrica para encontrar a causa real, sem trocas desnecessárias.",
  },
  {
    step: "02",
    title: "Orçamento transparente",
    description:
      "Explicação clara do que realmente precisa ser feito, com preço justo e aprovação antes de iniciar qualquer serviço.",
  },
  {
    step: "03",
    title: "Execução organizada",
    description:
      "Oficina equipada com elevador hidráulico, bancada dedicada e filtros/lubrificantes de linha confiável executados por equipe atenciosa.",
  },
  {
    step: "04",
    title: "Entrega testada no prazo",
    description:
      "Conferência final de segurança e cumprimento rigoroso do prazo combinado — inclusive com atendimento completo aos sábados até 18h.",
  },
];

export interface RealReview {
  author: string;
  badge?: string;
  rating: number;
  relativeDate: string;
  text: string;
  extra?: string;
}

export const REAL_REVIEWS: RealReview[] = [
  {
    author: "Rogerio Mori",
    badge: "Local Guide · 26 avaliações",
    rating: 5,
    relativeDate: "3 semanas atrás",
    text: "Ótimo atendimento. Tive uma emergência na rua e ele veio me ajudar, fazendo a troca da bateria. Prestativo e muito profissional. Recomendo.",
    extra: "Serviço: Bateria · Preço razoável",
  },
  {
    author: "Paulo Cesar Moreira",
    badge: "4 avaliações",
    rating: 5,
    relativeDate: "3 meses atrás",
    text: "Nessa oficina mecânica tem o que mas importa para os clientes: honestidade e preço justo, o Thomas está de nota 10",
  },
  {
    author: "Adalberto Donizeti Rodrigues Muniz",
    badge: "Local Guide · 7 avaliações",
    rating: 5,
    relativeDate: "9 meses atrás",
    text: "A oficina do Nani se destaca pelo alto profissionalismo, oferecendo um atendimento transparente e organizado desde o diagnóstico. A qualidade técnica é evidente tanto na mecânica quanto na elétrica, com soluções precisas que atacam a raiz do problema sem trocas desnecessárias. O serviço é marcado pela eficiência, cumprindo prazos rigorosos e entregando o veículo com total segurança. É uma escolha de excelente custo-benefício para quem busca confiança e evitar retrabalhos.",
  },
  {
    author: "Brunogranito Bruno",
    badge: "Local Guide · 24 avaliações",
    rating: 5,
    relativeDate: "9 meses atrás",
    text: "Super atencioso o dono e gente fina. Os dois colaboradores são bons no que fazem e figuras trabalham no que gosta e faz bem feito e dando risada 😀 Meu carro quebrou na cidade deles e nem dou da cidade eles me socorram e arrumou o carro de um dia pro outro pra eu seguir viagem 🧳 super recomendo",
  },
  {
    author: "Matheus Giraldelli",
    badge: "9 avaliações",
    rating: 5,
    relativeDate: "1 ano atrás",
    text: "Virei cliente! O Thomas me esperou num sábado para meu carro chegar de guincho, atencioso e honesto, carro ficou pronto de um dia pro outro (troca do TBi) recomendo a todos!",
  },
];

export const GOOGLE_HIGHLIGHT_SNIPPETS = [
  "Nota 10 Equipamento de ponta e equipe atenciosamente",
  "Lugar otimo de funcionarios competentes e super atenciosos",
];

export const FAQS = [
  {
    question: "A oficina abre aos sábados em qual horário?",
    answer:
      "Sim! Atendemos de segunda a sábado, das 08:00 às 18:00. Aos domingos a oficina permanece fechada.",
  },
  {
    question: "Vocês atendem emergência, bateria ou carro chegando de guincho?",
    answer:
      "Sim. Como relatado pelos clientes no Google Maps, auxiliamos em emergências como troca de bateria e recebemos veículos de guincho mediante contato prévio pelo WhatsApp (12) 99124-3775.",
  },
  {
    question: "O orçamento é transparente antes de trocar peças?",
    answer:
      "Sim. Nosso foco é identificar a raiz do problema tanto na mecânica quanto na elétrica, explicando o diagnóstico com clareza e sem trocas desnecessárias.",
  },
  {
    question: "Quais sistemas do carro vocês atendem?",
    answer:
      "Trabalhamos com mecânica geral e elétrica: Motor, Injeção Eletrônica (incluindo TBI), Câmbio, Embreagem, Suspensão, Freios e Elétrica / Bateria.",
  },
  {
    question: "Onde fica a oficina e há acessibilidade?",
    answer:
      "Estamos na R. Maranhão, 236 - Parque Res. Alvorada, Caçapava - SP (CEP 12289-366). O local conta com entrada e estacionamento com acessibilidade para pessoas em cadeira de rodas.",
  },
];
