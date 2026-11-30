# Pilares no modelo do site (só no DS Dani Moscatelli)

- **Status:** decisão da dona do produto (30/11/2026): "no site ainda é diferente e eu quero que o modelo siga o do site que tem animação"; e, no mesmo dia: "Eu queria que o ícone ficasse dentro de um círculo que só tem contorno... aí quando a animação passa o círculo fica com fundo rosa, depois volta a ficar só o contorno". Publicação com o "sim" dela.
- **Componente:** `ListaDePilares` em `src/app/components/ui/lista-de-pilares.tsx` (refeito)
- **Classes:** `.ds-pilares` (+ `--compacto`, `--sem-linha`, `--parado`, `__lista`, `__passo`, `__icone`, `__titulo`, `__texto`, `__ligacao`, `__feixe`, `__no`), no bloco `@ds-css-puro:lista-de-pilares` do `theme.css` (só neste DS: o FindLook não tem a ListaDePilares; bloco à parte, para o bloco comum aos dois DS continuar igual)
- **Documentação:** Seções do site › Pilares (`secoes-site#secoes-pilares`)
- **Branch:** `claude/pilares-site` (em cima de `claude/pilares-excecao`)

## Motivo
O componente do DS era diferente dos passos "Como funciona a parceria" do Projeto Piloto do site, que têm a luz percorrendo a linha entre os passos. A dona do produto quer o modelo do site, com a animação, e o ícone num círculo só com contorno que acende quando a luz passa.

## Tela de origem
https://danimoscatelli.com.br/projeto-piloto/ (`ol.pz-passos`, `src/projeto-piloto.css`). A página original passa a usar as classes `.ds-pilares`.

## Medidas (tiradas do site no ar com o navegador, 390/768/1024/1280 px)
- Pontos: um embaixo do outro abaixo de 45rem (720 px de bloco = tela de 768 px no site); lado a lado de 45rem a 60rem; maior a partir de 60rem (960 px de bloco = tela de 1024 px). A largura é a do bloco (contêiner), não a da tela.
- Colunas: passos 1fr e ligações 0,5fr (mín. 24 px); a partir de 60rem, 1,5fr e 0,8fr (mín. 60 px). Lista até 64rem (72rem a partir de 60rem).
- Círculo de 64 px, contorno de 2 px, ícone de 32 px (traço 1,75). Compacto: 56 px e 28 px.
- Título: 16 px/1,3 (empilhado), 19 px/1,25 (lado a lado), 24 px/1,25 (`--text-h3`), negrito, −0,02em; 24 px acima e 12 px abaixo.
- Frase: 15 px/1,6 até 18rem; 16 px (`--text-body`) até 20rem a partir de 60rem; `--graphite-500`.
- Ligação: linha de 2 px em `--primary` a 30%, passando 8 px de cada lado; no celular, 56 px de altura com 24 px em cima e embaixo. Nó de 14 px, fundo `--card`, contorno de 2 px `--primary`.
- Luz: 55% da linha, degradê transparente → `--crimson-200` → `--primary` → transparente; volta de 2,8 s, cubic-bezier(0.33, 0.1, 0.25, 1), atravessa em 62% da volta; 2ª ligação 1,1 s depois. Nó pulsa (anel de 6 px a 18%) em 32% da volta.
- Círculo aceso: `--primary-muted` em 0,3 s, fica 0,4 s e apaga em 0,4 s. Passo 1 a −0,3 s (cheio quando a luz sai dele), passo 2 a 0,75 s (quando a luz da 1ª ligação chega), passo 3 a 1,85 s.
- Medidas sem token ficam em variáveis do bloco (`--ds-pilares-*`): 15 px e 19 px de texto, 64/56 px do círculo, 56 px da linha vertical, 2,8 s da volta.

## API
`pilares` ({icone, titulo (aceita `<br />`), texto}[]), `rotulo`, `ordenada` (true), `linha` (true), `animar` (true, novo), `tamanho` ("padrao" | "compacto", novo), `nivel`, `className`. Compatível com a API anterior (`titulo` passa de string para ReactNode).

## Acessibilidade
`<ol role="list">` com nome; títulos de verdade; ícones e ligações `aria-hidden`. Contraste: contorno e ícone 4,66:1 no branco e 3,84:1 no rosa aceso; título 17,4:1 e frase 7,45:1 no branco. "Menos movimento": nada se move e os círculos ficam só com o contorno.

## Testes e capturas
Ver o relatório da entrega (30/11/2026). Capturas na pasta de trabalho `pilares-site/` (lado a lado e quadros da animação, antes × depois, 390 e 1280 px).
