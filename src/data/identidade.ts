// Identidade visual: a fonte única das cores, fontes e medidas do site. O CSS
// dos temas sai daqui, e a página /identidade, o /identidade.md e o llms.txt
// também, para quem gera material com a minha cara (proposta, PDF, slide)
// pegar o valor que está no ar, não um copiado à mão que envelheceu.

export type Tema = "escuro" | "claro";

export type Cor = {
  /** Nome da variável CSS, sem o `--`. */
  token: string;
  nome: string;
  uso: string;
  escuro: string;
  claro: string;
};

export const cores: readonly Cor[] = [
  {
    token: "background",
    nome: "Fundo",
    uso: "Fundo da página e cor do texto em botão primário",
    escuro: "#000000",
    claro: "#fbfbfd",
  },
  {
    token: "foreground",
    nome: "Texto",
    uso: "Texto principal e nomes",
    escuro: "#f5f5f7",
    claro: "#1d1d1f",
  },
  {
    token: "primary",
    nome: "Primária",
    uso: "Títulos grandes, destaques e fundo do botão primário",
    escuro: "#ffffff",
    claro: "#000000",
  },
  {
    token: "muted-foreground",
    nome: "Texto secundário",
    uso: "Parágrafos, legendas, datas e a segunda linha dos títulos",
    escuro: "#8e8e93",
    claro: "#6e6e73",
  },
  {
    token: "muted",
    nome: "Superfície suave",
    uso: "Hover de botão e de link, faixas alternadas",
    escuro: "#1c1c1e",
    claro: "#f0f0f3",
  },
  {
    token: "card",
    nome: "Cartão",
    uso: "Fundo de tooltip, de bloco de código e de cartão opaco",
    escuro: "#0e0e10",
    claro: "#ffffff",
  },
  {
    token: "border",
    nome: "Borda",
    uso: "Contorno de 1px de cartões, divisórias e linhas do diagrama",
    escuro: "rgba(255, 255, 255, 0.12)",
    claro: "rgba(0, 0, 0, 0.09)",
  },
  {
    token: "ring",
    nome: "Foco",
    uso: "Contorno de foco do teclado",
    escuro: "#9db8ff",
    claro: "#2f55d4",
  },
  {
    token: "accent",
    nome: "Sinal",
    uso: "A única cor: o que está vivo (agente trabalhando, passo do processo, pulso no diagrama)",
    escuro: "#9db8ff",
    claro: "#2f55d4",
  },
  {
    token: "peach",
    nome: "Pêssego",
    uso: "Preenchimento de ilustração e superfície de destaque; no escuro, a versão profunda do mesmo tom",
    escuro: "#6a4538",
    claro: "#ffd9c4",
  },
  {
    token: "lilac",
    nome: "Lilás",
    uso: "Preenchimento de ilustração, marcador e fundo do convite final",
    escuro: "#463d73",
    claro: "#e3daff",
  },
  {
    token: "mint",
    nome: "Menta",
    uso: "Preenchimento de ilustração e marcador",
    escuro: "#2a5245",
    claro: "#c9edda",
  },
  {
    token: "sky",
    nome: "Céu",
    uso: "Preenchimento de ilustração e marcador",
    escuro: "#2a4669",
    claro: "#d0e5ff",
  },
  {
    token: "butter",
    nome: "Manteiga",
    uso: "Preenchimento de ilustração e marcador",
    escuro: "#64532c",
    claro: "#f8e6a6",
  },
  {
    token: "glow",
    nome: "Brilho do sinal",
    uso: "Halo difuso atrás do herói, dos cartões e do convite final",
    escuro: "rgba(140, 120, 220, 0.2)",
    claro: "rgba(186, 160, 255, 0.28)",
  },
  {
    token: "glass",
    nome: "Vidro",
    uso: "Fundo translúcido da navegação e dos cartões",
    escuro: "rgba(28, 28, 32, 0.55)",
    claro: "rgba(255, 255, 255, 0.72)",
  },
  {
    token: "glass-edge",
    nome: "Aresta do vidro",
    uso: "Reflexo de 1px no topo dos cartões de vidro",
    escuro: "rgba(255, 255, 255, 0.16)",
    claro: "rgba(255, 255, 255, 0.9)",
  },
  {
    token: "shadow",
    nome: "Sombra",
    uso: "Sombra longa e difusa sob vidro flutuante",
    escuro: "rgba(0, 0, 0, 0.6)",
    claro: "rgba(20, 24, 40, 0.08)",
  },
  {
    token: "brilho",
    nome: "Brilho",
    uso: "Reflexo que atravessa o gráfico de atividade",
    escuro: "rgba(255, 255, 255, 0.14)",
    claro: "rgba(0, 0, 0, 0.07)",
  },
];

/** Escala do gráfico de atividade, do dia vazio ao mais cheio. */
export const escala: readonly Cor[] = [
  { token: "cell-0", nome: "Nível 0", uso: "Dia sem contribuição", escuro: "#1c1c1c", claro: "#ebebee" },
  { token: "cell-1", nome: "Nível 1", uso: "Pouca contribuição", escuro: "#40403f", claro: "#c6c6cb" },
  { token: "cell-2", nome: "Nível 2", uso: "Contribuição média", escuro: "#6b6b6a", claro: "#96969d" },
  { token: "cell-3", nome: "Nível 3", uso: "Muita contribuição", escuro: "#9c9c9a", claro: "#5d5d65" },
  { token: "cell-4", nome: "Nível 4", uso: "Dia mais cheio", escuro: "#e6e6e6", claro: "#1f1f22" },
];

