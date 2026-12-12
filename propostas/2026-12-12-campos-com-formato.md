# Campos com formato próprio e espaço entre campos

- **Status:** em revisão
- **Componentes:** `CampoDeTelefone` (país), `CampoDeLinkedin`, `CampoDeSite`, `normalizarLinkedin`, `normalizarSite` em `src/app/components/ui/campo.tsx`; `CampoDeEmail` e `emailValido` em `ui/campo-de-email.tsx`; `CampoEstadoCidade` (UF) em `ui/campo-estado-cidade.tsx`; `PasswordConfirm` (lugar e caixa de dicas) em `ui/password-field.tsx`; tokens `--espaco-entre-campos` e `--espaco-entre-colunas-de-campos` em `src/styles/theme.css`
- **Data:** 2026-12-12
- **Branch:** `componente/campos-de-formulario`
- **Documentação:** Campos › Campo, e-mail, UF e cidade, máscaras (`campos#campos-campo`, com "Espaço entre campos"); Campos › Telefone, e-mail, LinkedIn e site (`campos#campos-formatos`); Formulários › Senha (`buttons#password`)

## Motivo
Card de formulários do quadro de 12/12/2026 (itens 7 e 8 da especificação): cada formulário tinha um espaço diferente entre campos; o telefone precisava de uma dica embaixo para lembrar o DDD; LinkedIn e site não tinham formato; o e-mail sugeria provedores pouco usados; o par estado e cidade usava o nome do estado e ficava empilhado em telas estreitas; no cadastro, a senha ficava sozinha numa coluna larga e a caixa de dicas era rosa, a cor de aviso.

## Tela de origem
Cadastro em etapas (dados de contato e de acesso) e os formulários de contato das demonstrações.

## API
- Tokens: `--espaco-entre-campos` (24 px; 32 px a partir de 1024 px) e `--espaco-entre-colunas-de-campos` (16 px; 24 px a partir de 1024 px). A `GradeDeCampos` usa os dois; fora dela, `gap-y-(--espaco-entre-campos)` ou `space-y-(--espaco-entre-campos)`.
- `CampoDeTelefone`: `pais` (padrão "+55", fixo dentro do campo, fora do valor); máscara (41) 99999-9999; exemplo dentro do campo.
- `CampoDeLinkedin`: prefixo fixo "linkedin.com/in/"; o valor é só o nome do perfil; colar o endereço inteiro funciona (`normalizarLinkedin`).
- `CampoDeSite`: prefixo fixo "https://"; o valor é o endereço sem o começo (`normalizarSite`).
- `CampoDeEmail`: provedores gmail.com, hotmail.com, outlook.com, yahoo.com.br e icloud.com (até 5 sugestões); `conferirFormato` (padrão true) mostra o erro de formato ao sair do campo; `emailValido(valor)`.
- `CampoEstadoCidade`: rótulo "UF", itens pelas siglas (leitores de tela ouvem sigla e nome), sempre lado a lado (UF em 120 px, cidade com o resto), cidade bloqueada até escolher a UF, com "Escolha a UF" dentro do próprio campo e sem dica embaixo.
- `PasswordConfirm`: com 31rem ou mais, Senha e Confirmar senha lado a lado, cada uma com a largura de uma coluna da grade (a mesma do Nome completo); dentro da `GradeDeCampos`, ocupa a linha inteira. Caixa "Para criar sua senha, use:" em cinza claro (`--muted`), sem borda.

```tsx
<GradeDeCampos>
  <Campo rotulo="Nome completo" … />
  <CampoDeEmail rotulo="E-mail" valor={email} onValorChange={setEmail} />
  <CampoDeTelefone rotulo="Telefone" valor={tel} onValorChange={setTel} />
  <CampoDeLinkedin rotulo="LinkedIn" opcional valor={perfil} onValorChange={setPerfil} />
  <PasswordConfirm senha={senha} confirmacao={conf} onSenhaChange={setSenha} onConfirmacaoChange={setConf} />
</GradeDeCampos>
```

## Variações e estados
Repouso, selecionado (borda grafite e fundo cinza claro), erro (só a borda vermelha, rótulo vermelho e mensagem embaixo) e desabilitado, como todo campo. E-mail: com sugestões, com erro de formato. UF e cidade: cidade bloqueada, carregando, liberada, falha ao carregar, erro de obrigatório nos dois.

## Acessibilidade
Prefixos lidos como descrição do campo (`aria-describedby`). Teclados certos no celular (`inputMode` tel, email, url). Sugestões de e-mail anunciadas numa região `aria-live` fora da pilha do campo. Erros com ícone e texto, nunca só a cor. Itens da UF com o nome do estado escondido para leitores de tela. Stepper com ícones no cadastro de parceiro (variante "icones" do DS).

## Testes
- `pnpm build` sem erros; `pnpm catalogo:check` ok.
- Playwright a 390, 768 e 1280 px: espaço entre campos (24/16 e 32/24), UF e cidade lado a lado com cidade bloqueada até a UF, 27 siglas, telefone com +55 e máscara, as 5 sugestões de e-mail, erro de formato ao sair, LinkedIn e site colados normalizados, Senha com a mesma largura do Nome completo e Confirmar ao lado (768 e 1280; empilhado a 390), caixa de dicas cinza, Stepper com ícones, estados de foco e erro, nenhum erro no console e nenhuma rolagem lateral.

## Capturas
`390/768/1280-formulario-campos.png`, `-campos-formatos.png`, `-senha-confirmacao.png`, `-cadastro-stepper-icones.png`, `-campos-formulario-erros.png` (entregues no card de formulários do quadro).
