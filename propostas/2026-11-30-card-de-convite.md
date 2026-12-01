# Card de convite (só no DS Dani Moscatelli)

- **Status:** proposta (pedido da dona do produto, 30/11/2026: "O tipo do card 'Programa Projeto Piloto' tem que ser no mesmo tipo do card 'Seja Parceiro'."). Publicação com o "sim" dela.
- **Componente:** `CardDeConvite` em `src/app/components/ui/card-de-convite.tsx` (e `htmlDoCardDeConvite` para HTML puro)
- **Classes:** `.ds-card-convite` (+ `__luz`, `__foto`, `__conteudo`, `__selo`, `__titulo`, `__texto`, `__rodape`, `__assinatura`, `__acoes`, `__link`, `__botao`), no bloco `@ds-css-puro:card-convite` do `theme.css` (só neste DS)
- **Data:** 2026-11-30
- **Branch:** `claude/card-convite-pp`
- **Documentação:** Seções do site › Card de convite (`secoes-site#secoes-convite`)

## Motivo
O card "Vamos construir juntos?" (Seja Parceiro) da Rede de Parceiros existia só no CSS da página (`.rp-carta`), e o card do Programa Projeto Piloto era outro desenho (`.convite-card`, no modelo do PartnerCard: ícone de prédio numa base rosa à direita, sem assinatura). O PartnerCard do DS não tem a foto redonda com o anel nem a linha da assinatura com o divisor, então nenhum componente do catálogo atendia. A dona do produto quer os dois cards do mesmo tipo: o do Seja Parceiro.

## Tela de origem
- Modelo: https://danimoscatelli.com.br/rede-parceiros/ (seção `.rx-fechamento`, card `.rp-carta`, `src/rede-parceiros-inicio.css`).
- Quem adota: https://danimoscatelli.com.br/projeto-piloto/ (seção `#inscricao`, antes `.convite-card`, `src/projeto-piloto.css`).
As duas páginas originais passam a usar as classes `.ds-card-convite` (HTML do `htmlDoCardDeConvite`); a prévia em React do site usa o `CardDeConvite`.

## Medidas (tiradas do site no ar com o navegador, 390/768/1280 px)
- Card: borda 1 px `--border`, fundo `--card`, raio 36 px (até 639 px), 48 px (640 px) e 56 px (1024 px); padding 32 × 24 px no celular e 48 px a partir de 768 px; grade de uma coluna centralizada (espaço 24 px) no celular e `auto 1fr` com 48 px a partir de 768 px. Sem sombra parada; com o mouse em cima, a partir de 768 px: `0 2px 8px` (3%) e `0 24px 64px -16px` (14%) de `--graphite-950`.
- Brilho: um círculo de 160 px no canto de baixo à esquerda (−40 px, −80 px), `--primary` a 5%, desfoque de 64 px, opacidade 0,6.
- Foto: 96 px (celular) e 160 px (768 px), borda de 3 px na cor do card e anel de 6 px de `--primary` a 10%.
- Etiqueta de seção (`EtiquetaDeSecao`) com 16 px embaixo. Título: 24 px (até 639 px) e 36 px, negrito, altura 1,2, −0,02em, todo em `--primary`, 16 px embaixo. Texto: 14 px/1,55 (até 767 px) e 16 px/1,7, `--graphite-500`; negrito 600 em `--foreground`.
- Rodapé: 28 px acima, divisor de 1 px `--border` e 24 px de respiro; espaço de 20 px. Assinatura: nome 16 px, 600; linha 13 px, `--graphite-500`.
- Botão: pílula de 48 px, padding 0 24 px, `--primary`, texto 15 px, 600, seta de 18 px, sombra `--shadow-sm`; hover `--primary-hover`.
- Medidas sem token ficam em variáveis do bloco (`--ds-card-convite-*`): raios de 36/48/56 px, 13 px e 15 px de texto, a sombra difusa.

## API
`foto`, `fotoAlt` (""), `selo`, `titulo`, `texto` (ReactNode, aceita `<strong>`), `assinatura` ({ nome, descricao }), `acao` ({ rotulo, href } ou { rotulo, onClick }), `secundaria` (opcional, mesmo formato), `nivelTitulo` ("h2"), `className`, `id`.
HTML puro: `htmlDoCardDeConvite({ id, foto, fotoAlt, selo, titulo, textoHtml, assinatura, acao: { rotulo, href?, atributos? }, secundaria?, nivelTitulo?, classe? })`.

## Variações e estados
- Só a ação principal (Rede de Parceiros) ou com o link secundário antes dela (Projeto Piloto: "Tirar dúvidas no Guia"). Ação com endereço vira link; sem endereço, botão (abre a gaveta do cadastro).
- Com o link secundário, num rodapé estreito (menos de 40rem: celular e o card de 768 px do Projeto Piloto), botão e link na largura toda, um embaixo do outro, o botão em cima (o link nunca fica sozinho embaixo do botão); num rodapé largo, lado a lado na ponta direita, depois da assinatura.
- Estados: repouso (só borda), hover do card (sombra difusa, a partir de 768 px), hover do botão (`--primary-hover` e a seta anda 2 px), hover do link (sublinhado), foco (anel de 2 + 2 px), menos movimento (nada se move). Tema escuro: título em `--primary-text`, texto em `--muted-foreground`.

## Acessibilidade
`<article>` com `aria-labelledby` no título. Foto decorativa (alt vazio, a assinatura diz o nome); brilho e seta com `aria-hidden`. Botão de 48 px; link com área de 44 px. Contraste no branco: título 4,7:1 (24 px ou mais, negrito), texto 7,4:1, linha da assinatura 7,4:1, botão 4,7:1, link 6,2:1.

## Testes
Ver o relatório da entrega (30/11/2026): build do DS, `catalogo:check`, axe na seção (390 e 1280 px, claro e escuro) e, no site, as páginas Rede de Parceiros e Projeto Piloto a 390, 768 e 1280 px.

## Capturas
Na pasta de trabalho `card-tipo/` (antes e depois do Projeto Piloto, Rede de Parceiros no ar e local, resumo).

## Revisão (01/12/2026): ícone, assinatura opcional e destaque no título
Correção da dona do produto: "Eu pedi que o tipo do card 'Programa Projeto Piloto' tem que ser o mesmo tipo do card 'Seja Parceiro', mas não pedi para alterar o conteúdo e nem levar minha foto para o card. Onde tem a minha foto entraria o ícone da empresa. É muito mais sobre ser o mesmo tipo de card (cor/diagramação)."
- **Mídia:** `foto` ou `icone` (React) / `svgDoIcone` (HTML puro). O ícone fica no mesmo círculo da foto (96 px no celular, 160 px a partir de 768 px), com a mesma borda branca e o mesmo anel rosa suave; por dentro, a base cinza (`--muted`) com o ícone em `--primary-text` (ícone informativo, regra do ícone com base: o card não é clicável), de 40 e 64 px, traço 1,75. Contraste do ícone na base: 5,3:1.
- **Assinatura opcional:** sem ela, o rodapé (depois do divisor) tem só as ações, na ponta direita; no celular, centralizadas.
- **Destaque no título:** um trecho entre `**asteriscos**` (`.ds-card-convite__destaque`). Com destaque, o título fica em `--foreground` e só o destaque na cor da marca (`--primary`; `--primary-text` no escuro), como os títulos com destaque do site; sem destaque, o título continua todo na cor da marca, como o modelo.
- O Projeto Piloto usa a variação com ícone (o prédio do card antigo), sem assinatura, com o título e os textos de antes; a Rede de Parceiros não muda.

