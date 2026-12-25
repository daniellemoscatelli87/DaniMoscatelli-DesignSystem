# Ícone ilustrado

- **Status:** proposta
- **Componente:** `IconeIlustrado` em `src/app/components/ui/icone-ilustrado.tsx`
- **Data:** 2026-12-13
- **Branch:** `componente/sobreposicoes`
- **Documentação:** Ícones › Ícone ilustrado (`icons#icone-ilustrado`)

## Motivo
A revisão de 13/12/2026 (item C) pediu, para a janela de detalhes do pedido, uma ilustração ao lado do título: uma caixa com um selo de check, sobre uma forma de cor suave e com brilhos. Nenhuma peça do catálogo fazia isso: o `IconeComBase` é pequeno (32 a 44 px) e serve para identificar itens, e as ilustrações da marca são imagens fixas, não montadas a partir de um ícone. Para não desenhar à mão na página de demonstração, a peça nasceu como componente.

## Tela de origem
Janelas e folhas › exemplo "Detalhes do item" (Pedido 1042), a partir do print 01 da revisão.

## API
- `icone` (obrigatório): um ícone de linha (Lucide), desenhado em 64 px (`md`) ou 48 px (`sm`) com traço 1,5 na cor `--primary-text`.
- `selo` (opcional): ícone pequeno num círculo da cor da marca, no canto inferior direito.
- `brilhos` (padrão `true`): três traços de brilho no canto superior esquerdo.
- `tamanho`: `md` (padrão, 128 × 88 px) ou `sm` (96 × 64 px).
- `className`.

```tsx
<SobreposicaoCabecalho
  titulo="Pedido 1042"
  ilustracao={<IconeIlustrado icone={<Package />} selo={<Check />} />}
/>
```

## Variações e estados
- Com selo, sem selo, sem brilhos; tamanhos `md` e `sm`. Tema claro e escuro pelos tokens (`--primary-muted`, `--primary-text`, `--primary`, `--card`).
- É decorativo: não tem estados de interação.
- No cabeçalho da janela, some suavemente quando o cabeçalho encolhe ao rolar.

## Acessibilidade
- `aria-hidden`: o assunto já está no título; leitores de tela não leem a ilustração.
- Entrada com zoom curto (token de movimento lento, curva com retorno) e o selo um instante depois; com "menos movimento", aparece parado.
- Não carrega informação só pela cor.

## Testes
- `pnpm build` e `pnpm catalogo:check` sem erros.
- Janela do pedido aberta no navegador em 390, 768 e 1280 px: sem rolagem horizontal e sem erros no console. Página Ícones › Ícone ilustrado conferida nos mesmos tamanhos.

## Capturas
- `C-pedido-1042-390.png`, `C-pedido-1042-768.png`, `C-pedido-1042-1280.png` (pasta de capturas da revisão de 13/12/2026).
