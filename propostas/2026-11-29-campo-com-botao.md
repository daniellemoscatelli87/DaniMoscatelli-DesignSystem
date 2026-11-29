# Campo com botão (inscrição por e-mail) e botão suave

- **Status:** aprovada (dona do produto, 29/11/2026: "Opção B" do modelo `notificar/campo-com-botao.png`)
- **Componentes:** `CampoComBotao`, `htmlDoCampoComBotao` em `src/app/components/ui/campo-com-botao.tsx` (mesma API nos dois DS); `Button variant="suave"` em `src/app/components/ui/button.tsx`
- **Classes:** `.ds-campo-com-botao-bloco`, `.ds-campo-com-botao`, `__campo`, `__botao`, `__rotulo`, `__mensagens`, `__mensagem` (+ `--erro`), `.ds-botao-suave`, `.ds-botao-principal` (bloco `@ds-css-puro` do theme.css)
- **Data:** 2026-11-29
- **Branch:** `claude/campo-com-botao`
- **Documentação:** Campos › Campo com botão (`campos#campo-com-botao`) e Botões › Botão suave (`buttons#botao-suave`)

## Motivo
O bloco "Em breve" da página inicial do site (`#notify-form`, `src/em-breve.css` e `src/em-breve.ts` do repositório do site) tinha a captura de e-mail feita à mão: cápsula branca, campo e botão que não seguiam o Input e o Button do DS, e o botão rosa clarinho #F9DADA com texto #CC4545 (3,6:1, abaixo de 4,5:1). A dona do produto escolheu manter o visual (cápsula e rosa clarinho) com o texto mais escuro, como variante nova do botão. Corrigido junto: faltava o mapeamento `--color-success-foreground` neste DS (o texto do BotaoDeEnvio no sucesso herdava a cor da página, 3,8:1) e o `--success-foreground` do escuro era branco sobre #22C55E (2,3:1): passa a grafite 900 (7,6:1), como o FindLook já fazia.

## Nome
`CampoComBotao`: segue a família `Campo*` do DS (CampoDeEmail, CampoDeBusca, CampoCopiavel) e descreve a peça, não um uso só. Serve para qualquer campo único com uma ação (inscrição, aviso, cupom); o padrão é e-mail (`tipo="email"`). "InscricaoPorEmail" amarraria a peça a um uso.

## API
`rotulo` (lido pelos leitores de tela), `placeholder`, `textoDoBotao`, `icone`, `variante` (padrão `"suave"`; `"default"` quando é a ação principal da página), `estado` (`"ocioso" | "enviando" | "sucesso" | "erro"`), `ajuda`, `mensagens` (`enviando`, `sucesso`, `invalido`, `erro`), `erro` + `campoInvalido` (erro vindo do servidor), `valor`/`onValorChange` ou `valorInicial`, `tipo`, `nome`, `autoComplete`, `idDoCampo`, `validar`, `onEnviar(valor)`, `onVoltar`, `voltarApos` (padrão 4000 ms), `className` (bloco de fora); as outras props vão para o `<form>`.

## Desenho
Cápsula: `--card` a 95% com desfoque, `--shadow-md` (o token mais perto da sombra do modelo aprovado; o `--shadow-suave` some sobre o fundo cinza), 8 px de respiro e 8 px entre as peças; hover `--shadow-lg`. Celular: cantos de 16 px, campo com a borda do DS (44 px) e botão na largura inteira. A partir de 640 px: pílula, campo sem borda (40 px; 44 px em tela de dedo) e botão à direita; anel de foco e borda de erro passam para a cápsula. Botão: o `BotaoDeEnvio` (pílula de 44 px). Mensagens 12 px abaixo da cápsula, alinhadas à borda do campo (celular) ou ao texto do campo (computador).

## Botão suave
Fundo `--primary-muted`, texto `--primary-text`, sem borda; hover `color-mix(in srgb, var(--primary) 8%, var(--primary-muted))`. No React, classes do Tailwind com esses tokens (as regras de desabilitado, foco e carregando do Button continuam valendo); no HTML puro, `.ds-botao-suave`. Uso: ação de importância secundária que ainda pede cor; nunca a ação principal da página.

## Estados
Ocioso; enviando (cor do botão a 80%, giro, "Enviando…", campo só de leitura); sucesso (verde `--success` com check, "Obrigado! Até breve!", campo vazio, volta depois de `voltarApos`); erro (mensagem embaixo, botão volta ao texto de sempre); e-mail inválido (conferido antes do `onEnviar`: mensagem, `aria-invalid`, borda de erro, foco no campo; some ao digitar). O `aria-invalid` fica só no e-mail inválido (ou `campoInvalido`): uma falha de envio não é culpa do campo.

## Acessibilidade
`<label>` escondido ligado ao campo; mensagens numa região `aria-live="polite"` ligada por `aria-describedby`; o botão anuncia "Enviando…" e o sucesso; erro com ícone e texto, nunca só a cor; botão de 44 px; campo de 44 px no celular com texto de 16 px; "menos movimento" sem giro nem entrada.
Contraste medido: suave claro 5,1:1 (#B82828 sobre #FAE4E4), hover 4,6:1; escuro 5,8:1 (#E88080 sobre o rosa a 15% no card), hover 5,3:1; carregando a 80%: 3,8:1 e 4,2:1 (estado ocupado, regra de todo botão carregando); sucesso: branco sobre #388459 4,6:1, escuro grafite sobre #22C55E 7,6:1; borda de erro da cápsula #B82828 6,2:1 no branco.

## Testes (29/11/2026)
- `pnpm build` sem erro; `node scripts/gerar-catalogo.mjs --check` em dia; `node scripts/comparar-ds.mjs <outro DS> --ignorar scripts/comparar-ds-marca.json`: saída 0, 106 arquivos de ui/ iguais (button.tsx e campo-com-botao.tsx inclusive).
- `todas-paginas.js` e `quebras-paginas.js`: 30 páginas sem erro, sem página vazia e sem rolagem lateral. `cab-check.cjs`: cabeçalho sem rolagem lateral de 320 a 1280 px (só as sobreposições esperadas do botão deslizante dos alternadores).
- `campo-teste.cjs` (Playwright): axe sem violações em `#campo-com-botao` e `#botao-suave` a 390 e 1280 px, claro e escuro; alturas (campo 44/40 px, botão 44 px, texto 16 px); cápsula (16 px e coluna no celular, pílula em linha no computador); Tab chega ao campo e depois ao botão; Enter com e-mail inválido mostra o erro, `aria-invalid="true"`, `aria-live` e foco no campo; digitar limpa; Enter envia (ocupado, "Enviando…"), sucesso verde com o campo vazio, volta ao ocioso; falha simulada mostra o erro; 320 px sem rolagem lateral; "menos movimento" sem giro.
- `campo-html-puro.cjs`: o HTML de `htmlDoCampoComBotao` com as classes do theme.css nos quatro estados, a 390 e 1280 px (mesmas medidas e cores do React).

## Capturas
Pasta de trabalho `campo/`: `dm-estado-*-390.png` e `-1280.png`, `dm-ao-vivo-*`, `dm-botao-suave-{390,1280}-{claro,escuro}.png`, `dm-html-puro-*.png` e `visao-dm.png`.
