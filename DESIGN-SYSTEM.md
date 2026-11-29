# Design System — Lucas Cavalheri

Sistema de design pessoal, de uso livre pelo seu dono em site, propostas, PDFs, slides e qualquer
material da marca. Os valores abaixo vêm de `src/data/identidade.ts`, a fonte única do site: se algo
mudar lá, regenere este arquivo (a versão sempre atual está em `/identidade.md`).

**Posicionamento da marca:** consultoria e engenharia de IA aplicada. Premium, calmo, preciso. A IA
trabalha por você, com a infraestrutura para sustentá-la.

## 1. Princípios

- Base neutra de alto contraste, com cinzas frios. A cor vem de uma família de pastéis (pêssego, lilás, menta, céu e manteiga), usada como tempero: em ilustrações, marcadores e poucos fundos. No escuro, os mesmos tons ficam profundos e dessaturados. O azul de sinal fica reservado ao que está vivo: um agente trabalhando e o foco do teclado.
- Ilustrações à mão: contorno de tinta irregular, de ponta arredondada, sobre um preenchimento pastel chapado e levemente deslocado, como numa impressão. Formas simples e simpáticas, nunca clip-art.
- Tema escuro é o padrão. O claro inverte a escala e mantém os mesmos papéis.
- Uma família só, Geist: o título é a mesma fonte do texto, maior, mais pesada e com espaçamento apertado. A segunda linha de um título grande vem em cor secundária.
- Muito respiro: seções altas, alinhadas à esquerda numa grade de até 72rem; páginas de texto numa coluna de 40rem.
- Vidro fosco discreto na navegação e nos cartões, sobre halos difusos do sinal. Movimento só quando algo chega ou responde a uma ação.

Referências de espírito (direção, não cópia): a sobriedade e o espaço negativo da Apple; o traço de
linha à mão e a temperatura quente das ilustrações da Anthropic.

## 2. Cores

Regras de uso:
- 90% da superfície é neutra. Pastel é tempero: ilustração, marcador, um fundo de seção ou painel por tela.
- Texto sobre pastel usa `--foreground` (contraste 7:1 ou mais). Texto secundário só sobre neutro.
- O azul de sinal (`--accent`) é reservado ao que está "vivo": agente trabalhando, passo atual, foco.
- Nunca preto puro sobre pastel saturado; nunca mais de dois pastéis lado a lado na mesma composição.
- Em material impresso ou documento lido em papel, use o tema claro; em tela, o escuro é o padrão.

| Token | Nome | Escuro | Claro | Uso |
| --- | --- | --- | --- | --- |
| `--background` | Fundo | `#000000` | `#fbfbfd` | Fundo da página e cor do texto em botão primário |
| `--foreground` | Texto | `#f5f5f7` | `#1d1d1f` | Texto principal e nomes |
| `--primary` | Primária | `#ffffff` | `#000000` | Títulos grandes, destaques e fundo do botão primário |
| `--muted-foreground` | Texto secundário | `#8e8e93` | `#6e6e73` | Parágrafos, legendas, datas e a segunda linha dos títulos |
| `--muted` | Superfície suave | `#1c1c1e` | `#f0f0f3` | Hover de botão e de link, faixas alternadas |
| `--card` | Cartão | `#0e0e10` | `#ffffff` | Fundo de tooltip, de bloco de código e de cartão opaco |
| `--border` | Borda | `rgba(255, 255, 255, 0.12)` | `rgba(0, 0, 0, 0.09)` | Contorno de 1px de cartões, divisórias e linhas do diagrama |
| `--ring` | Foco | `#9db8ff` | `#2f55d4` | Contorno de foco do teclado |
| `--accent` | Sinal | `#9db8ff` | `#2f55d4` | A única cor: o que está vivo (agente trabalhando, passo do processo, pulso no diagrama) |
| `--peach` | Pêssego | `#6a4538` | `#ffd9c4` | Preenchimento de ilustração e superfície de destaque; no escuro, a versão profunda do mesmo tom |
| `--lilac` | Lilás | `#463d73` | `#e3daff` | Preenchimento de ilustração, marcador e fundo do convite final |
| `--mint` | Menta | `#2a5245` | `#c9edda` | Preenchimento de ilustração e marcador |
| `--sky` | Céu | `#2a4669` | `#d0e5ff` | Preenchimento de ilustração e marcador |
| `--butter` | Manteiga | `#64532c` | `#f8e6a6` | Preenchimento de ilustração e marcador |
| `--glow` | Brilho do sinal | `rgba(140, 120, 220, 0.2)` | `rgba(186, 160, 255, 0.28)` | Halo difuso atrás do herói, dos cartões e do convite final |
| `--glass` | Vidro | `rgba(28, 28, 32, 0.55)` | `rgba(255, 255, 255, 0.72)` | Fundo translúcido da navegação e dos cartões |
| `--glass-edge` | Aresta do vidro | `rgba(255, 255, 255, 0.16)` | `rgba(255, 255, 255, 0.9)` | Reflexo de 1px no topo dos cartões de vidro |
| `--shadow` | Sombra | `rgba(0, 0, 0, 0.6)` | `rgba(20, 24, 40, 0.08)` | Sombra longa e difusa sob vidro flutuante |


