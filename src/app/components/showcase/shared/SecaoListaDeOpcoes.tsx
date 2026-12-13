import React, { useState } from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";
import { RadioGroup, OpcaoDeRadio } from "../../ui/radio-group";
import { Label } from "../../ui/label";
import { MensagemDeErro } from "../../ui/campo";
import { Button } from "../../ui/button";
import { AcoesDoCard } from "../../ui/acoes-do-card";

/*
 * Documentação da lista de opções simples (OpcaoDeRadio dentro do RadioGroup): rádio à esquerda, título e descrição,
 * sem borda. Padrão de documentação de componente do DS (SectionBlock).
 */

const API = `import { RadioGroup, OpcaoDeRadio } from "@/app/components/ui/radio-group";
import { Label } from "@/app/components/ui/label";
import { MensagemDeErro } from "@/app/components/ui/campo";

<Label id="pergunta" obrigatorio>Como prefere receber o retorno?</Label>
<RadioGroup aria-labelledby="pergunta" aria-describedby={erro ? "pergunta-erro" : undefined}
  required value={v} onValueChange={setV} className="gap-1">
  <OpcaoDeRadio valor="whatsapp" titulo="WhatsApp" descricao="(resposta mais rápida, em horário comercial)" invalido={!!erro} />
  <OpcaoDeRadio valor="email" titulo="E-mail" descricao="(para enviar arquivos e detalhes)" invalido={!!erro} />
  <OpcaoDeRadio valor="telefone" titulo="Telefone" invalido={!!erro} />
</RadioGroup>
{erro && <MensagemDeErro id="pergunta-erro">{erro}</MensagemDeErro>}`;

function ListaDeOpcoesDemo() {
  const { t } = useI18n();
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const opcoes = [
    { valor: "whatsapp", titulo: "WhatsApp", descricao: t("(fastest reply, during business hours)", "(resposta mais rápida, em horário comercial)") },
    { valor: "email", titulo: "E-mail", descricao: t("(to send files and details)", "(para enviar arquivos e detalhes)") },
    { valor: "telefone", titulo: t("Phone", "Telefone") },
  ];
  return (
    <form
      noValidate
      className="max-w-md space-y-(--espaco-entre-campos)"
      onSubmit={(e) => { e.preventDefault(); setErro(valor ? "" : t("Choose how you prefer to be contacted.", "Escolha como prefere receber o retorno.")); }}
    >
      <div className="space-y-2">
        <Label id="demo-lista-pergunta" obrigatorio className="text-body-sm font-semibold leading-snug">{t("How do you prefer to be contacted?", "Como prefere receber o retorno?")}</Label>
        <RadioGroup
          aria-labelledby="demo-lista-pergunta"
          aria-describedby={erro ? "demo-lista-erro" : undefined}
          required
          value={valor}
          onValueChange={(v) => { setValor(v); setErro(""); }}
          className="gap-1"
        >
          {opcoes.map((o) => <OpcaoDeRadio key={o.valor} valor={o.valor} titulo={o.titulo} descricao={o.descricao} invalido={!!erro} />)}
        </RadioGroup>
        {erro && <MensagemDeErro id="demo-lista-erro">{erro}</MensagemDeErro>}
      </div>
      <AcoesDoCard divisor={false}><Button type="submit">{t("Continue", "Continuar")}</Button></AcoesDoCard>
    </form>
  );
}

export function SecaoListaDeOpcoes({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <SectionBlock
      id={id}
      titulo={t("Option list", "Lista de opções")}
      quando={t(
        "One choice among a few options that need a short explanation, in a simple list: the radio on the left, the title in semibold on the radio's line and the description below in grey, with no border and no card. Use it in long forms (contact, sign-up), where cards would weigh too much. For 2 to 4 big options that change the path, use the Choice cards; for short options side by side, the Segmented control.",
        "Uma escolha entre poucas opções que precisam de uma explicação curta, numa lista simples: o rádio à esquerda, o título em seminegrito na linha do rádio e a descrição embaixo, em cinza, sem borda e sem cartão. Use em formulários longos (contato, cadastro), em que cartões pesariam demais. Para 2 a 4 opções grandes que mudam o caminho, use os Cartões de escolha; para opções curtas lado a lado, o Controle segmentado.",
      )}
      arquivo="ui/radio-group.tsx"
      nomes={["RadioGroup", "OpcaoDeRadio"]}
      api={API}
      faca={[
        t("Show the question as a visible label above the list, with the asterisk after it when the answer is required.", "Mostre a pergunta como rótulo visível acima da lista, com o asterisco depois dele quando a resposta for obrigatória."),
        t("Keep the description to one sentence; the title says the option on its own.", "Mantenha a descrição em uma frase; o título já diz a opção sozinho."),
        t("Show the error below the list (MensagemDeErro) and mark every option as invalid.", "Mostre o erro embaixo da lista (MensagemDeErro) e marque todas as opções como inválidas."),
      ]}
      naoFaca={[
        t("Don't add a border, background or card around each option: that is the Choice cards.", "Não ponha borda, fundo ou cartão em volta de cada opção: isso é o Cartão de escolha."),
        t("Don't use it for more than six options: use a Select.", "Não use para mais de seis opções: use uma Lista de seleção (Select)."),
        t("Don't put the asterisk before the question.", "Não ponha o asterisco antes da pergunta."),
      ]}
    >
      <ShowcaseCard rotulo={t("Live example · tap Continue without choosing", "Exemplo ao vivo · toque em Continuar sem escolher")}>
        <ListaDeOpcoesDemo />
      </ShowcaseCard>
      <DataTable
        head={[t("Part or state", "Parte ou estado"), t("How it is", "Como é")]}
        rows={[
          [t("Radio", "Rádio"), t("20 px circle with a 2 px --input outline, centred on the title's first line (24 px).", "Círculo de 20 px com contorno de 2 px em --input, no meio da primeira linha do título (24 px).")],
          [t("Title", "Título"), t("16 px (--text-body), semibold, --foreground, 12 px from the radio.", "16 px (--text-body), seminegrito, --foreground, a 12 px do rádio.")],
          [t("Description", "Descrição"), t("14 px (--text-body-sm), --muted-foreground, 4 px below the title, aligned with it.", "14 px (--text-body-sm), --muted-foreground, 4 px abaixo do título, alinhada com ele.")],
          [t("Row", "Linha"), t("At least 44 px tall (8 px above and below), 4 px between rows; the whole row is the label.", "Pelo menos 44 px de altura (8 px em cima e embaixo), 4 px entre as linhas; a linha inteira é o rótulo.")],
          [t("Hover", "Mouse em cima"), t("The circle outline goes to --border-strong (grey); a chosen option keeps the primary outline.", "O contorno do círculo vai para --border-strong (cinza); a opção escolhida continua com o contorno na primária.")],
          [t("Chosen", "Escolhida"), t("--primary outline and dot.", "Contorno e ponto em --primary.")],
          [t("Focus", "Foco"), t("Ring around the circle (--ring), from the keyboard; the arrows move between options.", "Anel em volta do círculo (--ring), pelo teclado; as setas passam de uma opção para outra.")],
          [t("Error", "Erro"), t("Circles in --error and the Error message below the list, linked to the group.", "Círculos em --error e a Mensagem de erro embaixo da lista, ligada ao grupo.")],
          [t("Disabled", "Desabilitada"), t("The row at 50% and the not-allowed cursor.", "A linha a 50% e o cursor de não permitido.")],
        ]}
      />
    </SectionBlock>
  );
}
