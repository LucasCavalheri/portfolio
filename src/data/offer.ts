// The new positioning: freelance AI implementation and infrastructure.
// The home page, the markdown twins and llms.txt read from here, so the pitch
// exists in one place only. Copy is pt-BR (it is shown on screen); names are English.

export const positioning = {
  eyebrow: "Consultoria e engenharia de IA",
  headline: "IA que trabalha por você.",
  headlineAccent: "Com a infraestrutura para sustentá-la.",
  lead: "Levo inteligência artificial para o seu produto, a sua equipe e a sua rotina. Não é instalar uma ferramenta e ir embora: eu desenho, construo e deixo rodando tudo o que ela precisa para funcionar de verdade.",
  summary:
    "Freelancer de IA aplicada: agentes, automações e a infraestrutura por trás deles, para empresas e pessoas que querem usar IA no produto e no dia a dia.",
  primaryCta: "Contar o que quero automatizar",
  secondaryCta: "Ver como funciona",
} as const;

export type Service = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: "agents",
    title: "Exércitos de agentes",
    tagline: "O trabalho repetitivo e difícil, feito por agentes.",
    description:
      "Frotas de agentes que cuidam de tarefas que consomem horas da sua equipe: triagem, pesquisa, conferência, rotinas de dados, revisão de código. Orquestradas com limites claros e alguém no controle.",
    deliverables: ["Agentes por tarefa, com papéis definidos", "Orquestração e filas", "Aprovação humana onde importa"],
  },
  {
    id: "infrastructure",
    title: "Infraestrutura de IA",
    tagline: "O que faz a IA funcionar fora da demonstração.",
    description:
      "Memória e contexto, integração com os sistemas que você já usa, avaliação de qualidade, observabilidade, controle de custo e segurança dos dados. A parte que decide se a IA vira rotina ou vira brinquedo.",
    deliverables: ["Integração com CRM, ERP e APIs", "Avaliações e monitoramento", "Custo, limites e LGPD sob controle"],
  },
  {
    id: "product",
    title: "IA dentro do seu produto",
    tagline: "Recursos de IA que o seu cliente percebe.",
    description:
      "Assistentes, buscas, geração e automações embutidas no app ou no site que você já tem, ou num produto novo, com o acabamento de quem se importa com a experiência.",
    deliverables: ["Recursos de IA no seu app", "Interface cuidada de ponta a ponta", "Pronto para produção, não só protótipo"],
  },
  {
    id: "routine",
    title: "IA na sua rotina",
    tagline: "Para você e para o seu time, no cotidiano.",
    description:
      "Configuro o seu ambiente de trabalho com IA, monto fluxos pessoais e de equipe e ensino a usar. Você sai sabendo o que delegar, o que revisar e como não depender de mim.",
    deliverables: ["Ambiente e fluxos sob medida", "Treinamento prático", "Documentação para continuar sozinho"],
  },
] as const;

export type Step = { id: string; title: string; description: string };

export const process: readonly Step[] = [
  {
    id: "understand",
    title: "Entender",
    description: "Mapeio onde a IA realmente devolve tempo ou dinheiro no seu caso, e onde não vale a pena.",
  },
  {
    id: "design",
    title: "Desenhar",
    description: "Proponho o caminho completo: o que construir, como se conecta ao que você já tem, riscos e o que fica para depois.",
  },
  {
    id: "build",
    title: "Construir",
    description: "Entrego em etapas curtas que você consegue ver funcionando, com código e infraestrutura que são seus.",
  },
  {
    id: "operate",
    title: "Operar",
    description: "Acompanho, ajusto e repasso o conhecimento para a sua equipe seguir sem depender de mim.",
  },
] as const;

export type Principle = { title: string; description: string };

export const principles: readonly Principle[] = [
  { title: "Infraestrutura, não só ferramenta", description: "Cada solução vem com o que ela precisa para continuar de pé: integrações, avaliação, monitoramento e custo." },
  { title: "Humano no controle", description: "Agentes fazem o trabalho pesado. Decisões que importam passam por uma pessoa." },
  { title: "Tudo é seu", description: "Código, contas e documentação ficam com você. Sem refém de plataforma nem de freelancer." },
  { title: "Prática de quem usa todo dia", description: "Trabalho com agentes de IA diariamente, em produção, inclusive nas integrações de CRM e ERP do meu dia a dia profissional." },
] as const;

export const proof = [
  { label: "Integrações em produção", text: "Conecto HubSpot, ERP e APIs no dia a dia na Tropical Hub." },
  { label: "Código aberto", text: "Declare a funcionalidade. O kit entrega o resto: bases em Bun puro para IA com ferramentas, workflows com aprovação humana, MCP, fila, e-mail, login e tempo real." },
] as const;

export const closing = {
  title: "Vamos construir a sua?",
  text: "Conte o que você quer automatizar ou melhorar, quem faz isso hoje e o que já tentou. Respondo com um primeiro diagnóstico do que faz sentido, do que não vale a pena e por onde começar, sem compromisso.",
} as const;