## 3. Tipografia

| Token | Fonte | Papel | Estilo | Onde baixar |
| --- | --- | --- | --- | --- |
| `--sans` | Geist | Texto, nomes, botões e navegação | Variável, 400 no texto, 500 em destaque, 600 a 650 nos títulos | https://fonts.google.com/specimen/Geist |
| `--heading` | Geist | Títulos: a mesma Geist, mais pesada e com espaçamento apertado | Variável, 600 a 650, espaçamento de -0.035em a -0.055em | https://fonts.google.com/specimen/Geist |
| `--mono` | Geist Mono | Código, comandos e rótulos técnicos | 400 | https://fonts.google.com/specimen/Geist+Mono |

- **Título da home:** Geist 650, de 2.5rem a 7rem, espaçamento -0.055em, altura de linha 0.95
- **Título de seção:** Geist 600, de 2.25rem a 4.5rem, espaçamento -0.045em
- **Título de cartão:** Geist 600, 1.5rem, espaçamento -0.025em
- **Texto de abertura:** Geist 400, de 1.125rem a 1.375rem, altura de linha 1.5
- **Texto:** Geist 400, 1rem, altura de linha 1.6
- **Legenda e metadado:** Geist 400 a 500, 0.8125rem

## 4. Medidas, raio e espaço

- `--radius`: 0.75rem — Canto de botão pequeno, bloco de código e tooltip
- `--radius-lg`: 1.75rem — Canto dos cartões de vidro
- `--radius-pill`: 999px — Navegação flutuante, botões e etiquetas
- `--container`: 40rem — Largura das páginas de texto
- `--container-wide`: 72rem — Largura da home e das faixas largas
- `--space-2xs`: 0.25rem — Espaço entre ícone e rótulo
- `--space-xs`: 0.5rem — Espaço entre itens de uma lista curta
- `--space-sm`: 0.75rem — Espaço entre título e texto de um cartão
- `--space-md`: 1rem — Margem lateral no celular e espaço padrão
- `--space-lg`: 1.5rem — Espaço entre blocos de um cartão
- `--space-xl`: 2rem — Respiro interno dos cartões
- `--space-2xl`: 3rem — Espaço entre o título de seção e o conteúdo
- `--space-3xl`: 5rem — Espaço entre grupos dentro de uma seção
- `--space-4xl`: 8rem — Espaço entre seções da home

Superfícies: cartões de vidro fosco (`--glass`, borda 1px `--glass-edge`, raio `--radius-lg`, sombra
longa e suave `--shadow`). Botões e navegação em pílula (`--radius-pill`).

## 5. Ilustração

Estilo: traço à mão, orgânico e levemente imperfeito, como as ilustrações editoriais de linha.
- **Contorno:** tinta (`--foreground`) fina, espessura irregular, pontas e cantos arredondados.
- **Preenchimento:** pastel chapado (`--peach`, `--lilac`, `--mint`, `--sky`, `--butter`), deslocado
  alguns pixels do contorno, como numa impressão. Sem degradê, sem sombra interna, sem 3D.
- **Assuntos:** agentes simpáticos e abstratos, mãos, olhos, plantas, engrenagens, camadas
  (infraestrutura), canecas, aviões de papel. Nunca clip-art, nunca emoji, nunca rostos realistas.
- **Composição:** uma ilustração por ideia; muito espaço em volta; cor concentrada num ou dois pontos.
- **Técnica no site:** SVG inline, contorno com trêmulo determinístico (sem filtros), em
  `src/components/illustrations/`.

## 6. Movimento

