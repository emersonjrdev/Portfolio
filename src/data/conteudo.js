// Todo o conteúdo do portfólio num só lugar.

export const perfil = {
  nome: "Emerson Morales Jr.",
  nomeCompleto: "Emerson Morales Junior",
  cargo: "Desenvolvedor Full Stack",
  foto: "/foto.webp",
  resumo:
    "Construo sites, sistemas web e apps com React, Node.js e atenção a UI/UX — do layout à API, com deploy e cuidado com quem vai usar.",
  papeis: ["sites e lojas online.", "sistemas de gestão.", "front-ends em React.", "APIs com Node.js."],
};

export const contato = {
  whatsapp: "https://wa.me/5511980673729",
  telefone: "(11) 98067-3729",
  linkedin: "https://www.linkedin.com/in/emerson-morales-junior-6469b8231/",
  instagram: "https://www.instagram.com/emersxn.jr/",
  github: "https://github.com/emersonjrdev",
};

// imagem: captura da página inicial de cada projeto (public/projetos)
export const projetos = [
  {
    id: "studio-j",
    titulo: "Studio J — Gestão de salão",
    tipo: "Sistema web · PWA",
    descricao:
      "Sistema de gestão para salão de beleza: agenda do dia, clientes com aniversários, estoque de uso com alertas, loja e financeiro com caixa do dia.",
    destaques: ["Perfis de admin e recepção", "Alertas de estoque e aniversários", "Instalável como app (PWA)"],
    stack: ["React", "Supabase", "Zustand", "Tailwind", "PWA"],
    url: "https://studio-j-salao.vercel.app",
    imagem: "studioj",
    obs: "Tem acesso de demonstração na tela de login.",
  },
  {
    id: "servidores-altar",
    titulo: "Gestão de Servidores do Altar",
    tipo: "Sistema full stack · PWA",
    descricao:
      "Plataforma da Paróquia Nossa Senhora das Graças para cadastro e acompanhamento pastoral: servidores, escalas, presença, eventos, relatórios e aniversários.",
    destaques: ["Front-end + API própria", "Relatórios em PDF e Excel", "Instalável como app (PWA)"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Firebase"],
    url: "https://servidoresaltar.vercel.app",
    imagem: "altar",
  },
  {
    id: "perfumes-do-t",
    titulo: "Perfumes do T",
    tipo: "Loja online",
    descricao:
      "Vitrine de fragrâncias premium com catálogo, detalhes de cada produto e pedido direto pelo WhatsApp.",
    destaques: ["Catálogo com preços e promoções", "Pedido pelo WhatsApp", "Visual de marca de luxo"],
    stack: ["React", "React Router", "Tailwind"],
    url: "https://perfumesdo-t.vercel.app",
    imagem: "perfumes",
  },
  {
    id: "restaurante-andrea",
    titulo: "Restaurante da Andréa",
    tipo: "Site institucional",
    descricao:
      "Site do restaurante de comida caseira no KM 51: a casa, a cozinha, galeria, experiências e reservas — com identidade rústica e vídeo nos bastidores.",
    destaques: ["Identidade visual própria", "Seção de reservas", "Mídia de bastidores"],
    stack: ["React", "TypeScript", "Framer Motion", "Tailwind"],
    url: "https://restaurante-andrea.vercel.app",
    imagem: "andrea",
  },
  {
    id: "jusato",
    titulo: "Jusato Confeitaria",
    tipo: "Site institucional",
    descricao:
      "Site da Jusato, ateliê de doces artesanais premium: cardápio, ateliê, destaques, depoimentos e encomendas pelo WhatsApp.",
    destaques: ["Cardápio e encomendas", "Vídeo em tela cheia", "Botão de WhatsApp fixo"],
    stack: ["React", "Framer Motion", "Tailwind"],
    url: "https://jusatodoces.vercel.app",
    imagem: "jusato",
  },
];

export const outrosProjetos = [
  {
    titulo: "ConnectWork",
    descricao: "Plataforma para aproximar freelancers e empresas: perfis, vagas e área logada para os dois públicos.",
    stack: ["React", "Node.js", "MySQL", "Tailwind"],
  },
  {
    titulo: "Este portfólio",
    descricao: "Tema claro e escuro, animações leves e contato direto pelo WhatsApp.",
    stack: ["React", "Tailwind", "Framer Motion", "Vite"],
    url: "https://emersondev.vercel.app",
  },
];

export const stack = [
  { grupo: "Front-end", itens: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { grupo: "Back-end", itens: ["Node.js", "Express", "Java / Spring"] },
  { grupo: "Dados", itens: ["MongoDB", "MySQL", "Supabase", "Firebase"] },
  { grupo: "Mobile", itens: ["React Native", "Flutter", "PWA"] },
  { grupo: "Design", itens: ["Figma", "UI/UX"] },
];

export const principios = [
  {
    titulo: "Produto no ar",
    texto: "Deploy, domínio e iterações com base em feedback — o projeto só termina quando está sendo usado.",
  },
  {
    titulo: "Código legível",
    texto: "Estrutura clara e stack moderna para facilitar manutenção e evolução do sistema.",
  },
  {
    titulo: "Comunicação",
    texto: "Alinhamento frequente em freelas e projetos para entregar o que foi combinado.",
  },
];

export const experiencia = [
  {
    cargo: "Desenvolvedor Full Stack",
    onde: "Freelancer",
    periodo: "2021 — Presente",
    texto:
      "Aplicações web e mobile completas, do design UI/UX à implementação de APIs e deploy em produção.",
  },
  {
    cargo: "Desenvolvedor Mobile",
    onde: "Projetos pessoais",
    periodo: "2020 — 2021",
    texto: "Aplicativos multiplataforma com React Native e Flutter, integrados a APIs REST e serviços em nuvem.",
  },
  {
    cargo: "UI/UX Designer",
    onde: "Freelancer",
    periodo: "2019 — 2020",
    texto: "Design de interfaces e experiências para apps e sites, com protótipos e sistemas de design.",
  },
];

export const processo = [
  { titulo: "Escopo claro", texto: "Requisitos e prioridades alinhados antes de codar." },
  { titulo: "Integração", texto: "Front, API e banco conversando de ponta a ponta." },
  { titulo: "Responsivo", texto: "Layout que funciona no desktop e no celular." },
  { titulo: "Deploy", texto: "Coloco no ar e documento o que importa para manter." },
];
