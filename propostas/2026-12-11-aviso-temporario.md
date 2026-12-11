# Aviso temporário (toast) redesenhado

- **Status:** proposta
- **Componente:** `Toaster` em `src/app/components/ui/sonner.tsx` (com `toast` de "sonner")
- **Data:** 2026-12-11
- **Branch:** `componente/alerta`
- **Documentação:** Feedback › Aviso temporário (`feedback#toasts`)

## Motivo
Card do quadro "alerta-revisao" (rodadas 5 a 7 e ajustes de 11/12/2026). O aviso temporário passa a falar a mesma linguagem do alerta (cor por tipo) e ganha um desenho próprio para o computador e para o celular. A página de documentação mostrava "variantes de toast" desenhadas à mão, que não correspondiam ao componente; elas saíram e a página usa só o componente real.

## Tela de origem
Feedback › Toasts e o retorno de ações nos produtos (salvar, enviar, pagar).

## API
- Monte `<Toaster />` uma vez na raiz do app; `duration` (padrão 5000 ms).
- Chame `toast.success()`, `toast.error()`, `toast.warning()`, `toast.info()` ou `toast.loading()` de "sonner", com o título e, se precisar, `{ description }`.

```tsx
toast.error("Não foi possível salvar", { description: "Verifique a conexão." });
toast.success("Registro salvo com sucesso.");
```

## Variações e estados
- Computador e tablet (de 640 px em diante): faixa de ponta a ponta no topo, da altura do cabeçalho que ela cobre; ícone e texto centralizados; Fechar à direita; borda só embaixo e sombra leve; título e descrição numa frase só, em negrito, com um ponto entre eles; desce de cima e some subindo.
- Celular: barra no rodapé com 16 px de margem, cantos retos, borda discreta e sombra; título em negrito em cima e descrição em cinza embaixo; ícone alinhado com o título; sobe de baixo e some descendo.
- Escrita: no celular, no máximo duas linhas; título e descrição com até 30 caracteres cada, contando os espaços; título sem ponto final quando há descrição; o aviso não corta o texto.
- Tipos: sucesso verde, erro vermelho, aviso âmbar, informação azul; carregando no tom de informação, sem linha do tempo.
- Linha do tempo de 3 px na cor do tipo, da esquerda para a direita, parada com o mouse em cima; com "menos movimento", não aparece e o aviso só aparece e some.
- Fechar sempre presente: 32 px de desenho e 44 px de área de toque no celular.

## Acessibilidade
- O texto preenche cada linha até o fim e nunca é cortado.
- Menos movimento respeitado (sem deslizar, sem linha do tempo, ícone de carregando parado).
- **Ponto em aberto (contraste):** dentro do toaster, a biblioteca sonner (2.0.3) define as próprias variáveis `--success-text`, `--info-text`, `--warning-text` e `--error-text` em `[data-sonner-toaster][data-sonner-theme=light]`, e elas valem no lugar dos tokens do DS. Por isso o título e o ícone do aviso ficam com as cores da biblioteca. Medido no navegador (Playwright, build estático, tema claro, texto sobre o pixel do fundo do aviso): no computador, sucesso 3,8:1, erro 3,9:1, aviso 2,8:1, informação 4,0:1; no celular, títulos de 2,8:1 a 4,0:1 e descrições (em `--muted-foreground`) de cerca de 4,5:1 a 4,9:1. Os títulos ficam abaixo de 4,5:1 e precisa de correção no componente antes da publicação. A documentação não mostra números de contraste do aviso até lá.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check` em dia.
- Playwright no build estático, Feedback › Aviso temporário, em 1280 e 390 px: os botões do Experimente disparam avisos reais; no computador o aviso fica no topo (y = 0, 64 px de altura) com título e descrição numa linha; no celular fica no rodapé, com o título numa linha e a descrição em outra (erro e aviso, 68 px; sucesso só com título, 48 px). Sem erros no console e sem rolagem horizontal.
- Medição de contraste descrita acima.

## Capturas
Entregues no card "alerta-revisao" do quadro.
