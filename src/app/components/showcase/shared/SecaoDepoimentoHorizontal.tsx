import React from "react";
import { useI18n } from "../../../i18n";
import { CodeBlock, SectionBlock } from "./SectionBlock";
import { DataTable, Mono, SubTitle } from "./Guidance";
import { CardDeDepoimento } from "../../ui/card-de-depoimento";

/* Card de depoimento horizontal: a variante do CardDeDepoimento para textos longos numa lista. Conteúdo de exemplo. */

const BASE = import.meta.env.BASE_URL;

export function SecaoDepoimentoHorizontal() {
  const { t } = useI18n();
  const relatos = [
    {
      i: 1,
      data: "28/11/2026",
      n: 48,
      texto: t(
        "A long example account: the person tells, in their own words, how they usually shop, what makes them go back to a place and what makes them give up halfway. They talk about the service, the waiting time and how they would like to hear about news. In the real survey, this text comes from the open question, which is optional, and only the team sees it.",
        "Relato de exemplo mais longo: a pessoa conta, com as próprias palavras, como costuma comprar, o que a faz voltar a um lugar e o que a faz desistir no meio do caminho. Fala do atendimento, do tempo de espera e de como gostaria de ficar sabendo das novidades. Na pesquisa real, este texto vem da pergunta aberta, que é opcional, e só a equipe vê.",
      ),
    },
    {
      i: 3,
      data: "27/11/2026",
      n: 45,
      texto: t(
        "A medium example account: two or three sentences about what worked well and one suggestion of what could be better next time.",
        "Relato de exemplo de tamanho médio: duas ou três frases sobre o que funcionou bem e uma sugestão do que poderia melhorar da próxima vez.",
      ),
    },
    { i: 5, data: "25/11/2026", n: 41, texto: t("A short example account.", "Relato curto de exemplo.") },
  ];
  const linha = (n: number, data: string) => t(`Response #${n} · ${data}`, `Participação #${n} · ${data}`);
  return (
    <SectionBlock
      id="secoes-depoimento-horizontal"
      titulo={t("Horizontal testimonial card", "Card de depoimento horizontal")}
      quando={t(
        "For long texts in a list, one card below the other: accounts from a survey, open answers, comments. The person sits in a column on the left, pinned to the top, and the text on the right, with a vertical divider between them: the running text gets the width and each card is shorter, which makes it easier to read several in a row. The card's own width decides, not the screen: below 576 px (36rem) it goes back to the usual vertical card, with the person at the bottom. Same hover as the vertical card (light and lift, mouse only; still with reduced motion). Don't use it side by side or in the carousel: there, the vertical one.",
        "Para textos longos numa lista, um card embaixo do outro: relatos de uma pesquisa, respostas abertas, comentários. A pessoa fica numa coluna à esquerda, presa no alto, e o texto à direita, com um divisor vertical entre os dois: o texto corrido ganha a largura e cada card fica mais baixo, o que facilita ler vários em sequência. Quem decide é a largura do próprio card, não a da tela: abaixo de 576 px (36rem), ele volta ao card vertical de sempre, com a pessoa embaixo. Mesmo hover do card vertical (luz e subida, só com mouse; parado com menos movimento). Não use lado a lado nem no carrossel: lá, o vertical.",
      )}
      arquivo="ui/card-de-depoimento.tsx · styles/theme.css (.ds-card-depoimento--horizontal)"
      nomes={["CardDeDepoimento"]}
      api={`<ul className="grid gap-4" aria-label="Relatos">
  <li>
    <CardDeDepoimento orientacao="horizontal" nome="…" cargo="Participação #48 · 28/11/2026">
      “Texto longo do relato.”
    </CardDeDepoimento>
  </li>
</ul>`}
      faca={[
        t("Use it for long texts read one after the other (a list), at most one card per row.", "Use para textos longos lidos um depois do outro (uma lista), no máximo um card por linha."),
        t("Put the cards in a list (ul/li) with a name (aria-label), 16 px apart, and say above it how many there are and in what order.", "Ponha os cards numa lista (ul/li) com nome (aria-label), 16 px entre eles, e diga acima quantos são e em que ordem."),
        t("Keep the line under the name short: number and date, or role.", "Deixe a linha embaixo do nome curta: número e data, ou cargo."),
        t("Only real texts, with permission; in examples, make it clear they are fictitious.", "Só textos reais, com autorização; nos exemplos, deixe claro que são fictícios."),
      ]}
      naoFaca={[
        t("Don't put two horizontal cards side by side or in the carousel: use the vertical card there.", "Não ponha dois cards horizontais lado a lado nem no carrossel: lá, use o card vertical."),
        t("Don't cut the text with an ellipsis: the card exists to show it whole.", "Não corte o texto com reticências: o card existe para mostrá-lo inteiro."),
        t("Don't put the card inside another card.", "Não ponha o card dentro de outro card."),
        t("Don't rebuild it by hand (columns, divider and person) in the page.", "Não refaça à mão (colunas, divisor e pessoa) na página."),
      ]}
    >
      <div className="space-y-3" data-demo="depoimento-horizontal">
        <SubTitle>{t("A list of accounts (example)", "Lista de relatos (exemplo)")}</SubTitle>
        <p className="m-0 text-body-sm text-muted-foreground">{t("3 accounts, from the most recent to the oldest.", "3 relatos, do mais recente para o mais antigo.")}</p>
        <ul className="m-0 grid max-w-4xl list-none gap-4 p-0" aria-label={t("Example accounts", "Relatos de exemplo")}>
          {relatos.map((r) => (
            <li key={r.n}>
              <CardDeDepoimento orientacao="horizontal" nome={t(`Example person ${r.i}`, `Pessoa de exemplo ${r.i}`)} cargo={linha(r.n, r.data)} foto={`${BASE}avatares/avatar-${r.i}.svg`}>
                “{r.texto}”
              </CardDeDepoimento>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-3" data-demo="depoimento-horizontal-estreito">
        <SubTitle>{t("In a narrow space (like a phone)", "Num espaço estreito (como no celular)")}</SubTitle>
        <p className="m-0 text-body-sm text-muted-foreground">{t("The same card, 360 px wide: it goes back to the vertical layout by itself, with the person at the bottom.", "O mesmo card, com 360 px de largura: ele volta sozinho ao desenho vertical, com a pessoa embaixo.")}</p>
        <div className="max-w-90">
          <CardDeDepoimento orientacao="horizontal" nome={t("Example person 1", "Pessoa de exemplo 1")} cargo={linha(48, "28/11/2026")} foto={`${BASE}avatares/avatar-1.svg`}>
            “{relatos[0].texto}”
          </CardDeDepoimento>
        </div>
      </div>
      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>orientacao</Mono>, t("\"vertical\" (default): the person at the bottom, for grids and the carousel. \"horizontal\": the person on the left and the text on the right, for long texts in a list; below 36rem of card width, it goes back to vertical.", "\"vertical\" (padrão): a pessoa embaixo, para grades e carrossel. \"horizontal\": a pessoa à esquerda e o texto à direita, para textos longos numa lista; abaixo de 36rem de largura do card, volta ao vertical.")],
          [<Mono>nome · cargo · foto · origem</Mono>, t("The same as the vertical card. Without a photo, the initials. Parts of the line under the name separated by \" · \" (number and date, role and store) each go on a line of their own, without the separator.", "Os mesmos do card vertical. Sem foto, as iniciais. As partes da linha embaixo do nome separadas por \" · \" (número e data, cargo e loja) ficam cada uma numa linha própria, sem o separador.")],
          [<Mono>.ds-card-depoimento--horizontal · __corpo</Mono>, t("The same layout in plain HTML: the modifier class on the figure and the text and the person inside a .ds-card-depoimento__corpo.", "O mesmo desenho em HTML puro: a classe modificadora na figure e o texto e a pessoa dentro de um .ds-card-depoimento__corpo.")],
        ]}
      />
      <div className="space-y-2">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Accessibility", "Acessibilidade")}</h3>
        <p className="m-0 text-body-sm text-muted-foreground">{t("The order in the HTML does not change (the text first, then who wrote it), so screen readers read it the same way in both layouts. The text keeps 4.5:1 or more; the divider is decorative. Nothing depends on hover.", "A ordem no HTML não muda (o texto primeiro, depois quem escreveu), então os leitores de tela leem do mesmo jeito nos dois desenhos. O texto continua com 4,5:1 ou mais; o divisor é decorativo. Nada depende do hover.")}</p>
        <h3 className="text-body-sm font-semibold text-foreground">{t("In plain HTML pages", "Em páginas de HTML puro")}</h3>
        <CodeBlock>{`<figure class="ds-card-depoimento ds-card-depoimento--horizontal ds-com-luz ds-com-luz--sem-contorno">
  <span class="ds-luz-cursor" aria-hidden="true"></span>
  <div class="ds-card-depoimento__corpo">
    <blockquote class="ds-card-depoimento__texto">
      <span class="ds-card-depoimento__topo"><svg class="ds-card-depoimento__aspas" aria-hidden="true" …>(Quote da Lucide)</svg></span>
      “Texto longo do relato.”
    </blockquote>
    <figcaption class="ds-card-depoimento__pessoa">
      <span class="ds-card-depoimento__iniciais" aria-hidden="true">AB</span>
      <span class="ds-card-depoimento__quem">
        <span class="ds-card-depoimento__nome">Nome</span>
        <span class="ds-card-depoimento__cargo"><span class="ds-card-depoimento__parte">Participação #48</span><span class="ds-card-depoimento__separador"> ·&nbsp;</span><span class="ds-card-depoimento__parte">28/11/2026</span></span>
      </span>
    </figcaption>
  </div>
</figure>`}</CodeBlock>
      </div>
    </SectionBlock>
  );
}
