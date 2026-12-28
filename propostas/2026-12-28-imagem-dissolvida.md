# Imagem dissolvida

- **Status:** proposta
- **Componente:** `ImagemDissolvida` em `src/app/components/ui/imagem-dissolvida.tsx`
- **Data:** 2026-12-28
- **Branch:** `componente/imagem-dissolvida`
- **Documentação:** Seções do site › Imagem dissolvida (`secoes-site#secoes-imagem-dissolvida`)

## Motivo
No hero de uma página de cases, uma foto recortada (uma pessoa de costas, sentada à mesa) fica apoiada na base do painel. A dona do produto pediu que os pés da mesa e a base da cadeira se integrassem ao fundo do hero, sem o corte reto. Nenhuma peça do DS fazia isso: o efeito tinha sido feito com uma classe solta na página. Ela escolheu propor o efeito no DS.

## Tela de origem
Site, página de cases (prévia), hero: a foto da mesa à direita.

## API
- `ImagemDissolvida` recebe as props de uma `img`, mais:
  - `borda`: `"base"` (padrão), `"topo"`, `"esquerda"` ou `"direita"`;
  - `intensidade`: `"leve"` (os últimos 15%), `"media"` (padrão, 30%) ou `"forte"` (50%).

```tsx
<ImagemDissolvida src="/mesa.webp" alt="Pessoa trabalhando no computador" width={1515} height={979} />
```

## Variações e estados
- Quatro bordas e três intensidades.
- **Fundo:** a imagem fica transparente na borda, não pinta uma cor por cima, então funciona sobre qualquer fundo e nos dois temas.
- **Estados:** sem estados de interação.

## Acessibilidade
- O texto alternativo segue as regras de imagem: obrigatório quando a imagem informa algo, vazio quando é decoração.
- Sem movimento.
- Não use sobre texto: a máscara age só na imagem.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check`.
- Seções do site › Imagem dissolvida aberta em 1440 e 390 px, sem rolagem para os lados e sem erros no console.

## Capturas
Entregues à dona do produto na conversa (computador e celular).
