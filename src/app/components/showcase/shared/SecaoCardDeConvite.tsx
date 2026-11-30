import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";
import { CardDeConvite } from "../../ui/card-de-convite";

/*
 * Documentação do CardDeConvite: o convite assinado que fecha uma página. Só no DS Dani Moscatelli. Segue o padrão de
 * documentação de componente do DS (SectionBlock). Textos reais do site; a foto é de exemplo.
 */

function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

const FOTO = `${import.meta.env.BASE_URL}avatares/avatar-1.svg`;

const HTML = `<article class="ds-card-convite" aria-labelledby="convite-titulo">
  <span class="ds-card-convite__luz" aria-hidden="true"></span>
  <div class="ds-card-convite__foto"><img src="/dani-assinatura.webp" alt="" width="160" height="160"></div>
  <div class="ds-card-convite__conteudo">
    <p class="ds-card-convite__selo"><span class="ds-etiqueta-secao"><span class="ds-etiqueta__texto">Um convite</span></span></p>
    <h2 class="ds-card-convite__titulo" id="convite-titulo">Vamos construir juntos?</h2>
    <p class="ds-card-convite__texto">São mais de 20 anos em Design e Service Design… quero reunir <strong>profissionais com competências complementares</strong> para colaborar em projetos…</p>
    <div class="ds-card-convite__rodape">
      <p class="ds-card-convite__assinatura"><strong>Dani Moscatelli</strong><span>Experience Design Studio</span></p>
      <div class="ds-card-convite__acoes">
        <!-- opcional, antes do botão: <a class="ds-card-convite__link" href="#guia">Tirar dúvidas no Guia</a> -->
        <a class="ds-card-convite__botao" href="/rede-parceiros/cadastro/">Quero ser parceiro<svg aria-hidden="true"><!-- seta --></svg></a>
      </div>
    </div>
  </div>
</article>
<!-- htmlDoCardDeConvite({ id, foto, selo, titulo, textoHtml, assinatura, acao, secundaria }) monta este HTML. -->
<!-- Ação sem endereço vira <button type="button" class="ds-card-convite__botao">. -->`;

const API = `<CardDeConvite
  foto="/dani-assinatura.webp"
  selo="Um convite"
  titulo="Vamos construir juntos?"
  texto={<>São mais de 20 anos em Design e Service Design… quero reunir
    <strong>profissionais com competências complementares</strong> para colaborar em projetos…</>}
  assinatura={{ nome: "Dani Moscatelli", descricao: "Experience Design Studio" }}
  acao={{ rotulo: "Quero ser parceiro", href: "/rede-parceiros/cadastro/" }}
/>

// Com um link secundário e uma ação que abre uma gaveta (botão):
<CardDeConvite
  foto="/dani-assinatura.webp"
  selo="Programa Projeto Piloto"
  titulo="Sua empresa pode ser o próximo projeto piloto."
  texto="Conte qual experiência você quer melhorar…"
  assinatura={{ nome: "Dani Moscatelli", descricao: "Experience Design Studio" }}
  acao={{ rotulo: "Cadastrar minha empresa", onClick: abrirCadastro }}
  secundaria={{ rotulo: "Tirar dúvidas no Guia", href: "#guia" }}
/>`;

