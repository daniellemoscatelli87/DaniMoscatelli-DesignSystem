# Campo de CEP que preenche o endereço

- **Status:** em revisão
- **Componente:** `CampoDeCep`, `buscaNoViaCep`, `mascaraCep`, `cepCompleto` em `src/app/components/ui/campo-de-cep.tsx`
- **Data:** 2026-12-12
- **Branch:** `componente/campos-de-formulario`
- **Documentação:** Campos › CEP que preenche o endereço (`campos#campos-cep`)

## Motivo
Card de formulários do quadro de 12/12/2026 (item 7): quando o formulário tem CEP, o endereço, a cidade e a UF devem se preencher pelo CEP; ao lado do CEP, um botão link "Não sei meu CEP" abre a busca dos Correios em nova aba. O DS não tinha campo de CEP.

## Tela de origem
Formulários com endereço (cadastro com endereço da empresa, entrega).

## API
- `valor`, `onValorChange` (máscara 00000-000), `buscar(cep, sinal)` (obrigatório: quem busca é o produto; `buscaNoViaCep()` é a busca pronta, gratuita e sem chave), `onEndereco({ cep, logradouro, bairro, cidade, uf })`, `linkDaBusca` (padrão: busca de CEP dos Correios), `textos`, e as props do `Campo` (`rotulo` padrão "CEP", `ajuda`, `erro`, `obrigatorio`, `inteiro`…).

```tsx
<CampoDeCep valor={cep} onValorChange={setCep} buscar={buscaNoViaCep()}
  onEndereco={e => { setRua(e.logradouro); setBairro(e.bairro); setUf(e.uf); setCidade(e.cidade); }} />
<CampoEstadoCidade uf={uf} cidade={cidade} onChange={(uf, cidade) => …} />
```

## Variações e estados
Vazio; procurando (girando dentro do campo e "Procurando o endereço…"); encontrado (check dentro do campo e "Endereço preenchido pelo CEP. Confira o número e o complemento."); não encontrado e falha (erro embaixo, dizendo o que fazer); incompleto ao sair do campo. Os campos preenchidos continuam editáveis.

## Acessibilidade
Rótulo visível; teclado numérico; `autoComplete="postal-code"`; estados anunciados em `aria-live`; o espaço do ícone fica sempre no campo, para o campo não ser recriado e o foco não sair dele quando a busca começa. Link com ícone de link externo e "(abre em nova aba)" para leitores de tela; 44 px de altura no toque. Erros com ícone e texto. Giro sem animação com "menos movimento".

## Testes
- `pnpm build` sem erros; `pnpm catalogo:check` ok.
- Playwright a 390, 768 e 1280 px: link na mesma linha do CEP, endereço certo, `target="_blank"` e `rel="noopener noreferrer"`; ao digitar 8 números, o foco continua no campo, aparece "Procurando…", depois endereço, bairro, UF e cidade preenchidos e a mensagem de encontrado; 00000-000 mostra "Não encontramos esse CEP…"; nenhum erro no console.

## Capturas
`390/768/1280-campos-cep-preenchido.png` e `390-campos-cep-nao-encontrado.png` (entregues no card de formulários do quadro).
