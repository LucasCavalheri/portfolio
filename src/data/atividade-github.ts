// Busca, no build, os dias de contribuição e os marcos que o gráfico da home
// mostra. Só roda no servidor: o navegador usa apenas atividade.ts.
import { contribuicoes } from "./conteudo.js";
import { API_CONTRIBUICOES, lerDias, type Dia, type Marco } from "./atividade.js";

/** Dados do gráfico no build. Qualquer falha devolve vazio e o navegador tenta depois. */
export const buscarAtividade = async () => {
  const prs: Marco[] = contribuicoes.flatMap((grupo) =>
    grupo.prs.map((pr) => ({ data: pr.data, repo: grupo.repo, texto: `PR #${pr.numero} em ${grupo.repo}` }))
  );

  const dias = await fetch(API_CONTRIBUICOES)
    .then((r) => (r.ok ? r.json() : null))
    .then(lerDias)
    .catch(() => [] as Dia[]);

  const inicio = dias[0]?.date ?? "";
  const marcos = prs
    .filter((m) => m.data >= inicio)
    .sort((a, b) => a.data.localeCompare(b.data));

  return { dias, marcos, geradoEm: Date.now() };
};
