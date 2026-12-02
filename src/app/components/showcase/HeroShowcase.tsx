import React, { useRef } from "react";
import { Compass, LayoutTemplate, Megaphone, PenTool, Search, Sparkles } from "lucide-react";
import { useI18n } from "../../i18n";
import { HeroComAba } from "../ui/hero-com-aba";
import { CabecalhoDoSite } from "../ui/cabecalho-do-site";
import { SeloSecao } from "../ui/selo-secao";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { CartaoFlutuante } from "../ui/cartao-flutuante";
import { SectionHeader } from "./shared/SectionHeader";
import { DataTable, Mono } from "./shared/Guidance";
import { CodeBlock } from "./shared/SectionBlock";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas, useLarguraMinima,
} from "./shared/DocDeComponente";
import { useSecoesDoHeroComAba } from "./NavegacaoLandingShowcase";

/*
 * Página Componentes › Estrutura de página › Hero: a abertura das páginas públicas, com as 12 partes das páginas de
 * componente. Peça principal: ui/hero-com-aba.tsx. Conteúdo dos exemplos fictício.
 */

const FUNDO_DO_HERO = "[--hero-fundo:var(--graphite-100)] dark:[--hero-fundo:var(--background)]";

/** Imagem de exemplo (fictícia): um quadro nos tons da marca, no lugar da foto ou ilustração da página. */
function ImagemDeExemplo() {
  return (
    <div aria-hidden className="grid aspect-[4/3] w-full place-items-center rounded-lg border border-border bg-[linear-gradient(135deg,var(--primary-muted),var(--card)_70%)]">
      <span className="grid size-24 place-items-center rounded-full bg-card shadow-sm">
        <Sparkles className="size-10 text-primary-text" />
      </span>
    </div>
  );
}

/** Hero de exemplo, com rolagem própria: selo, título, frase, ação e foto; a seção seguinte fica no branco da aba. */
function ExemploDeHero({ comCabecalho = false, comCartoes = false, imagemSempre = false, prefixo }: { comCabecalho?: boolean; comCartoes?: boolean; imagemSempre?: boolean; prefixo: string }) {
  const { t } = useI18n();
  const caixa = useRef<HTMLDivElement>(null);
  const larga = useLarguraMinima(768);
  const alvo = `${prefixo}-proxima`;
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card">
      <div ref={caixa} role="region" aria-label={t("Hero example (scrolls inside)", "Exemplo de hero (rola por dentro)")} tabIndex={0} className="max-h-[44rem] overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
        {comCabecalho && (
          <CabecalhoDoSite
            raiz={caixa}
            tela={larga ? "computador" : "celular"}
            esconderAoRolar={false}
            transparenteNoTopo={false}
            itens={[
              { id: "inicio", rotulo: t("Home", "Início"), href: `#${alvo}` },
              { id: "servicos", rotulo: t("Services", "Serviços"), href: `#${alvo}` },
              { id: "contato", rotulo: t("Contact", "Contato"), href: `#${alvo}` },
            ]}
            atual="inicio"
            inicioHref={`#${alvo}`}
            acao={{ rotulo: t("Talk to us", "Fale conosco"), href: `#${alvo}` }}
          />
        )}
        <HeroComAba
          raiz={caixa}
          tela={larga ? "computador" : "celular"}
          telaCheia={false}
          sobePorCima={false}
          className={FUNDO_DO_HERO}
          rotulo={t("Learn more", "Saiba mais")}
          alvo={`#${alvo}`}
          classNamePainel={larga ? "px-10 pt-12" : "px-6 pt-8"}
        >
          <div className="@container">
          <div className={larga ? "grid items-center gap-8 @3xl:grid-cols-2" : "grid gap-6"}>
            <div className="flex flex-col items-start gap-4">
              <span data-parte="selo"><SeloSecao size="sm">{t("Example studio", "Estúdio de exemplo")}</SeloSecao></span>
              <Heading level={3} size="hero" data-parte="titulo" className="[text-wrap:balance]">
                {t("Ideas that become **results**", "Ideias que viram **resultados**")}
              </Heading>
              <p data-parte="texto" className="m-0 max-w-xl text-body leading-relaxed text-muted-foreground [text-wrap:pretty]">
                {t("Example text: one sentence that says what the page offers, in plain words.", "Texto de exemplo: uma frase que diz o que a página oferece, em palavras simples.")}
              </p>
              <span data-parte="acao"><Button>{t("Book a conversation", "Agendar conversa")}</Button></span>
            </div>
            {(larga || imagemSempre) && (
              <div data-parte="midia" className={imagemSempre ? "relative isolate" : "relative isolate hidden @3xl:block"}>
                <ImagemDeExemplo />
                {comCartoes && (
                  <>
                    <CartaoFlutuante className="absolute -left-4 top-6" icone={<PenTool />} titulo={t("Design", "Design")} estado={t("Prototype in review", "Protótipo em revisão")} />
                    <CartaoFlutuante className="absolute -right-4 bottom-6" atraso={0.6} tom="info" icone={<Search />} titulo={t("Research", "Pesquisa")} estado={t("Interviews this week", "Entrevistas nesta semana")} />
                  </>
                )}
              </div>
            )}
          </div>
          </div>
        </HeroComAba>
        <section id={alvo} tabIndex={-1} data-parte="secao-seguinte" className="px-6 py-8 focus:outline-none sm:px-10">
          <h3 className="text-h4 font-bold text-foreground">{t("Next section", "Seção seguinte")}</h3>
          <p className="mt-2 max-w-xl text-body text-muted-foreground">{t("In the same white as the tab: the two read as one piece.", "No mesmo branco da aba: as duas viram uma peça só.")}</p>
        </section>
        <div aria-hidden className="space-y-4 px-6 pb-10 sm:px-10">
          {[0, 1, 2].map(i => <div key={i} className="h-16 rounded-lg border border-border bg-card" />)}
        </div>
      </div>
    </div>
  );
}