export function SecaoCardDeConvite({ id }: { id: string }) {
  const { t } = useI18n();
  const assinatura = { nome: "Dani Moscatelli", descricao: "Experience Design Studio" };
  const rede = (
    <CardDeConvite
      foto={FOTO}
      selo={t("An invitation", "Um convite")}
      titulo={t("Shall we build it together?", "Vamos construir juntos?")}
      texto={<>{t("More than 20 years in Design and Service Design, connecting strategy, research and technology. Now I want to bring together", "São mais de 20 anos em Design e Service Design, conectando estratégia, pesquisa e tecnologia. Agora, quero reunir")} <strong>{t("professionals with complementary skills", "profissionais com competências complementares")}</strong> {t("to collaborate on projects, from research to implementation.", "para colaborar em projetos, da pesquisa à implementação.")}</>}
      assinatura={assinatura}
      acao={{ rotulo: t("I want to be a partner", "Quero ser parceiro"), href: "#secoes-convite" }}
    />
  );
  const piloto = (
    <CardDeConvite
      foto={FOTO}
      selo={t("Pilot Project Programme", "Programa Projeto Piloto")}
      titulo={t("Your company could be the next pilot project.", "Sua empresa pode ser o próximo projeto piloto.")}
      texto={t(
        "Tell us which experience you want to improve. If the challenge fits the programme, the Studio gets in touch to agree on scope, access and conditions, with no professional fees.",
        "Conte qual experiência você quer melhorar. Se o desafio tiver aderência ao programa, o Studio entra em contato para alinhar escopo, acessos e condições, sem custos de honorários profissionais.",
      )}
      assinatura={assinatura}
      acao={{ rotulo: t("Register my company", "Cadastrar minha empresa"), onClick: () => {} }}
      secundaria={{ rotulo: t("Ask questions in the Guide", "Tirar dúvidas no Guia"), href: "#secoes-convite" }}
    />
  );
  return (
    <SectionBlock
      id={id}
      titulo={t("Invitation card", "Card de convite")}
      quando={t(
        "The signed invitation that closes a presentation page, like \"Shall we build it together?\" on the Partner Network and the call to register on the Pilot Project. Large white card with generous rounding: on the left, the round photo of who invites, with a soft pink ring; on the right, the section tag, the title in the brand colour, the text (with a passage in bold, if you like), a thin divider and, at the bottom, the signature (name and one line) on the left and the action on the right: the filled pill in the brand colour and, optionally, a secondary link before it. One per page, for its main invitation. For an invitation without a person (an icon or symbol instead of the photo), use the PartnerCard.",
        "O convite assinado que fecha uma página de apresentação, como o \"Vamos construir juntos?\" da Rede de Parceiros e o chamado para o cadastro do Projeto Piloto. Card branco grande e bem arredondado: à esquerda, a foto redonda de quem convida, com um anel rosa suave; à direita, a etiqueta de seção, o título na cor da marca, o texto (com um trecho em negrito, se quiser), um divisor fino e, embaixo, a assinatura (nome e uma linha) à esquerda e a ação à direita: a pílula cheia na cor da marca e, se houver, um link secundário antes dela. Um por página, para o convite principal dela. Para um convite sem pessoa (ícone ou símbolo no lugar da foto), use o PartnerCard.",
      )}
      arquivo="ui/card-de-convite.tsx · styles/theme.css (.ds-card-convite)"
      nomes={["CardDeConvite"]}
      api={API}
      faca={[
        t("The person in the photo and the one who signs are the same: who makes the invitation.", "A pessoa da foto e a da assinatura são a mesma: quem faz o convite."),
        t("A short title (one or two lines) and a text of two to four lines, with at most one passage in bold.", "Título curto (uma ou duas linhas) e texto de duas a quatro linhas, com no máximo um trecho em negrito."),
        t("One main action. The secondary link is optional and always goes before it.", "Uma ação principal. O link secundário é opcional e sempre vem antes dela."),
      ]}
      naoFaca={[
        t("Don't use more than one per page or put it in the middle of a list of cards.", "Não use mais de um por página nem no meio de uma lista de cards."),
        t("Don't swap the photo for an icon or a logo: that is the PartnerCard.", "Não troque a foto por um ícone ou um logo: isso é o PartnerCard."),
        t("Don't put a resting shadow on it: border only; the diffuse shadow appears on hover.", "Não ponha sombra parada: só a borda; a sombra difusa aparece com o mouse em cima."),
      ]}
    >
      <ShowcaseCard rotulo={t("Live example · the site's real texts (Partner Network), example photo", "Exemplo ao vivo · textos reais do site (Rede de Parceiros), foto de exemplo")}>
        {rede}
      </ShowcaseCard>
      <ShowcaseCard rotulo={t("With the secondary link and an action that opens a drawer (Pilot Project)", "Com o link secundário e uma ação que abre uma gaveta (Projeto Piloto)")}>
        {piloto}
      </ShowcaseCard>

      <div className="space-y-2">
        <Subtitulo>{t("Layout by screen width", "Desenho por largura de tela")}</Subtitulo>
        <Apoio>{t(
          "Phone (up to 767 px): one column, everything centred, 96 px photo, the signature above and the action below. From 768 px: 160 px photo on the left and the content on the right, aligned left; signature and action on the same line, the action at the right end. With the secondary link, when the footer is narrow (less than 40rem), the button and the link take the full width, one under the other, the button on top. Radius of 36 px, 48 px from 640 px and 56 px from 1024 px. Title of 24 px, 36 px from 640 px, in the brand colour; text of 14 px, 16 px from 768 px. Sizes measured on the site: 13 px for the signature line and 15 px for the button text.",
          "Celular (até 767 px): uma coluna, tudo centralizado, foto de 96 px, a assinatura em cima e a ação embaixo. A partir de 768 px: foto de 160 px à esquerda e o conteúdo à direita, alinhado à esquerda; assinatura e ação na mesma linha, a ação na ponta direita. Com o link secundário, quando o rodapé é estreito (menos de 40rem), o botão e o link ocupam a largura toda, um embaixo do outro, o botão em cima. Raio de 36 px, 48 px a partir de 640 px e 56 px a partir de 1024 px. Título de 24 px, 36 px a partir de 640 px, na cor da marca; texto de 14 px, 16 px a partir de 768 px. Medidas do site: 13 px na linha da assinatura e 15 px no texto do botão.",
        )}</Apoio>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ShowcaseCard rotulo={t("Phone (390 px)", "Celular (390 px)")}>
          <div data-tela="celular" className="mx-auto w-full max-w-[22.5rem]">{rede}</div>
        </ShowcaseCard>
        <ShowcaseCard rotulo={t("Phone (390 px) · with the secondary link", "Celular (390 px) · com o link secundário")}>
          <div data-tela="celular" className="mx-auto w-full max-w-[22.5rem]">{piloto}</div>
        </ShowcaseCard>
      </div>

      <div className="space-y-2">
        <Subtitulo>{t("States", "Estados")}</Subtitulo>
      </div>
      <DataTable
        head={[t("State", "Estado"), t("What happens", "O que acontece")]}
        rows={[
          [t("At rest", "Em repouso"), t("Border only (--border), no shadow; a very soft brand glow in the bottom-left corner.", "Só a borda (--border), sem sombra; um brilho bem suave da cor da marca no canto de baixo à esquerda.")],
          [t("Mouse over the card (from 768 px)", "Mouse sobre o card (a partir de 768 px)"), t("A diffuse shadow appears (--ds-card-convite-sombra).", "Aparece uma sombra difusa (--ds-card-convite-sombra).")],
          [t("Mouse over the button", "Mouse sobre o botão"), t("Background in --primary-hover and the arrow moves 2 px to the right.", "Fundo em --primary-hover e a seta anda 2 px para a direita.")],
          [t("Mouse over the link", "Mouse sobre o link"), t("Underline.", "Sublinhado.")],
          [t("Keyboard focus", "Foco pelo teclado"), t("Ring of 2 px in the card colour plus 2 px in --primary at 60%, on the button and on the link.", "Anel de 2 px na cor do card mais 2 px em --primary a 60%, no botão e no link.")],
          [t("Reduced motion", "Menos movimento"), t("The arrow doesn't move and the shadow appears without transition.", "A seta não se move e a sombra aparece sem transição.")],
          [t("Dark theme", "Tema escuro"), t("Card in --card of the dark theme; title in --primary-text; text and signature line in --muted-foreground.", "Card no --card do tema escuro; título em --primary-text; texto e linha da assinatura em --muted-foreground.")],
        ]}
      />

      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>foto</Mono>, t("Address of the photo of who invites (square; shown round).", "Endereço da foto de quem convida (quadrada; aparece redonda).")],
          [<Mono>fotoAlt</Mono>, t("Alternative text of the photo. Empty (default) because the signature already says the name.", "Texto alternativo da foto. Vazio (padrão), porque a assinatura já diz o nome.")],
          [<Mono>selo</Mono>, t("Text of the section tag above the title (EtiquetaDeSecao).", "Texto da etiqueta de seção acima do título (EtiquetaDeSecao).")],
          [<Mono>titulo</Mono>, t("The title, all in the brand colour.", "O título, todo na cor da marca.")],
          [<Mono>texto</Mono>, t("The text of the invitation; accepts <strong> for the main passage.", "O texto do convite; aceita <strong> para o trecho principal.")],
          [<Mono>assinatura</Mono>, t("{ nome, descricao }: who signs and one line below.", "{ nome, descricao }: quem assina e uma linha embaixo.")],
          [<Mono>acao</Mono>, t("{ rotulo, href } (link) or { rotulo, onClick } (button): the filled pill with the arrow.", "{ rotulo, href } (link) ou { rotulo, onClick } (botão): a pílula cheia com a seta.")],
          [<Mono>secundaria</Mono>, t("Optional discreet link before the main action, in the same format.", "Link discreto opcional antes da ação principal, no mesmo formato.")],
          [<Mono>nivelTitulo</Mono>, t("\"h2\" (default) or \"h3\".", "\"h2\" (padrão) ou \"h3\".")],
        ]}
      />

      <div className="space-y-2">
        <Subtitulo>{t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)")}</Subtitulo>
        <Apoio>{t(
          "The same classes, from theme.css (block @ds-css-puro:card-convite, only in this DS), with no JavaScript. The original Partner Network and Pilot Project pages use exactly this HTML, made by htmlDoCardDeConvite.",
          "As mesmas classes, do theme.css (bloco @ds-css-puro:card-convite, só neste DS), sem JavaScript. As páginas originais da Rede de Parceiros e do Projeto Piloto usam exatamente este HTML, montado pelo htmlDoCardDeConvite.",
        )}</Apoio>
        <CodeBlock>{HTML}</CodeBlock>
      </div>

      <Callout title={t("Accessibility", "Acessibilidade")}>
        {t(
          "An <article> named by its title (aria-labelledby). The photo is decorative (empty alt) because the signature says who invites; the glow and the arrow are aria-hidden. The action is a real link (with an address) or a real button (that opens something on the page), 48 px tall; the secondary link has a 44 px touch area. Contrast on white: title (--primary) 4.7:1 at 24 px or more in bold; text (--graphite-500) 7.4:1; signature line 7.4:1; button text 4.7:1; link (--primary-text) 6.2:1. Visible focus ring on the button and the link.",
          "Um <article> com o nome do título (aria-labelledby). A foto é decorativa (alt vazio), porque a assinatura diz quem convida; o brilho e a seta ficam com aria-hidden. A ação é um link de verdade (com endereço) ou um botão de verdade (que abre algo na página), com 48 px de altura; o link secundário tem área de toque de 44 px. Contraste no branco: título (--primary) 4,7:1 em 24 px ou mais, negrito; texto (--graphite-500) 7,4:1; linha da assinatura 7,4:1; texto do botão 4,7:1; link (--primary-text) 6,2:1. Anel de foco visível no botão e no link.",
        )}
      </Callout>
    </SectionBlock>
  );
}
