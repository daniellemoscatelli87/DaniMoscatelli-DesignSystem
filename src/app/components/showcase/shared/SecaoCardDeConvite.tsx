import React from "react";
import { Building } from "lucide-react";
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
<!-- Variação com ícone e sem assinatura: no lugar da foto,
     <div class="ds-card-convite__icone" aria-hidden="true"><svg>…</svg></div>;
     título com destaque: Sua empresa pode ser o <span class="ds-card-convite__destaque">próximo projeto piloto</span>.;
     o rodapé fica só com .ds-card-convite__acoes. -->
<!-- htmlDoCardDeConvite({ id, foto | svgDoIcone, selo, titulo, textoHtml, assinatura?, acao, secundaria }) monta este HTML. -->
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

// Com ícone no lugar da foto, sem assinatura, título com destaque, link secundário e uma ação que abre uma gaveta:
<CardDeConvite
  icone={<Building />}
  selo="Programa Projeto Piloto"
  titulo="Sua empresa pode ser o **próximo projeto piloto**."
  texto="Conte qual experiência você quer melhorar…"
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
      icone={<Building />}
      selo={t("Pilot Project Programme", "Programa Projeto Piloto")}
      titulo={t("Your company could be the **next pilot project**.", "Sua empresa pode ser o **próximo projeto piloto**.")}
      texto={t(
        "Tell us which experience you want to improve. If the challenge fits the programme, the Studio gets in touch to agree on scope, access and conditions, with no professional fees.",
        "Conte qual experiência você quer melhorar. Se o desafio tiver aderência ao programa, o Studio entra em contato para alinhar escopo, acessos e condições, sem custos de honorários profissionais.",
      )}
      acao={{ rotulo: t("Register my company", "Cadastrar minha empresa"), onClick: () => {} }}
      secundaria={{ rotulo: t("Ask questions in the Guide", "Tirar dúvidas no Guia"), href: "#secoes-convite" }}
    />
  );
  return (
    <SectionBlock
      id={id}
      titulo={t("Invitation card", "Card de convite")}
      quando={t(
        "The invitation that closes a presentation page, like \"Shall we build it together?\" on the Partner Network and the call to register on the Pilot Project. Large white card with generous rounding: on the left, the media in a circle with a soft pink ring (the photo of who invites, or an icon); on the right, the section tag, the title, the text (with a passage in bold, if you like), a thin divider and, at the bottom, the optional signature (name and one line) on the left and the action on the right: the filled pill in the brand colour and, optionally, a secondary link before it. One per page, for its main invitation.",
        "O convite que fecha uma página de apresentação, como o \"Vamos construir juntos?\" da Rede de Parceiros e o chamado para o cadastro do Projeto Piloto. Card branco grande e bem arredondado: à esquerda, a mídia num círculo com um anel rosa suave (a foto de quem convida ou um ícone); à direita, a etiqueta de seção, o título, o texto (com um trecho em negrito, se quiser), um divisor fino e, embaixo, a assinatura opcional (nome e uma linha) à esquerda e a ação à direita: a pílula cheia na cor da marca e, se houver, um link secundário antes dela. Um por página, para o convite principal dela.",
      )}
      arquivo="ui/card-de-convite.tsx · styles/theme.css (.ds-card-convite)"
      nomes={["CardDeConvite"]}
      api={API}
      faca={[
        t("Photo and signature when a person invites (the same person in both); icon and no signature when the invitation comes from a programme or service.", "Foto e assinatura quando uma pessoa convida (a mesma pessoa nas duas); ícone e sem assinatura quando o convite é de um programa ou serviço."),
        t("Title without a highlight: all in the brand colour. With a highlight (**asterisks**): the title in the text colour and only the highlight in the brand colour.", "Título sem destaque: todo na cor da marca. Com destaque (**asteriscos**): o título na cor do texto e só o destaque na cor da marca."),
        t("A short title (one or two lines) and a text of two to four lines, with at most one passage in bold.", "Título curto (uma ou duas linhas) e texto de duas a quatro linhas, com no máximo um trecho em negrito."),
        t("One main action. The secondary link is optional and always goes before it.", "Uma ação principal. O link secundário é opcional e sempre vem antes dela."),
      ]}
      naoFaca={[
        t("Don't use more than one per page or put it in the middle of a list of cards.", "Não use mais de um por página nem no meio de uma lista de cards."),
        t("Don't use a photo without a signature, or a signature next to an icon: the photo says who signs.", "Não use foto sem assinatura nem assinatura ao lado de um ícone: a foto diz quem assina."),
        t("Don't put it in a grid of cards: in grids, use the PartnerCard.", "Não use numa grade de cards: em grades, use o PartnerCard."),
        t("Don't put a resting shadow on it: border only; the diffuse shadow appears on hover.", "Não ponha sombra parada: só a borda; a sombra difusa aparece com o mouse em cima."),
      ]}
    >
      <ShowcaseCard rotulo={t("Live example · the site's real texts (Partner Network), example photo", "Exemplo ao vivo · textos reais do site (Rede de Parceiros), foto de exemplo")}>
        {rede}
      </ShowcaseCard>
      <ShowcaseCard rotulo={t("Icon variation · no signature, title with a highlight, secondary link and an action that opens a drawer (Pilot Project)", "Variação com ícone · sem assinatura, título com destaque, link secundário e uma ação que abre uma gaveta (Projeto Piloto)")}>
        {piloto}
      </ShowcaseCard>

      <div className="space-y-2">
        <Subtitulo>{t("Layout by screen width", "Desenho por largura de tela")}</Subtitulo>
        <Apoio>{t(
          "Phone (up to 767 px): one column, everything centred, 96 px media, the signature above and the action below. From 768 px: 160 px media on the left and the content on the right, aligned left; signature and action on the same line, the action at the right end. With the secondary link, when the footer is narrow (less than 40rem), the button and the link take the full width, one under the other, the button on top. Radius of 36 px, 48 px from 640 px and 56 px from 1024 px. Title of 24 px, 36 px from 640 px; icon of 40 px, 64 px from 768 px; text of 14 px, 16 px from 768 px. Sizes measured on the site: 13 px for the signature line and 15 px for the button text.",
          "Celular (até 767 px): uma coluna, tudo centralizado, mídia de 96 px, a assinatura em cima e a ação embaixo. A partir de 768 px: mídia de 160 px à esquerda e o conteúdo à direita, alinhado à esquerda; assinatura e ação na mesma linha, a ação na ponta direita. Com o link secundário, quando o rodapé é estreito (menos de 40rem), o botão e o link ocupam a largura toda, um embaixo do outro, o botão em cima. Raio de 36 px, 48 px a partir de 640 px e 56 px a partir de 1024 px. Título de 24 px, 36 px a partir de 640 px; ícone de 40 px, 64 px a partir de 768 px; texto de 14 px, 16 px a partir de 768 px. Medidas do site: 13 px na linha da assinatura e 15 px no texto do botão.",
        )}</Apoio>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <ShowcaseCard rotulo={t("Phone (390 px)", "Celular (390 px)")}>
          <div data-tela="celular" className="mx-auto w-full max-w-[22.5rem]">{rede}</div>
        </ShowcaseCard>
        <ShowcaseCard rotulo={t("Phone (390 px) · icon variation", "Celular (390 px) · variação com ícone")}>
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
          [<Mono>foto</Mono>, t("Media, option 1: address of the photo of who invites (square; shown round).", "Mídia, opção 1: endereço da foto de quem convida (quadrada; aparece redonda).")],
          [<Mono>icone</Mono>, t("Media, option 2, in place of the photo: an icon (Lucide), on the grey base, in the brand colour, inside the same ring.", "Mídia, opção 2, no lugar da foto: um ícone (Lucide), na base cinza, na cor da marca, dentro do mesmo anel.")],
          [<Mono>fotoAlt</Mono>, t("Alternative text of the photo. Empty (default) because the signature already says the name.", "Texto alternativo da foto. Vazio (padrão), porque a assinatura já diz o nome.")],
          [<Mono>selo</Mono>, t("Text of the section tag above the title (EtiquetaDeSecao).", "Texto da etiqueta de seção acima do título (EtiquetaDeSecao).")],
          [<Mono>titulo</Mono>, t("The title. Without a highlight, all in the brand colour; a highlight between **asterisks** stays in the brand colour and the rest in the text colour.", "O título. Sem destaque, todo na cor da marca; um destaque entre **asteriscos** fica na cor da marca e o resto, na cor do texto.")],
          [<Mono>texto</Mono>, t("The text of the invitation; accepts <strong> for the main passage.", "O texto do convite; aceita <strong> para o trecho principal.")],
          [<Mono>assinatura</Mono>, t("Optional { nome, descricao }: who signs and one line below. Without it, the footer holds only the actions, at the right end.", "Opcional, { nome, descricao }: quem assina e uma linha embaixo. Sem ela, o rodapé tem só as ações, na ponta direita.")],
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
          "An <article> named by its title (aria-labelledby). The photo is decorative (empty alt) because the signature says who invites; the icon, the glow and the arrow are aria-hidden. The action is a real link (with an address) or a real button (that opens something on the page), 48 px tall; the secondary link has a 44 px touch area. Contrast on white: title (--primary) 4.7:1 at 24 px or more in bold, or --foreground 17.4:1 with the highlight in --primary; icon (--primary-text) 5.3:1 on the grey base; text (--graphite-500) 7.4:1; signature line 7.4:1; button text 4.7:1; link (--primary-text) 6.2:1. Visible focus ring on the button and the link.",
          "Um <article> com o nome do título (aria-labelledby). A foto é decorativa (alt vazio), porque a assinatura diz quem convida; o ícone, o brilho e a seta ficam com aria-hidden. A ação é um link de verdade (com endereço) ou um botão de verdade (que abre algo na página), com 48 px de altura; o link secundário tem área de toque de 44 px. Contraste no branco: título (--primary) 4,7:1 em 24 px ou mais, negrito, ou --foreground 17,4:1 com o destaque em --primary; ícone (--primary-text) 5,3:1 na base cinza; texto (--graphite-500) 7,4:1; linha da assinatura 7,4:1; texto do botão 4,7:1; link (--primary-text) 6,2:1. Anel de foco visível no botão e no link.",
        )}
      </Callout>
    </SectionBlock>
  );
}
