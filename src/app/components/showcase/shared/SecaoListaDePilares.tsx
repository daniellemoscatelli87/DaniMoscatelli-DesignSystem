import React from "react";
import { ChartNoAxesColumn, Handshake, Layers, MessageCircle, Search, Users } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";
import { ListaDePilares, type Pilar } from "../../ui/lista-de-pilares";

/*
 * Documentação da ListaDePilares (30/11/2026): o modelo dos passos "Como funciona a parceria" do Projeto Piloto do
 * site, com a animação (decisão da dona do produto). Só no DS Dani Moscatelli. Segue o padrão de documentação de
 * componente do DS (SectionBlock, 29/11/2026).
 */

function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

const HTML = `<div class="ds-pilares">
  <ol class="ds-pilares__lista" role="list" aria-label="Como funciona a parceria">
    <li class="ds-pilares__passo">
      <span class="ds-pilares__icone" aria-hidden="true"><svg><!-- ícone Search --></svg></span>
      <h3 class="ds-pilares__titulo">Compartilhe<br> o seu desafio.</h3>
      <p class="ds-pilares__texto">O seu contexto e as necessidades do negócio orientam a investigação.</p>
    </li>
    <li class="ds-pilares__ligacao" aria-hidden="true"><span class="ds-pilares__feixe"></span><span class="ds-pilares__no"></span></li>
    <li class="ds-pilares__passo">…Receba uma análise especializada…</li>
    <li class="ds-pilares__ligacao" aria-hidden="true"><span class="ds-pilares__feixe"></span><span class="ds-pilares__no"></span></li>
    <li class="ds-pilares__passo">…Gere valor para ambos…</li>
  </ol>
</div>
<!-- Variações: ds-pilares--compacto (ícone menor), ds-pilares--sem-linha, ds-pilares--parado (sem animação) -->`;

const API = `import { Search, Layers, ChartNoAxesColumn } from "lucide-react";

<ListaDePilares
  rotulo="Como funciona a parceria"
  pilares={[
    { icone: <Search />, titulo: <>Compartilhe<br /> o seu desafio.</>,
      texto: "O seu contexto e as necessidades do negócio orientam a investigação." },
    { icone: <Layers />, titulo: <>Receba uma análise<br /> especializada.</>,
      texto: "Investigação, insights e oportunidades de melhoria." },
    { icone: <ChartNoAxesColumn />, titulo: <>Gere valor<br /> para ambos.</>,
      texto: "Direcionamento estratégico para a empresa e aprendizado aplicado para o Studio." },
  ]}
/>

<ListaDePilares rotulo="…" pilares={…} tamanho="compacto" />   // círculo de 56 px
<ListaDePilares rotulo="…" pilares={…} linha={false} />        // sem a linha e sem a luz
<ListaDePilares rotulo="…" pilares={…} animar={false} />       // parada`;

