# Cartão flutuante com ilustração, vidro transparente e mini ilustrações

- **Status:** proposta
- **Componente:** `CartaoFlutuante` em `src/app/components/ui/cartao-flutuante.tsx` (nova opção `ilustracao`) e `MiniIlustracao` em `src/app/components/ui/mini-ilustracao.tsx` (novo)
- **Data:** 2026-12-28
- **Branch:** `componente/cartao-flutuante-ilustracao`
- **Documentação:** Seções do site › Cartão flutuante e luzes difusas (`secoes-site#secoes-flutuantes`)

## Motivo
No hero de uma página de cases, três cartões flutuam em volta da foto, e cada um precisa mostrar a sua ideia num pequeno desenho:
- escolher o problema certo e chegar ao valor;
- a visão do sistema inteiro do serviço (jornada, canais, pessoas, operação e bastidores);
- etapas aceleradas (pesquisa, síntese, ideias, protótipo e validação).

O CartaoFlutuante só tinha ícone, título e estado. Não havia peça de ilustração para dentro de um cartão: o IconeIlustrado é um ícone grande, não uma cena. A dona do produto escolheu propor a variação no DS em vez de manter uma versão feita só para a página.

## Tela de origem
Site, página de cases (prévia), hero: os três cartões em volta da foto.

## API
- `CartaoFlutuante` ganha `ilustracao?: React.ReactNode`. Com ela, o cartão fica com 256 px de largura, o ícone em 32 px e o título na primeira linha. A ilustração fica embaixo, na largura toda.
- `MiniIlustracao({ tipo, selo?, className? })`:
  - `tipo`: `"alvo"`, `"jornada"` ou `"etapas"`;
  - `selo`: só em `etapas`, um rótulo curto antes da barra de avanço.
- `CartaoFlutuante` ganha também `vidro?: "padrao" | "transparente"`, com padrão `"padrao"`:
  - `"padrao"`: o fundo do card a 90% e desfoque médio, como antes;
  - `"transparente"`: o fundo a 70%, desfoque maior, saturação de 150% e borda clara.

  Pedido da dona do produto (28/12/2026): o vidro das tags de uma página de parceiros, feitas à mão só para ela, deixava ver mais da foto. Essa versão passa a ser uma variação do DS. Use `"transparente"` só com o cartão por cima da foto.

```tsx
<CartaoFlutuante icone={<Target />} titulo="Estratégia de Produto" ilustracao={<MiniIlustracao tipo="alvo" />} />
<CartaoFlutuante icone={<Workflow />} titulo="Service Design" ilustracao={<MiniIlustracao tipo="jornada" />} />
<CartaoFlutuante icone={<Sparkles />} titulo="AI-Augmented Design" ilustracao={<MiniIlustracao tipo="etapas" selo="IA" />} />
```

## Variações e estados
- **Alvo:** três opções, uma escolhida (rosa de selecionado), com uma seta tracejada até um alvo.
- **Jornada:** uma pessoa e quatro etapas. Abaixo da linha pontilhada, a operação e os bastidores, ligados a cada etapa.
- **Etapas:** cinco ícones numa linha que vai do claro à cor da marca, com a última etapa concluída e uma barra de avanço. O selo é opcional.
- **Vidro:** padrão ou transparente, nos dois tipos de cartão (com e sem ilustração).
- **Estados:** sem estados de interação, porque o cartão é decorativo. Ele flutua como o CartaoFlutuante e fica parado com "menos movimento".
- **Cores:** só tokens (`primary`, `primary-suave`, `border`, `muted`, `muted-foreground`, `foreground`, `background`, `card`).

## Acessibilidade
- O cartão (`decorativo`, padrão) e a ilustração são `aria-hidden`: o texto da página diz o que importa.
- Sem movimento próprio na ilustração. A flutuação do cartão para com "menos movimento".
- No celular, a página decide se mostra os cartões, porque eles cobrem a foto.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check`.
- Seções do site › Cartão flutuante e luzes difusas aberta em 1440 e 390 px, sem rolagem para os lados e sem erros no console.

## Capturas
Entregues à dona do produto na conversa (computador e celular).
