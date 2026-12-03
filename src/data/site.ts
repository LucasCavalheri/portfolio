// Identidade em um só lugar: alimenta o JSON-LD, o llms.txt, as versões em
// markdown e as páginas de sobre/contato/privacidade.

export const site = {
  url: "https://lucascavalheri.com.br",
  nome: "Lucas Cavalheri",
  nomeCompleto: "Lucas Carvalho Cavalheri",
  cargo: "Engenheiro de IA aplicada e desenvolvedor full stack",
  cargoInline: "engenheiro de IA aplicada e desenvolvedor full stack",
  descricao:
    "Freelancer de IA aplicada: implanto agentes, automações e a infraestrutura por trás deles no produto, na equipe e na rotina de quem quer usar inteligência artificial de verdade. Traz mais de quatro anos de engenharia full stack em TypeScript, com integrações de CRM e ERP em produção.",
  resumoCurto:
    "Lucas Cavalheri, freelancer de IA aplicada: agentes, automações e a infraestrutura para a IA funcionar no seu produto e na sua rotina.",
  email: "lucas.dev.carvalho@gmail.com",
  telefone: "+5519994399477",
  telefoneLegivel: "+55 (19) 99439-9477",
  whatsapp:
    "https://api.whatsapp.com/send?phone=5519994399477&text=Ol%C3%A1%20Lucas!%20Vi%20seu%20portf%C3%B3lio%20e%20queria%20trocar%20uma%20ideia.",
  cidade: "Mogi Mirim",
  estado: "SP",
  estadoNome: "São Paulo",
  pais: "BR",
  atendimento: "Remoto, em todo o Brasil e para fora dele",
  empresaAtual: { nome: "Tropical Hub", url: "https://tropicalhub.co" },
  curriculo: "/Curriculo-LucasCavalheri.pdf",
  cli: { nome: "lucascavalheri", url: "https://www.npmjs.com/package/lucascavalheri" },
  redes: {
    github: "https://github.com/LucasCavalheri",
    linkedin: "https://www.linkedin.com/in/lucas-cavalheri/",
    instagram: "https://www.instagram.com/lucascavalheri.dev/",
    x: "https://x.com/CavalheriDev",
  },
  // Serve o item "when to use" do llms.txt: casos em que faz sentido me chamar
  bomPara: [
    "Agentes de IA e automações para tarefas repetitivas ou difíceis, com orquestração e aprovação humana",
    "Infraestrutura de IA: integração com CRM, ERP e APIs, avaliação de qualidade, monitoramento, custo e LGPD",
    "Recursos de IA dentro de um produto web existente ou novo",
    "Configurar o ambiente e os fluxos de IA de uma pessoa ou equipe, com treinamento prático",
    "Aplicações web full stack em TypeScript, do banco de dados à interface",
    "Integrações entre sistemas e serviços de terceiros, como HubSpot e ERPs",
  ],
  naoAtende: [
    "Treinar ou ajustar modelos de machine learning do zero",
    "Aplicações nativas para iOS ou Android",
    "Back-end em Java ou .NET",
    "Design gráfico e identidade visual do zero, sem par de design",
  ],
} as const;

export const paginas = [
  { rota: "/", titulo: "Início", resumo: "Serviços de IA, processo, trabalhos e contato" },
  { rota: "/sobre", titulo: "Sobre", resumo: "Trajetória, como trabalho e o que procuro" },
  { rota: "/contato", titulo: "Contato", resumo: "E-mail, WhatsApp, redes e tempo de resposta" },
  {
    rota: "/open-source",
    titulo: "Open source",
    resumo: "Projetos com código aberto e contribuições em repositórios de terceiros",
  },
  { rota: "/usos", titulo: "Usos", resumo: "Lista completa de linguagens, frameworks e ferramentas" },
  {
    rota: "/identidade",
    titulo: "Identidade",
    resumo: "Cores, fontes e tokens do site, nos temas claro e escuro",
  },
  {
    rota: "/desenvolvedores",
    titulo: "Desenvolvedores",
    resumo: "API pública em JSON, especificação OpenAPI e CLI",
  },
  { rota: "/privacidade", titulo: "Privacidade", resumo: "Que dados o site coleta, e quais não coleta" },
] as const;
