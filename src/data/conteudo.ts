// Projetos, experiências e a stack em destaque: a home e as versões em
// markdown leem daqui, para não existir o mesmo texto em dois lugares.
import { tec, type Tecnologia } from "./tec.js";

export type Project = {
  nome: string;
  tipo: string;
  descricao: string;
  tec: Tecnologia[];
  licenca: string;
  site: string;
  repo: string;
  codigoPrivado: boolean;
};

// No project showcase anymore: the portfolio sells services, not side projects.
// The list stays (empty) because the public API and its CLI still expose it.
export const projetos: Project[] = [];

// PRs meus que foram mergeados em projetos de terceiros, agrupados por
// repositório. `versao` vem do prefixo [13.x] que o Laravel usa no título.
export const contribuicoes = [
  {
    repo: "laravel/framework",
    nota: "O core do Laravel.",
    tec: tec.laravel,
    prs: [
      { numero: 60268, versao: "13.x", titulo: "Add attachFromStorage helpers to notification MailMessage", data: "2026-05-27" },
      { numero: 60239, versao: "13.x", titulo: "Allow JsonSchema fluent boolean flags to be unset", data: "2026-05-23" },
      { numero: 60214, versao: "13.x", titulo: "Fix async HTTP retries when using array backoff values", data: "2026-05-22" },
    ],
  },
  {
    repo: "laravel/laravel",
    nota: "A estrutura inicial de todo projeto Laravel.",
    tec: tec.laravel,
    prs: [
      { numero: 6824, versao: "13.x", titulo: "Render JSON exceptions for API routes by default", data: "2026-05-25" },
    ],
  },
  {
    repo: "laravel/docs",
    nota: "A documentação oficial.",
    tec: tec.laravel,
    prs: [
      { numero: 11211, versao: "13.x", titulo: "Document remember me support in Sanctum SPA authentication", data: "2026-05-21" },
    ],
  },
  {
    repo: "no-js-dev/nojs",
    nota: "Framework reativo que roda só com atributos HTML.",
    tec: tec.javascript,
    prs: [
      { numero: 87, titulo: "Fix error=\"#template\" renders: animate, bind, and multi-field re-render", data: "2026-06-01" },
      { numero: 86, titulo: "Fix $form.submitting for native POST forms and reactive show/hide bindings", data: "2026-06-01" },
    ],
  },
  {
    repo: "vscode-icons/vscode-icons",
    nota: "Ícones de arquivo do VS Code.",
    tec: tec.vscode,
    prs: [{ numero: 4200, titulo: "Add Grok icon", data: "2026-08-14" }],
  },
  {
    repo: "Ileriayo/markdown-badges",
    nota: "Badges para READMEs.",
    tec: tec.github,
    prs: [{ numero: 989, titulo: "Add Claude Code badge", data: "2026-07-21" }],
  },
  {
    repo: "chakra-ui/chakra-ui",
    nota: "Biblioteca de componentes React.",
    tec: tec.react,
    prs: [{ numero: 9416, titulo: "Add proper typing for InputGroup children prop", data: "2025-01-03" }],
  },
  {
    repo: "adonisjs/v5-docs",
    nota: "Documentação do AdonisJS 5.",
    tec: tec.node,
    prs: [{ numero: 238, titulo: "Fix @adonisjs/auth version for v5 users", data: "2024-01-20" }],
  },
];

export const experiencias = [
  {
    cargo: "Desenvolvedor Web Full Stack Pleno, Tropical Hub",
    logo: "/tropical-hub.webp",
    site: "tropicalhub.co",
    url: "https://tropicalhub.co",
    periodo: "2024 — hoje",
    evidencia:
      "Integrações com HubSpot e ERP, APIs e painéis internos. Conduzo os code reviews e o fluxo de Git da squad.",
    tec: [tec.typescript, tec.react, tec.next, tec.bun, tec.postgres, tec.hubspot, tec.sap],
  },
  {
    cargo: "Desenvolvedor Web Full Stack Júnior, Grupo Polgo",
    logo: "/grupo-polgo.webp",
    site: "polgo.com.br",
    url: "https://www.polgo.com.br",
    periodo: "2023 — 2024",
    evidencia: "Aplicações web e mobile, do levantamento de requisitos ao deploy em produção.",
    tec: [tec.javascript, tec.typescript, tec.react, tec.next, tec.vue, tec.node, tec.mongo],
  },
  {
    cargo: "Engenheiro de IA aplicada, freelancer",
    logo: "/favicon.svg",
    site: "github.com/LucasCavalheri",
    url: "https://github.com/LucasCavalheri",
    periodo: "2022 — hoje",
    evidencia: "Agentes, automações e a infraestrutura de IA para pessoas e negócios, do diagnóstico ao que fica rodando.",
    tec: [tec.typescript, tec.react, tec.next, tec.bun, tec.claude],
  },
];

// Home fica com o essencial; /usos tem a lista completa.
export const stack = [
  { nome: "IA", itens: [tec.claude] },
  { nome: "Linguagem", itens: [tec.typescript] },
  { nome: "Front-end", itens: [tec.react, tec.next] },
  { nome: "Back-end", itens: [tec.bun] },
  { nome: "Dados", itens: [tec.postgres] },
  { nome: "Integrações", itens: [tec.hubspot, tec.sap] },
  ];

// th-kit: the open source project featured on the home
const npmPackage = (name: string) => ({ name, url: `https://www.npmjs.com/package/@tropicalhub/${name}` });

const packageGroups = [
  { name: "IA e agentes", packages: ["kit-ai", "kit-tools", "kit-mcp", "kit-workflow", "kit-eval"].map(npmPackage) },
  { name: "Fila e tempo real", packages: ["kit-queue", "kit-realtime", "kit-realtime-client", "kit-react"].map(npmPackage) },
  { name: "Acesso", packages: ["kit-auth", "kit-access"].map(npmPackage) },
  { name: "E-mail e arquivos", packages: ["kit-mail", "kit-upload", "kit-drafts"].map(npmPackage) },
  { name: "HubSpot e auditoria", packages: ["kit-hubspot", "kit-audit"].map(npmPackage) },
  { name: "Skills para agentes", packages: [npmPackage("skills")] },
];

export const kit = {
  name: "th-kit",
  url: "https://github.com/TropicalHubTech/th-kit",
  tagline: "Declare a funcionalidade. O kit entrega o resto.",
  summary:
    "Bases em Bun puro para o que todo projeto repete, com núcleos sem dependência de terceiros, clientes prontos e suítes de conformidade. Cada base nasce em produção e só entra no kit quando aparece pela segunda vez.",
  packageCount: packageGroups.reduce((sum, group) => sum + group.packages.length, 0),
  license: "MIT",
  tec: tec.bun,
  highlights: [npmPackage("kit-ai"), npmPackage("kit-workflow"), npmPackage("kit-mcp"), npmPackage("kit-realtime")],
  packageGroups,
} as const;