export function HeroShowcase() {
  const { t } = useI18n();
  const s = useSecoesDoHeroComAba();
  return (
    <div id="hero" className="scroll-mt-32 pb-16">
      <SectionHeader
        title="Hero"
        description={t(
          "The opening of public pages: the first screen, with what the page offers, one main action and the Learn more tab that leads to the rest.",
          "A abertura das páginas públicas: a primeira tela, com o que a página oferece, uma ação principal e a aba Saiba mais, que leva ao resto.",
        )}
      />
      <PartesDoComponente
        prefixo="hero"
        partes={{
          "visao-geral": (
            <>
              <TextoDaParte>
                <p>{t(
                  "The hero is the first thing a person sees on a landing page or site page. It sits right below the global header and fills the first screen: a large rounded panel with a label, the title, one sentence, the main action and, on the computer, an image. At the bottom centre, the Learn more tab, cut out in the colour of the next section, invites the person to keep reading.",
                  "O hero é a primeira coisa que a pessoa vê numa landing page ou numa página de site. Fica logo abaixo do header global e ocupa a primeira tela: um painel grande e arredondado com selo, título, uma frase, a ação principal e, no computador, uma imagem. No centro da base, a aba Saiba mais, recortada na cor da seção seguinte, convida a continuar a leitura.",
                )}</p>
                <p>{t("Main component:", "Componente principal:")} <Mono>ui/hero-com-aba.tsx</Mono> (HeroComAba, AbaSaibaMais). {t("In plain HTML pages:", "Em páginas de HTML puro:")} <Mono>ui/ligar-hero-com-aba.ts</Mono> (ligarHeroComAba).</p>
              </TextoDaParte>
              <ExemploDeHero comCabecalho prefixo="hero-visao" />
            </>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <LayoutTemplate />, titulo: t("Landing pages", "Landing pages"), texto: t("The opening of a page that presents an offer or a programme.", "A abertura de uma página que apresenta uma oferta ou um programa.") },
                { icone: <Compass />, titulo: t("Main site pages", "Páginas principais do site"), texto: t("Home and the pages people reach first, with one main action.", "A página inicial e as páginas por onde as pessoas chegam, com uma ação principal.") },
                { icone: <Megaphone />, titulo: t("Campaigns", "Campanhas"), texto: t("A short invitation with one action, before the details.", "Um convite curto com uma ação, antes dos detalhes.") },
              ]}
              naoUsar={[
                t("Screens after login: they open with the page header (Page structure › Page header).", "Telas depois do login: elas abrem com o cabeçalho interno (Estrutura de página › Cabeçalho interno)."),
                t("In the middle of a page: the hero only opens the page; inside it, use sections.", "No meio da página: o hero só abre a página; dentro dela, use seções."),
                t("Long text pages (terms, policies): they open with a simple title.", "Páginas de texto longo (termos, políticas): elas abrem com um título simples."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa largo
              rotulo={t("Hero on the computer", "Hero no computador")}
              exemplo={<ExemploDeHero imagemSempre prefixo="hero-anatomia" />}
              partes={[
                { nome: t("Panel", "Painel"), descricao: t("The rounded background of the hero, in a token colour.", "O fundo arredondado do hero, numa cor de token."), seletor: ".ds-hero-com-aba-painel" },
                { nome: t("Label", "Selo"), descricao: t("Optional: the subject of the page, in a few words.", "Opcional: o assunto da página, em poucas palavras."), seletor: '[data-parte="selo"]' },
                { nome: t("Title", "Título"), descricao: t("Heading size hero; the key expression in the brand colour.", "Heading tamanho hero; a expressão-chave na cor da marca."), seletor: '[data-parte="titulo"]' },
                { nome: t("Sentence", "Frase"), descricao: t("One sentence that explains the page.", "Uma frase que explica a página."), seletor: '[data-parte="texto"]' },
                { nome: t("Main action", "Ação principal"), descricao: t("One filled button.", "Um botão cheio."), seletor: '[data-parte="acao"]' },
                { nome: t("Image", "Imagem"), descricao: t("Computer only: photo or illustration on the right.", "Só no computador: foto ou ilustração à direita."), seletor: '[data-parte="midia"]' },
                { nome: t("Learn more tab", "Aba Saiba mais"), descricao: t("Bottom centre, in the colour of the next section.", "Centro da base, na cor da seção seguinte."), seletor: '[data-slot="aba-saiba-mais"]' },
                { nome: t("Next section", "Seção seguinte"), descricao: t("The same colour as the tab: the two read as one piece.", "Da mesma cor da aba: as duas viram uma peça só."), seletor: '[data-parte="secao-seguinte"]' },
              ]}
            />
          ),
          atributos: (
            <TabelaDeAtributos
              legenda={t("Attributes of the hero", "Atributos do hero")}
              atributos={[
                { prop: "children", nome: t("Content", "Conteúdo"), uso: "obrigatorio", descricao: t("Label, title, sentence, action and image.", "Selo, título, frase, ação e imagem.") },
                { prop: "alvo", nome: t("Target", "Alvo"), uso: "opcional", descricao: t("id of the next section; without it, the element right after the hero.", "id da seção seguinte; sem ele, o elemento logo depois do hero.") },
                { prop: "rotulo", nome: t("Tab text", "Texto da aba"), uso: "opcional", descricao: t("Text of the tab.", "Texto da aba."), padrao: "Saiba mais" },
                { prop: "corDaAba", nome: t("Tab colour", "Cor da aba"), uso: "opcional", descricao: t("Colour of the next section, by token.", "Cor da seção seguinte, por token."), padrao: "var(--card)" },
                { prop: "fundo", nome: t("Panel colour", "Cor do painel"), uso: "opcional", descricao: t("By token.", "Por token."), padrao: t("page grey", "cinza da página") },
                { prop: "telaCheia", nome: t("Full screen", "Tela cheia"), uso: "opcional", descricao: t("The hero fills the first screen and ends at the fold.", "O hero ocupa a primeira tela e termina na dobra."), padrao: "true" },
                { prop: "sobePorCima", nome: t("Card rises over", "Cartão sobe por cima"), uso: "opcional", descricao: t("Phone and tablet: the next section rises over the hero, in two states.", "Celular e tablet: a seção seguinte sobe por cima do hero, em dois estados."), padrao: "true" },
                { prop: "espiada", nome: t("Peek", "Espiada"), uso: "opcional", descricao: t("Leaves 96 px of the next section at the fold (exception; see Good practices).", "Deixa 96 px da seção seguinte na dobra (exceção; veja Boas práticas)."), padrao: "false" },
                { prop: "topo", nome: t("Above the hero", "Acima do hero"), uso: "opcional", descricao: t("Height of what sits above the hero, so the tab lands on the fold.", "Altura do que fica acima do hero, para a aba cair na dobra."), padrao: "auto" },
                { prop: "deslocamento", nome: t("Fixed header", "Cabeçalho fixo"), uso: "opcional", descricao: t("Height of the fixed header; the card sticks 8 px below it.", "Altura do cabeçalho fixo; o cartão gruda 8 px abaixo dele."), padrao: "auto" },
                { prop: "tela", nome: t("Layout", "Desenho"), uso: "opcional", descricao: t("\"celular\" or \"computador\" fix one layout (demonstrations).", "\"celular\" ou \"computador\" fixam um desenho (demonstrações)."), padrao: "auto" },
                { prop: "raiz", nome: t("Scroll container", "Contêiner de rolagem"), uso: "condicional", descricao: t("When the hero is inside a box with its own scroll.", "Quando o hero está numa caixa com rolagem própria.") },
                { prop: "classNamePainel", nome: t("Panel class", "Classe do painel"), uso: "opcional", descricao: t("Spacing of the content inside the panel.", "Espaçamento do conteúdo dentro do painel.") },
              ]}
            />
          ),
          variacoes: (
            <div className="space-y-6">
              <TextoDaParte><p>{s.variacoes}</p></TextoDaParte>
              {s.demoComputador}
              {s.demoCelular}
            </div>
          ),
          combinacoes: (
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Page opening", "Abertura de página"), atributos: ["CabecalhoDoSite", "HeroComAba"], quando: t("Every landing page: the global header above, the hero filling the first screen.", "Toda landing page: o header global em cima e o hero ocupando a primeira tela.") },
                { nome: t("With anchor menu", "Com menu de âncoras"), atributos: ["HeroComAba", "MenuDeAncoras"], quando: t("Long pages: the anchor menu comes right after the hero and sticks.", "Páginas longas: o menu de âncoras vem logo depois do hero e gruda.") },
                { nome: t("With floating cards", "Com cartões flutuantes"), atributos: ["HeroComAba", "CartaoFlutuante", "LuzesDifusas"], quando: t("When the image needs context: small cards over the photo, lights behind it.", "Quando a imagem precisa de contexto: cartõezinhos sobre a foto e luzes atrás dela.") },
                { nome: t("With action pill", "Com pílula de ação"), atributos: ["HeroComAba", "PilulaDeAcao"], quando: t("The hero action comes back as a pill when the hero leaves the screen.", "A ação do hero volta como pílula quando o hero sai da tela.") },
              ]}
            />
          ),
          estados: <DataTable head={[t("State", "Estado"), t("What happens", "O que acontece")]} rows={s.estados} />,
          responsividade: s.medidas,
          acessibilidade: (
            <div className="space-y-6">
              <TextoDaParte><p>{s.acessibilidade}</p></TextoDaParte>
              <ListaVerificada itens={[
                t("One h1 per page: on a real page, the hero title is the h1.", "Um h1 por página: numa página de verdade, o título do hero é o h1."),
                t("A decorative image has an empty alt; floating cards are decorative and stop with reduced motion.", "Imagem decorativa tem alt vazio; os cartões flutuantes são decoração e param com menos movimento."),
                t("Text over the panel keeps at least 4.5:1 of contrast.", "O texto sobre o painel mantém contraste de pelo menos 4,5:1."),
              ]} />
            </div>
          ),
          "boas-praticas": <BoasPraticas faca={s.faca} naoFaca={s.naoFaca} />,
          exemplos: (
            <div className="space-y-6">
              <MolduraDoExemplo rotulo={t("With floating cards (computer)", "Com cartões flutuantes (computador)")}>
                <ExemploDeHero comCartoes prefixo="hero-exemplo-cartoes" />
              </MolduraDoExemplo>
              <ListaVerificada itens={[
                t("Label: the subject in two or three words (\"Example studio\").", "Selo: o assunto em duas ou três palavras (\"Estúdio de exemplo\")."),
                t("Title: a promise in up to eight words, with the key expression highlighted.", "Título: uma promessa em até oito palavras, com a expressão-chave em destaque."),
                t("Action: a verb that says what happens (\"Book a conversation\").", "Ação: um verbo que diz o que acontece (\"Agendar conversa\")."),
              ]} />
            </div>
          ),
          especificacoes: (
            <div className="space-y-6">
              <ListaVerificada colunas={1} itens={[
                t("Title: Heading size \"hero\" (--text-h2, --text-h1 from 640 px, --text-display-lg from 1024 px), line height 1.1.", "Título: Heading tamanho \"hero\" (--text-h2, --text-h1 a partir de 640 px, --text-display-lg a partir de 1024 px), entrelinha 1,1."),
                t("Panel colour --hero-fundo (default: the page grey); tab colour --hero-aba-cor (default --card).", "Cor do painel --hero-fundo (padrão: o cinza da página); cor da aba --hero-aba-cor (padrão --card)."),
                t("Gap below the header --hero-folga (8 px); peek --hero-espiada (96 px); header height --altura-cabecalho.", "Folga abaixo do cabeçalho --hero-folga (8 px); espiada --hero-espiada (96 px); altura do cabeçalho --altura-cabecalho."),
                t("Card motion: --duration-xslow and --ease-in-out; arrow turn: --duration-normal; off with reduced motion.", "Movimento do cartão: --duration-xslow e --ease-in-out; giro da seta: --duration-normal; desligados com menos movimento."),
                t("Tab hover: arrow capsule in --accent; focus: 2 px inner outline in --primary.", "Hover da aba: cápsula da seta em --accent; foco: contorno interno de 2 px em --primary."),
              ]} />
              <div className="space-y-2">
                <p className="m-0 text-body-sm font-semibold text-foreground">React</p>
                <CodeBlock>{s.api}</CodeBlock>
              </div>
              <div className="space-y-2">
                <p className="m-0 text-body-sm font-semibold text-foreground">{t("Plain HTML pages (the same classes)", "Páginas de HTML puro (as mesmas classes)")}</p>
                <CodeBlock>{s.html}</CodeBlock>
              </div>
            </div>
          ),
        }}
      />
    </div>
  );
}