export const fundo = (tema: Tema) => cores[0][tema];

export type Fonte = {
  token: string;
  nome: string;
  papel: string;
  estilo: string;
  pilha: string;
  fonte: string;
};

export const fontes: readonly Fonte[] = [
  {
    token: "sans",
    nome: "Geist",
    papel: "Texto, nomes, botões e navegação",
    estilo: "Variável, 400 no texto, 500 em destaque, 600 a 650 nos títulos",
    pilha: '"Geist Variable", ui-sans-serif, system-ui, -apple-system, sans-serif',
    fonte: "https://fonts.google.com/specimen/Geist",
  },
  {
    token: "heading",
    nome: "Geist",
    papel: "Títulos: a mesma Geist, mais pesada e com espaçamento apertado",
    estilo: "Variável, 600 a 650, espaçamento de -0.035em a -0.055em",
    pilha: '"Geist Variable", ui-sans-serif, system-ui, -apple-system, sans-serif',
    fonte: "https://fonts.google.com/specimen/Geist",
  },
  {
    token: "mono",
    nome: "Geist Mono",
    papel: "Código, comandos e rótulos técnicos",
    estilo: "400",
    pilha: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    fonte: "https://fonts.google.com/specimen/Geist+Mono",
  },
];

export const medidas = [
  { token: "radius", valor: "0.75rem", uso: "Canto de botão pequeno, bloco de código e tooltip" },
  { token: "radius-lg", valor: "1.75rem", uso: "Canto dos cartões de vidro" },
  { token: "radius-pill", valor: "999px", uso: "Navegação flutuante, botões e etiquetas" },
  { token: "container", valor: "40rem", uso: "Largura das páginas de texto" },
  { token: "container-wide", valor: "72rem", uso: "Largura da home e das faixas largas" },
  { token: "space-2xs", valor: "0.25rem", uso: "Espaço entre ícone e rótulo" },
  { token: "space-xs", valor: "0.5rem", uso: "Espaço entre itens de uma lista curta" },
  { token: "space-sm", valor: "0.75rem", uso: "Espaço entre título e texto de um cartão" },
  { token: "space-md", valor: "1rem", uso: "Margem lateral no celular e espaço padrão" },
  { token: "space-lg", valor: "1.5rem", uso: "Espaço entre blocos de um cartão" },
  { token: "space-xl", valor: "2rem", uso: "Respiro interno dos cartões" },
  { token: "space-2xl", valor: "3rem", uso: "Espaço entre o título de seção e o conteúdo" },
  { token: "space-3xl", valor: "5rem", uso: "Espaço entre grupos dentro de uma seção" },
  { token: "space-4xl", valor: "8rem", uso: "Espaço entre seções da home" },
] as const;

/** Tamanhos de texto em uso, do maior para o menor. */
export const tipos = [
  { nome: "Título da home", valor: "Geist 650, de 2.5rem a 7rem, espaçamento -0.055em, altura de linha 0.95" },
  { nome: "Título de seção", valor: "Geist 600, de 2.25rem a 4.5rem, espaçamento -0.045em" },
  { nome: "Título de cartão", valor: "Geist 600, 1.5rem, espaçamento -0.025em" },
  { nome: "Texto de abertura", valor: "Geist 400, de 1.125rem a 1.375rem, altura de linha 1.5" },
  { nome: "Texto", valor: "Geist 400, 1rem, altura de linha 1.6" },
  { nome: "Legenda e metadado", valor: "Geist 400 a 500, 0.8125rem" },
] as const;

/** Como a identidade se comporta, além dos valores. */
export const principios = [
  "Base neutra de alto contraste, com cinzas frios. A cor vem de uma família de pastéis (pêssego, lilás, menta, céu e manteiga), usada como tempero: em ilustrações, marcadores e poucos fundos. No escuro, os mesmos tons ficam profundos e dessaturados. O azul de sinal fica reservado ao que está vivo: um agente trabalhando e o foco do teclado.",
  "Ilustrações à mão: contorno de tinta irregular, de ponta arredondada, sobre um preenchimento pastel chapado e levemente deslocado, como numa impressão. Formas simples e simpáticas, nunca clip-art.",
  "Tema escuro é o padrão. O claro inverte a escala e mantém os mesmos papéis.",
  "Uma família só, Geist: o título é a mesma fonte do texto, maior, mais pesada e com espaçamento apertado. A segunda linha de um título grande vem em cor secundária.",
  "Muito respiro: seções altas, alinhadas à esquerda numa grade de até 72rem; páginas de texto numa coluna de 40rem.",
  "Vidro fosco discreto na navegação e nos cartões, sobre halos difusos do sinal. Movimento só quando algo chega ou responde a uma ação.",
] as const;

const linhas = (tema: Tema) =>
  [...cores, ...escala].map((cor) => `--${cor.token}: ${cor[tema]};`);

/** As variáveis de um tema, uma por linha, para colar em CSS. */
export const variaveis = (tema: Tema) => linhas(tema).join("\n");

/** O CSS dos dois temas, como o site aplica em <html data-theme>. */
export const cssTemas = () =>
  `:root[data-theme="dark"]{${linhas("escuro").join("")}color-scheme:dark}` +
  `:root[data-theme="light"]{${linhas("claro").join("")}color-scheme:light}` +
  `:root{${fontes.map((f) => `--${f.token}: ${f.pilha};`).join("")}${medidas.map((m) => `--${m.token}: ${m.valor};`).join("")}}`;
