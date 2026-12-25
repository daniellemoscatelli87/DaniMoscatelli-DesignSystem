# Alerta revisado: cores, ícone, acordeão e Alerta com ação

- **Status:** proposta
- **Componente:** `Alert` em `src/app/components/ui/alert.tsx` e `AlertaComAcao` (com `BotaoDoAlerta` e `LinkDoAlerta`) em `src/app/components/ui/alerta-com-acao.tsx`
- **Data:** 2026-12-11
- **Branch:** `componente/alerta`
- **Documentação:** Feedback › Alertas (`feedback#alerts`, `feedback#alerta-compacto`, `feedback#alerta-acordeao`, `feedback#cor-do-texto-do-alerta`) e Feedback › Alerta com ação (`feedback#alerta-com-acao`)

## Motivo
Card do quadro "alerta-revisao" (rodadas 3 a 7, 10 e 11/12/2026). Depois do tamanho compacto e do "x" opcional (proposta 2026-12-10-alerta-compacto-e-fechar), a revisão com a dona do produto mudou o desenho de todos os alertas: um tamanho só, descrição em cinza, ícone sempre presente, acordeão no celular e um Alerta com ação com link à esquerda e botão em cápsula à direita. A documentação ainda descrevia o desenho antigo (título de 15 px, título e descrição na cor do tom, botão de 40 px, link em --foreground) e passa a dizer o que os componentes fazem.

## Tela de origem
Etapas (Stepper) › Acordeão e área de conteúdo, e as páginas de Feedback do design system.

## API
- `Alert`: `tom` ("neutro" | "info" | "sucesso" | "aviso" | "erro") ou `variant`; `icone` troca o ícone; `onFechar` e `rotuloFechar` (padrão "Fechar"); `ocultarIconeNoCelular` (padrão false); `recolhivel` (sem a prop: acordeão só no celular, com descrição de mais de duas linhas; `true`: em qualquer tela; `false`: nunca); `tamanho` continua aceito ("padrao" e "compacto" têm o mesmo desenho). Filhos `AlertTitle` e `AlertDescription`.
- `AlertaComAcao`: `tom` ("info" | "sucesso" | "aviso" | "erro"), `titulo`, `children` (descrição, com `<p>`, `<ul>` ou `<ol>`), `acoes` (um `BotaoDoAlerta` e, se precisar, um `LinkDoAlerta`), `onFechar`, `rotuloFechar`, `ocultarIconeNoCelular`, `recolhivel` (ignorado quando há ações), `rotuloMaisAcoes` (padrão "Mais ações"); `itens` e `rotulosDosItens` continuam aceitos, mas uma lista de requisitos deve ficar fora do alerta; `destaque` mantido só por compatibilidade.

## Variações e estados
- Um tamanho só, compacto: respiro de 12 × 16 px, cantos de 16 px, fundo do card com a cor do estado a 7% (9% no aviso) e borda a 22%.
- Ícone sempre presente: base de 40 px (--radius-md) com a cor do estado a 18% (30% no aviso), ícone de 20 px; no neutro, base e ícone cinza. Sai no celular com `ocultarIconeNoCelular`.
- Título de 14 px em negrito na cor de texto do estado; descrição de 14 px, peso regular, em `--muted-foreground`, 4 px abaixo. Descrição maior: título no topo do ícone. Só título: centralizado na altura do ícone, com ponto final. Texto de apoio sem título vira Nota.
- Altura do próprio conteúdo (numa grade, não estica); o texto ocupa toda a largura ao lado do ícone, cada linha até o fim.
- "x": 32 px na cor de texto do estado, área de toque de 44 px; nunca junto com a seta do acordeão.
- Acordeão no celular: fechado, só o título com a seta à direita; abre pelo título; aberto, o título sobe para o topo do ícone; a seta tem coluna própria; sem "x"; alerta com ações nunca vira acordeão. Altura e opacidade com os tokens de movimento; parado com "menos movimento".
- Alerta com ação: ações sempre embaixo do texto, na coluna do texto; link (secundária) à esquerda, botão cápsula cheio no tom (principal) à direita, os dois com 32 px de desenho e 44 px de área de toque por fora; rótulos de até 2 palavras, que não quebram; quando não cabem lado a lado, o link vai para o botão redondo de três pontinhos (32 px, cheio na cor do botão) que abre o menu do DS, e volta quando há espaço. Botão ocupado: `aria-busy`, esmaecido e sem clique.

## Acessibilidade
- `role="alert"` em aviso e erro; `role="status"` nos outros.
- Título do acordeão vira botão com `aria-expanded` e `aria-controls`; alvo de toque de 44 px.
- Contraste medido no navegador (Playwright, build estático em 1280 px, cor do texto sobre o pixel do fundo, dentro do card da demonstração), claro · escuro:
  - título: neutro 17,4 · 14,5; informação 5,0 · 4,4 (abaixo de 4,5:1 no escuro); sucesso 5,0 · 6,9; aviso 5,1 · 8,0; erro 5,5 · 5,9;
  - descrição: neutro 5,5 · 6,0; informação 5,0 · 5,5; sucesso 5,0 · 5,4; aviso 5,1 · 5,1; erro 4,9 · 5,4;
  - texto do botão: informação 6,2 · 5,2; sucesso 6,3 · 6,3; aviso 6,3 · 5,2; erro 6,7 · 6,1;
  - link: informação 5,0 · 4,4 (abaixo de 4,5:1 no escuro); sucesso 5,0 · 7,1; aviso 5,1 · 8,2; erro 5,5 · 6,1.
- Ponto em aberto: no tema escuro, o título e o link de informação ficam um pouco abaixo de 4,5:1.

## Testes
- `pnpm build` sem erros (os avisos de chave duplicada em `App.tsx` e `changelog.ts` já existiam antes desta mudança) e `pnpm catalogo:check` em dia.
- Playwright no build estático, página Feedback, em 1280 e 390 px, em português e em inglês: sem erros no console, sem rolagem horizontal, todas as seções novas presentes; o acordeão de demonstração e os três pontinhos aparecem.
- Medição de contraste descrita acima.

## Capturas
Entregues no card "alerta-revisao" do quadro.