export function SecaoListaDePilares({ id }: { id: string }) {
  const { t } = useI18n();
  // Textos reais do Projeto Piloto do site (passos "Como funciona a parceria"), com as quebras de linha do site.
  const passos: Pilar[] = [
    { icone: <Search />, titulo: <>{t("Share", "Compartilhe")}<br /> {t("your challenge.", "o seu desafio.")}</>, texto: t("Your context and the needs of the business guide the investigation.", "O seu contexto e as necessidades do negócio orientam a investigação.") },
    { icone: <Layers />, titulo: <>{t("Receive a", "Receba uma análise")}<br /> {t("specialist analysis.", "especializada.")}</>, texto: t("Investigation, insights and opportunities for improvement.", "Investigação, insights e oportunidades de melhoria.") },
    { icone: <ChartNoAxesColumn />, titulo: <>{t("Create value", "Gere valor")}<br /> {t("for both.", "para ambos.")}</>, texto: t("Strategic direction for the company and applied learning for the Studio.", "Direcionamento estratégico para a empresa e aprendizado aplicado para o Studio.") },
  ];
  const pilaresRede: Pilar[] = [
    { icone: <MessageCircle />, titulo: t("Contact", "Contato"), texto: t("Every partnership starts with a conversation.", "Toda parceria começa com uma conversa.") },
    { icone: <Users />, titulo: t("Relationship", "Relacionamento"), texto: t("Trust grows project after project.", "A confiança cresce projeto a projeto.") },
    { icone: <Handshake />, titulo: t("Referral", "Indicação"), texto: t("The right talent arrives through people.", "O talento certo chega pelas pessoas.") },
  ];
  const rotulo = t("How the partnership works", "Como funciona a parceria");
  return (
    <SectionBlock
      id={id}
      titulo={t("Pillars", "Pilares")}
      quando={t(
        "The model of the \"How the partnership works\" steps of the site's Pilot Project, with its animation (product owner's decision, 30/11/2026). Use it for three to five ideas or steps in sequence, each with an icon, a short title and one sentence: the partnership steps, the \"Contact · Relationship · Referral\" pillars. Between the steps, a thin line with a node in the middle and a light travelling along it; when the light passes, the step's circle fills with pink and goes back to the outline. Don't use it for more than five items, for long texts, for clickable items (that is a navigation card) or for a timeline with dates (that is the Timeline).",
        "O modelo dos passos \"Como funciona a parceria\" do Projeto Piloto do site, com a animação (decisão da dona do produto, 30/11/2026). Use para três a cinco ideias ou passos em sequência, cada um com ícone, título curto e uma frase: os passos da parceria, os pilares \"Contato · Relacionamento · Indicação\". Entre os passos, uma linha fina com um nó no meio e uma luz que percorre a linha; quando a luz passa, o círculo do passo fica com o fundo rosa e depois volta a ser só o contorno. Não use para mais de cinco itens, para textos longos, para itens clicáveis (isso é um card de navegação) nem para uma linha do tempo com datas (isso é a Linha do tempo).",
      )}
      arquivo="ui/lista-de-pilares.tsx · styles/theme.css (.ds-pilares)"
      nomes={["ListaDePilares"]}
      api={API}
      faca={[
        t("Two to five steps, each with a short title (two lines at most) and one sentence.", "De dois a cinco passos, cada um com título curto (duas linhas no máximo) e uma frase."),
        t("Break the title where it reads best with <br />, as on the site; the break only shows with the steps side by side.", "Quebre o título onde a leitura fica melhor com <br />, como no site; a quebra só aparece com os passos lado a lado."),
        t("Give the block the full width of the section: the size follows the space it has.", "Dê ao bloco a largura inteira da seção: o tamanho segue o espaço que ele tem."),
      ]}
      naoFaca={[
        t("Don't change the circle to a grey or filled base: this component is an exception to the icon-with-base rule.", "Não troque o círculo por uma base cinza ou cheia: este componente é uma exceção à regra do ícone com base."),
        t("Don't make the steps clickable or put buttons inside them: the action goes below the block.", "Não torne os passos clicáveis nem ponha botões dentro deles: a ação vem embaixo do bloco."),
        t("Don't put it in a narrow column next to other content: the steps stack one under the other and lose the sense of sequence.", "Não coloque numa coluna estreita ao lado de outro conteúdo: os passos ficam um embaixo do outro e perdem a ideia de sequência."),
      ]}
    >
      <ShowcaseCard rotulo={t("Live example · the site's real texts (Pilot Project)", "Exemplo ao vivo · textos reais do site (Projeto Piloto)")}>
        <ListaDePilares rotulo={rotulo} pilares={passos} />
      </ShowcaseCard>

      <Callout title={t("Exception to the icon rule", "Exceção à regra do ícone")}>
        {t(
          "Product owner's decisions (30/11/2026): this component is \"a component of its own\" and does not follow the icon-with-base rule (coloured base only when clickable). The icon sits in a circle with only a brand-coloured outline; when the light passes, the circle gets the light pink background (--primary-muted) and then goes back to the outline only (\"o ícone ficasse dentro de um círculo que só tem contorno... quando a animação passa o círculo fica com fundo rosa, depois volta a ficar só o contorno\").",
          "Decisões da dona do produto (30/11/2026): este componente é \"um componente à parte\" e não segue a regra do ícone com base (base colorida só quando dá para clicar). O ícone fica num círculo só com o contorno na cor da marca; quando a luz passa, o círculo ganha o fundo rosa claro (--primary-muted) e depois volta a ficar só com o contorno (\"o ícone ficasse dentro de um círculo que só tem contorno... quando a animação passa o círculo fica com fundo rosa, depois volta a ficar só o contorno\").",
        )}
      </Callout>

      <div className="space-y-2">
        <Subtitulo>{t("Variations", "Variações")}</Subtitulo>
        <Apoio>{t(
          "The layout follows the width of the block, with the same breakpoints as the site: one under the other, with a vertical line, below 45rem (720 px); side by side from 45rem; larger text from 60rem (960 px). Sizes measured on the site: 64 px circle with a 2 px outline and a 32 px icon (1.75 stroke); title 16 px (stacked), 19 px (side by side) and 24 px (from 60rem), bold; sentence 15 px, 16 px from 60rem, up to 18rem wide (20rem from 60rem); vertical line of 56 px with 24 px above and below; 14 px node. Compact size: 56 px circle and 28 px icon. Without the line: the space between the steps stays, with no line and no light.",
          "O desenho segue a largura do bloco, com os mesmos pontos do site: um embaixo do outro, com a linha vertical, abaixo de 45rem (720 px); lado a lado a partir de 45rem; texto maior a partir de 60rem (960 px). Medidas tiradas do site: círculo de 64 px com contorno de 2 px e ícone de 32 px (traço 1,75); título de 16 px (empilhado), 19 px (lado a lado) e 24 px (a partir de 60rem), em negrito; frase de 15 px, 16 px a partir de 60rem, com até 18rem de largura (20rem a partir de 60rem); linha vertical de 56 px com 24 px em cima e embaixo; nó de 14 px. Tamanho compacto: círculo de 56 px e ícone de 28 px. Sem a linha: o espaço entre os passos continua, sem a linha e sem a luz.",
        )}</Apoio>
      </div>
      <ShowcaseCard className="w-full max-w-[390px]" rotulo={t("Phone (390 px): one under the other", "Celular (390 px): um embaixo do outro")}>
        <ListaDePilares rotulo={rotulo} pilares={passos} />
      </ShowcaseCard>
      <ShowcaseCard rotulo={t("Compact size · Network pillars", "Tamanho compacto · pilares da Rede")}>
        <ListaDePilares rotulo={t("The strength of connections", "A força das conexões")} pilares={pilaresRede} tamanho="compacto" />
      </ShowcaseCard>
      <ShowcaseCard rotulo={t("Without the line (linha={false})", "Sem a linha (linha={false})")}>
        <ListaDePilares rotulo={t("The strength of connections", "A força das conexões")} pilares={pilaresRede} linha={false} />
      </ShowcaseCard>

      <div className="space-y-2">
        <Subtitulo>{t("States", "Estados")}</Subtitulo>
        <Apoio>{t(
          "The steps only inform: no hover, no click. What changes is the animation.",
          "Os passos só informam: sem hover e sem clique. O que muda é a animação.",
        )}</Apoio>
      </div>
      <DataTable
        head={[t("State", "Estado"), t("What happens", "O que acontece")]}
        rows={[
          [t("At rest", "Em repouso"), t("Circle with only the outline (--primary, 2 px) and the icon in --primary; line in --primary at 30%; white node with a --primary outline.", "Círculo só com o contorno (--primary, 2 px) e o ícone em --primary; linha em --primary a 30%; nó branco com contorno --primary.")],
          [t("Animation on (default)", "Animação ligada (padrão)"), t("A light (--crimson-200 to --primary) runs along each line in 2.8 s, the second line 1.1 s after the first; the node pulses as it passes. Circle 1 fills with pink as the light leaves it, circle 2 when the first light arrives, circle 3 when the second arrives: it fills in 0.3 s, stays 0.4 s and fades in 0.4 s. On phones the light runs down the vertical line, with the same timing.", "Uma luz (--crimson-200 a --primary) percorre cada linha em 2,8 s, a segunda linha 1,1 s depois da primeira; o nó pulsa quando ela passa. O círculo 1 fica rosa quando a luz sai dele, o 2 quando a primeira luz chega e o 3 quando a segunda chega: acende em 0,3 s, fica aceso 0,4 s e apaga em 0,4 s. No celular a luz desce pela linha vertical, no mesmo ritmo.")],
          [t("Animation off (animar={false})", "Animação desligada (animar={false})"), t("Everything still: line and node visible, circles with the outline only.", "Tudo parado: linha e nó visíveis, círculos só com o contorno.")],
          [t("Reduced motion", "Menos movimento"), t("The same as animation off, always: no light, no pulse, no circle filling.", "Igual à animação desligada, sempre: sem luz, sem pulso e sem o círculo acendendo.")],
          [t("Dark theme", "Tema escuro"), t("Outline and icon in --primary-text; sentence in --muted-foreground.", "Contorno e ícone em --primary-text; frase em --muted-foreground.")],
        ]}
      />
      <ShowcaseCard rotulo={t("Animation off", "Animação desligada")}>
        <ListaDePilares rotulo={rotulo} pilares={passos} animar={false} />
      </ShowcaseCard>

      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>pilares</Mono>, t("The steps (two to five): icone (Lucide), titulo (accepts <br />) and texto.", "Os passos (de dois a cinco): icone (Lucide), titulo (aceita <br />) e texto.")],
          [<Mono>rotulo</Mono>, t("The list's name for screen readers (\"Como funciona a parceria\").", "O nome da lista para leitores de tela (\"Como funciona a parceria\").")],
          [<Mono>ordenada</Mono>, t("Ordered list (<ol>, default) when the order matters; <ul> when it doesn't.", "Lista ordenada (<ol>, padrão) quando a ordem importa; <ul> quando não importa.")],
          [<Mono>linha</Mono>, t("Shows the line with the light between the steps (default: yes).", "Mostra a linha com a luz entre os passos (padrão: sim).")],
          [<Mono>animar</Mono>, t("The light and the circles filling (default: yes). Reduced motion always turns it off.", "A luz e os círculos acendendo (padrão: sim). \"Menos movimento\" sempre desliga.")],
          [<Mono>tamanho</Mono>, t("\"padrao\" (64 px circle, the site's) or \"compacto\" (56 px).", "\"padrao\" (círculo de 64 px, o do site) ou \"compacto\" (56 px).")],
          [<Mono>nivel</Mono>, t("Heading level of the titles (3, default, or 4).", "Nível dos títulos (3, padrão, ou 4).")],
        ]}
      />

      <div className="space-y-2">
        <Subtitulo>{t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)")}</Subtitulo>
        <Apoio>{t(
          "The same classes, from theme.css (block @ds-css-puro:lista-de-pilares, only in this DS), with no JavaScript. The original Pilot Project page uses exactly this HTML.",
          "As mesmas classes, do theme.css (bloco @ds-css-puro:lista-de-pilares, só neste DS), sem JavaScript. A página original do Projeto Piloto usa exatamente este HTML.",
        )}</Apoio>
        <CodeBlock>{HTML}</CodeBlock>
      </div>

      <Callout title={t("Accessibility", "Acessibilidade")}>
        {t(
          "Ordered list (<ol role=\"list\">, so the list is kept even without bullets) with a name (rotulo); each title is a heading (h3, or the level in nivel). The icons and the lines between the steps are decorative (aria-hidden): screen readers hear only the steps, in order. Contrast measured in this DS: outline and icon (--primary) 4.6:1 on white and 3.8:1 on the pink fill (minimum 3:1 for icons and borders); title 17.4:1 and sentence 7.4:1 on white. The animation is decoration only, never carries information, and stops with reduced motion.",
          "Lista ordenada (<ol role=\"list\">, para a lista continuar sendo lista mesmo sem marcadores) com nome (rotulo); cada título é um título de verdade (h3, ou o nível de nivel). Os ícones e as linhas entre os passos são decorativos (aria-hidden): o leitor de tela ouve só os passos, na ordem. Contraste medido neste DS: contorno e ícone (--primary) 4,6:1 no branco e 3,8:1 no fundo rosa (mínimo de 3:1 para ícones e bordas); título 17,4:1 e frase 7,4:1 no branco. A animação é só decoração, nunca leva informação, e para com \"menos movimento\".",
        )}
      </Callout>
    </SectionBlock>
  );
}
