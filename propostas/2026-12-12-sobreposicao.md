# Sobreposição (Janelas e folhas)

- **Status:** em revisão
- **Componente:** `Sobreposicao` e partes em `src/app/components/ui/sobreposicao.tsx`
- **Data:** 2026-12-12
- **Branch:** `componente/sobreposicoes`
- **Documentação:** Janelas e folhas (`sobreposicoes#sobreposicoes-visao-geral`)

## Motivo
O DS tinha só o painel lateral (SidePanel) e o Dialog curto. Faltavam a janela grande no centro, a tela cheia e a folha inferior, com a mesma anatomia, a troca de modelo pela tela e um cabeçalho que encolhe ao rolar. O card de sobreposições do quadro pede os quatro modelos (janela grande/extra grande, tela cheia, painel lateral e folha inferior), com casos de uso, anatomia, estados, comportamento, acessibilidade, comparativo e exemplos interativos.

## Tela de origem
Cadastro em etapas aberto numa janela: no computador, janela grande no centro (como o cadastro que já está no ar); no celular, painel lateral na tela inteira. Pedidos da dona do produto de 12/12/2026: cabeçalho com etiqueta, título, progresso e aviso de obrigatórios; título e etiqueta menores no celular (etiqueta tamanho P); cabeçalho mais baixo; ao rolar, o cabeçalho encolhe e fica só a barra de progresso com o nome da etapa; o mesmo comportamento no SidePanel.

## API
- `Sobreposicao`: `open`, `defaultOpen`, `onOpenChange`, `confirmarAoFechar`, `textosDaConfirmacao`, `bloquearFechamento`.
- `SobreposicaoGatilho`, `SobreposicaoFechar` (`asChild`).
- `SobreposicaoConteudo`: `modelo` ("grande" padrão, "extra-grande", "tela-cheia", "lateral", "inferior"), `modeloNoCelular` (abaixo de 1024 px), `alturaFixa`, `lado`, `larguraDoLateral` ("md", "lg"), `rotuloFechar`.
- `SobreposicaoCabecalho`: `estado` (um `ChipDeEstado` acima do título, que sai ao rolar), `titulo`, `descricao`, `compactarAoRolar` (padrão `true`), `children` (conteúdo extra). `etiqueta` fica obsoleta e é ignorada: janela não tem etiqueta.
- `SobreposicaoRecolhivel`, `SobreposicaoCorpo`, `SobreposicaoAcoes`, `SobreposicaoRodape`, `useSobreposicaoCompacta()`.
- Cadastro em etapas: `ProgressoDoCadastro`, `AvisoDeObrigatorios`, `MolduraDoCadastro dentroDeJanela`.
- SidePanel: mesma API de antes, desenhado pela Sobreposição (modelo lateral); `SidePanelHeader` ganha `compactOnScroll` e `children`; `eyebrow` fica obsoleto e é ignorado; `SidePanelActions` usa a barra de ações da Sobreposição.
- `ligarFaixasDaJanela(corpo)` (`ui/ligar-faixas-da-janela.ts`, sem React): as faixas do cabeçalho e das ações só aparecem quando há conteúdo passando por baixo. A Sobreposição já usa; as páginas em HTML puro chamam a função no corpo da janela.
- Etiqueta com marcador: tamanhos `p` (24 px), `m` (28 px), `g` (32 px), `auto` e `auto-p`.

```tsx
<Sobreposicao open={aberto} onOpenChange={setAberto} confirmarAoFechar={preenchido}>
  <SobreposicaoConteudo modelo="grande" alturaFixa modeloNoCelular="lateral" rotuloFechar="Fechar cadastro">
    <SobreposicaoCabecalho titulo="Quero ser parceiro">
      <ProgressoDoCadastro etapas={etapas} atual={atual} />
      <SobreposicaoRecolhivel><AvisoDeObrigatorios /></SobreposicaoRecolhivel>
    </SobreposicaoCabecalho>
    <SobreposicaoCorpo className="px-0 sm:px-0">
      <MolduraDoCadastro dentroDeJanela etapas={etapas} atual={atual}>…</MolduraDoCadastro>
    </SobreposicaoCorpo>
  </SobreposicaoConteudo>
</Sobreposicao>
```

## Variações e estados
Quatro modelos estruturais (a janela grande tem a versão extra grande, de 1200 px). A altura acompanha o conteúdo até 90% da tela; só o cadastro em etapas tem altura fixa (`alturaFixa`). Ações: secundário à esquerda e principal à direita, lado a lado também no celular, rótulos de até duas palavras. Tabela responsiva dos cinco modelos (celular, tablet e computador) na documentação. Estados documentados: carregando, vazio, erro, validação, processando (fechar bloqueado) e sucesso; confirmação ao fechar com dados preenchidos. Cabeçalho cheio e encolhido. Temas claro e escuro pelos tokens.

## Acessibilidade
Radix Dialog: `role="dialog"`, `aria-modal`, título e descrição ligados; foco preso dentro e devolvido a quem abriu; Esc, clique fora e X fecham (respeitando a confirmação e o bloqueio); rolagem da página travada. Partes escondidas do cabeçalho encolhido ficam com `aria-hidden`. Barra de progresso com nome acessível ("Etapa X de N: nome"). X com nome próprio (`rotuloFechar`) e alvo de 36 px. A alça da folha inferior é só visual; o X e o Esc continuam fechando. Com "menos movimento", a caixa aparece sem deslizar e o cabeçalho encolhe sem animação.

## Testes
- `pnpm build` sem erros; `pnpm catalogo:check` ok.
- Checagem de tipos dos arquivos novos e alterados: sem erros.
- Navegador (Playwright), 390 px e 1280 px: cadastro aberto, erros de validação, confirmação ao fechar, detalhes (folha inferior no celular), análise (tela cheia no celular), edição no painel, configurações na folha inferior, anatomia e variações. Nenhum erro no console.
- Cabeçalho encolhido: com conteúdo para rolar, encolhe e fica estável (sem piscar) e volta no topo; com pouco conteúdo, não encolhe.
- Painel de contato existente (SidePanel) conferido no celular e no computador.

## Capturas
Entregues no card de sobreposições do quadro.

## Revisão de 12/12/2026 (pedidos da dona do produto, itens 2 a 5)
- Faixas (degradê e desfoque) do cabeçalho e das ações só com rolagem e conteúdo passando por baixo; cor mais clara (#F6F8FA, do cinza claro ao branco).
- Cabeçalho encolhe ao rolar: saem o texto de apoio e o estado; o título fica menor (movimento pelos tokens, sem animação com "menos movimento").
- Sem etiqueta dentro de janelas; o estado do item (por exemplo, "Entregue") vai acima do título.
- Rodapé: secundário à esquerda, principal à direita, nunca um embaixo do outro; confirmação "Sair" e "Continuar", com título e texto à esquerda.
- Pedido 1042: sem a faixa branca no topo da folha inferior; Fechar e Editar; "Comprovante" como botão link com ícone em duas variações (barra de ferramentas no cabeçalho e fim do conteúdo), para a dona do produto escolher.
- Testes: Playwright a 390, 768 e 1280 px nos cinco modelos (faixa ausente sem rolagem e presente com rolagem, título encolhido, botões lado a lado com o secundário à esquerda, sem rolagem horizontal, sem erro no console). Capturas no card do quadro.