- O traço se desenha uma vez, ao entrar na tela (`stroke-dashoffset`, ponta redonda).
- Movimento contínuo (respirar, caminhar, orbitar, pulsos) só enquanto a ilustração está visível.
- Reação ao passar o mouse nos cartões: a ilustração responde (gira, afasta, balança).
- Só `transform`, `opacity` e `stroke-dashoffset`: 60 fps, sem deslocar o layout.
- Com `prefers-reduced-motion`, tudo aparece completo e parado no primeiro quadro.
- Nada pisca; animação de entrada só quando o item chega de verdade.

## 7. Componentes

- **Navegação:** pílula flutuante em vidro fosco, no topo; links de seção; destaque no link atual.
- **Cartão de vidro:** `--glass`, borda de 1px, raio grande, respiro interno `--space-xl`.
- **Botão primário:** pílula, fundo `--primary`, texto `--background`. Secundário: contorno `--border`.
- **Título display:** duas linhas; a segunda em `--muted-foreground`.
- **Faixa alternada:** fundo `--muted` ou pêssego muito claro para separar seções sem linhas.
- **Foco de teclado:** anel `--ring`, sempre visível.

## 8. Voz e texto

- pt-BR, direto, calmo e confiante; frases curtas; sem jargão de ferramenta nem marketing de fornecedor.
- Fala do resultado para o cliente (tempo, rotina, controle), não da tecnologia usada.
- Diagnóstico e recomendação em vez de dúvida; sem promessas numéricas inventadas.
- Sem travessão, sem exclamação, sem emoji.

## 9. Uso em propostas, PDFs e slides

- Fundo `--background` claro (`#fbfbfd`) ou escuro (`#000000`); título em Geist 650, espaçamento apertado.
- Logo (monograma LC) bem visível; arquivo em `/favicon.svg`.
- Uma ilustração por página/slide, num painel pastel arredondado; no máximo dois pastéis por página.
- Capa: título grande em duas linhas (segunda em cinza), subtítulo curto, muito espaço vazio.
- Tabelas: sem grade pesada; linhas finas `--border`, números alinhados à direita.
- Fontes: Geist e Geist Mono (Google Fonts); incorporar nos PDFs.

## 10. CSS pronto

Tema escuro:

```css
:root {
  --background: #000000;
  --foreground: #f5f5f7;
  --primary: #ffffff;
  --muted-foreground: #8e8e93;
  --muted: #1c1c1e;
  --card: #0e0e10;
  --border: rgba(255, 255, 255, 0.12);
  --ring: #9db8ff;
  --accent: #9db8ff;
  --peach: #6a4538;
  --lilac: #463d73;
  --mint: #2a5245;
  --sky: #2a4669;
  --butter: #64532c;
  --glow: rgba(140, 120, 220, 0.2);
  --glass: rgba(28, 28, 32, 0.55);
  --glass-edge: rgba(255, 255, 255, 0.16);
  --shadow: rgba(0, 0, 0, 0.6);
  --brilho: rgba(255, 255, 255, 0.14);
  --sans: "Geist Variable", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --heading: "Geist Variable", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --radius: 0.75rem;
  --radius-lg: 1.75rem;
  --radius-pill: 999px;
  --container: 40rem;
  --container-wide: 72rem;
  --space-2xs: 0.25rem;
  --space-xs: 0.5rem;
  --space-sm: 0.75rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 5rem;
  --space-4xl: 8rem;
}
```

Tema claro:

```css
:root {
  --background: #fbfbfd;
  --foreground: #1d1d1f;
  --primary: #000000;
  --muted-foreground: #6e6e73;
  --muted: #f0f0f3;
  --card: #ffffff;
  --border: rgba(0, 0, 0, 0.09);
  --ring: #2f55d4;
  --accent: #2f55d4;
  --peach: #ffd9c4;
  --lilac: #e3daff;
  --mint: #c9edda;
  --sky: #d0e5ff;
  --butter: #f8e6a6;
  --glow: rgba(186, 160, 255, 0.28);
  --glass: rgba(255, 255, 255, 0.72);
  --glass-edge: rgba(255, 255, 255, 0.9);
  --shadow: rgba(20, 24, 40, 0.08);
  --brilho: rgba(0, 0, 0, 0.07);
}
```

## 11. Arquivos

- Logo (monograma LC): https://lucascavalheri.com.br/favicon.svg
- Imagem social 1200×630: https://lucascavalheri.com.br/og.png
- Tokens vivos: https://lucascavalheri.com.br/identidade.md
