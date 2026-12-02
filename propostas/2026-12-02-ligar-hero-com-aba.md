# Hero com a aba em HTML puro (ligarHeroComAba)

- **Status:** proposta
- **Componente:** `ligarHeroComAba` em `src/app/components/ui/ligar-hero-com-aba.ts` (usado também pelo `HeroComAba` de `ui/hero-com-aba.tsx`)
- **Data:** 2026-12-02 (atualizada em 2026-12-09, sobre o main `a4275e6`)
- **Branch:** `componente/ligar-hero-com-aba`
- **Documentação:** Estrutura de página › Hero (`hero`), parte Especificações e tokens ("Páginas de HTML puro") e Visão geral

## Motivo
O hero com a aba Saiba mais já existe no DS como componente React (`HeroComAba`) e como classes de CSS puro (`.ds-hero-com-aba`, `.ds-hero-com-aba-tampa`, `.ds-aba-saiba-mais`). O comportamento, porém, só existia dentro do componente React: a medida da dobra, os dois estados do cartão no celular e no tablet (na dobra ou grudado abaixo do cabeçalho), o toque, a roda do mouse, as teclas e a rolagem suave da aba no computador. Uma página escrita em HTML puro precisava refazer esse comportamento por conta própria, e foi isso que gerou diferença entre o DS e as páginas.

`ligarHeroComAba()` é a mesma lógica, em uma função que liga as classes de CSS puro, no padrão das outras funções "ligar" do DS (`ligarCarrosselDeDepoimentos`, `ligarLuzDoCursor`). O `HeroComAba` passa a chamar essa função, então o comportamento é um só para as duas formas de uso.

## Tela de origem
Pedido da dona do produto (02/12/2026): conferir se a animação do hero com a aba que entrou no DS corresponde à das landing pages do site e, se for diferente, alinhar e mandar vídeos. As três landing pages em HTML puro do site (página inicial, Projeto Piloto e Rede de Parceiros) tinham uma cópia própria do hero, com rolagem contínua no celular; o DS tem os dois estados. Com esta função, elas passam a usar o hero do DS pela sincronização.

## API
```ts
ligarHeroComAba(raiz?: ParentNode | HTMLElement, opcoes?: {
  raiz?: HTMLElement | null;          // caixa com rolagem própria (demonstrações); sem ela, a janela
  alvo?: string;                      // "#id" da seção seguinte; sem ele, o elemento logo depois do hero
  deslocamento?: number | "auto";     // altura do cabeçalho fixo (padrão "auto")
  topo?: number | "auto";             // o que fica acima do hero na primeira tela (padrão "auto")
  ligarAba?: boolean;                 // liga a rolagem suave da aba do computador (padrão sim)
  aoMudar?: (aberto: boolean) => void;
}): () => void                        // desliga tudo
```
Exemplo:
```html
<section class="ds-hero-com-aba" data-tela-cheia data-sobe>…<a class="ds-aba-saiba-mais" href="#sobre">Saiba mais…</a></section>
<div class="ds-hero-com-aba-tampa" data-sobe><button class="ds-aba-saiba-mais" type="button" aria-expanded="false" aria-controls="sobre">Saiba mais…</button></div>
<section id="sobre">…</section>
<script type="module">
  import { ligarHeroComAba } from "./ui/ligar-hero-com-aba";
  ligarHeroComAba(document.querySelector(".ds-hero-com-aba"));
</script>
```
Também exporta `alturaDoCabecalhoDoSite` e `secaoDeDestino`, que o componente React usa.

## Variações e estados
As mesmas do `HeroComAba` (nada novo de visual): computador com a aba que leva à seção seguinte com rolagem suave; celular e tablet com o cartão na dobra (aba Saiba mais ↓, `aria-expanded="false"`) ou grudado 8 px abaixo do cabeçalho (Saiba mais ↑, `aria-expanded="true"`, `data-aberto` na tampa e `data-colada` no hero); passagem num movimento só (`--duration-xslow`, `--ease-in-out`); espiada opcional (`data-espiada`). Marca o hero com `data-ligado="sim"` para não ligar duas vezes.

## Acessibilidade
Igual ao componente: no celular, a aba é um botão com `aria-expanded` e `aria-controls`; ao abrir, o foco vai para a seção do cartão e, ao fechar, volta para a aba; setas, Page Up, Page Down, espaço e Home fazem as mesmas passagens; com "menos movimento", as passagens são instantâneas. No computador, a aba é um link de verdade e funciona sem JavaScript.

## Testes
- `pnpm build` e `pnpm catalogo:check` sem erros (catálogo em dia).
- Página Hero no navegador (1280 px): os 5 exemplos ligados (`data-ligado="sim"`); a aba do exemplo de celular alterna aberto e fechado a cada toque (true → false → true → false → true), igual ao DS no ar; nenhum erro no console.
- No site, as três landing pages em HTML puro com a função, no computador (1280 × 900) e no celular (390 × 844): vídeos com a animação ligada, antes (no ar) e depois.

## Capturas
Vídeos e capturas do antes e depois nas páginas do site, entregues junto da sincronização (computador e celular).
