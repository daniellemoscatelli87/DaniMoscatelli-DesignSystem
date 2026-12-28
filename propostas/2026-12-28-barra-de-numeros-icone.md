# Barra de números com ícone

- **Status:** proposta
- **Componente:** `BarraDeNumeros` em `src/app/components/ui/barra-de-numeros.tsx` (nova opção `icone` em cada número)
- **Data:** 2026-12-28
- **Branch:** `componente/barra-de-numeros-icone`
- **Documentação:** Seções do site › Números e cards de navegação (`secoes-site#secoes-numeros`)

## Motivo
O hero de uma página de cases mostra três números ("20 anos", "+15 segmentos", "+10 tipos de projetos"), cada um com um ícone. A BarraDeNumeros é a peça certa para números de uma seção, mas não tinha ícone. O CardIndicador tem ícone, mas é de painel (com variação e gráfico). A dona do produto escolheu propor o ícone na BarraDeNumeros em vez de adaptar a página.

## Tela de origem
Site, página de cases (prévia), hero: os três números embaixo da foto.

## API
- `NumeroDaBarra` ganha `icone?: React.ReactNode` (um ícone de linha, Lucide).
- O ícone aparece acima do número, numa base cinza: `IconeComBase` informativo, tamanho `sm` (32 px).
- Use em todos os números ou em nenhum, para a faixa ficar alinhada.

```tsx
<BarraDeNumeros itens={[
  { valor: "15+", rotulo: "anos de experiência", icone: <Briefcase /> },
  { valor: "35", rotulo: "recomendações", icone: <MessageCircle /> },
  { valor: "8", rotulo: "segmentos", icone: <LayoutGrid /> },
]} />
```

## Variações e estados
- Sem ícone (padrão, igual a antes) e com ícone.
- Alinhada à esquerda (padrão) ou ao centro (`centralizar`): o ícone segue o alinhamento.
- Sem estados de interação (a barra não é clicável). Temas claro e escuro pelos tokens da base cinza.

## Acessibilidade
- O ícone é decorativo (`aria-hidden`, já no IconeComBase): o leitor de tela lê só o número e o rótulo.
- A base cinza segue a regra do DS: rosa só para ícone clicável; informativo usa a base cinza.
- Contraste do número e do rótulo sem mudança.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check`.
- Seções do site › Números e cards de navegação aberta em 1440 e 390 px, sem rolagem para os lados e sem erros no console.

## Capturas
Entregues à dona do produto na conversa (computador e celular).
