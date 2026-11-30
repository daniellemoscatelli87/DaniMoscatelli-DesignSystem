# Sincronia com a publicação conjunta do FindLook (30/11/2026)

## O que é
A publicação conjunta do FindLook Design System (PR #24, publicada pela dona do produto em 30/11/2026) trouxe peças novas
e props novas em arquivos que existem nos dois design systems. Para as peças em comum continuarem iguais nos dois DS
(`scripts/comparar-ds.mjs` sem diferença), elas foram trazidas para cá.

## O que entra neste DS
- `ui/alerta-com-acao.tsx`: `destaque` (título maior e divisor) e a lista de condições (`itens`, `rotulosDosItens`).
- `ui/graficos-inteligencia.tsx`: `CardDeInsight`, `BlocoDoInsight` e `EtiquetaDeNatureza` (inteligência em duas camadas).
- `ui/painel-dados.tsx`: `CardDeResumo`, `CardDeNivel`, `CardDeInformacao`, `AnelDeProgresso` e `ListaDeCondicoes`;
  `CardIndicador` com `semValor` e `rodape`; `CardComCabecalho` com `cabecalho="destaque"`, `fundo="marca"`,
  `iconeGrande` e `rodape` (a ação vai na linha da ação, `AcoesDoCard`).

## Regra do ícone
Os tons seguem a regra de três estados (dona do produto, 28/11/2026): clicável com link ou clique; informativo quando
só informa; desabilitado quando indisponível. A regra de 25/11 que vinha com a publicação conjunta (neutro = desabilitado)
não vale mais.

## Pendente
Páginas de documentação próprias deste DS para as cinco peças novas do painel-dados e para o card de insight (no FindLook
elas estão em Produto › Abertura de desempenho e em Gráficos).
