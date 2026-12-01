import React from "react";
import { BarChart3, BookOpen, Briefcase, Building, Code2, Database, Factory, GraduationCap, Handshake, HeartPulse, Landmark, LayoutGrid, LayoutTemplate, Leaf, Lightbulb, Megaphone, MessageCircle, Monitor, Network, Package, PenTool, Search, ShoppingBag, Sparkles, TrendingUp, Truck, Users, CircleCheck } from "lucide-react";
import { useI18n } from "../../i18n";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./shared/SectionBlock";
import { SecaoBotaoWhatsApp, SecaoCardDeRedeSocial, SecaoLinkDeRedeSocial, SecaoPilulaDeDestaque } from "./shared/SecoesRedesEDestaques";
import { CardDeDepoimento } from "../ui/card-de-depoimento";
import { CardDeArtigo } from "../ui/card-de-artigo";
import { FaixaDeLogos } from "../ui/faixa-de-logos";
import { Citacao } from "../ui/citacao";
import { CartaoFlutuante } from "../ui/cartao-flutuante";
import { Simulacao, MockDeCampo } from "../ui/simulacao";
import { DiagramaDeEcossistema } from "../ui/diagrama-de-ecossistema";
import { GradeDeCampos } from "../ui/campo";
import { LinkSaibaMais } from "../ui/link-saiba-mais";
import { Prosa } from "../ui/prosa";
import { LuzesDifusas } from "../ui/luzes-difusas";
import { GlassScene } from "../ui/glass-card";
import { BarraDeNumeros } from "../ui/barra-de-numeros";
import { CardDeNavegacao } from "../ui/card-de-navegacao";
import { Conversa, BalaoDaConversa, IndicadorDeDigitacao } from "../ui/conversa";
import { ChipDeEstado } from "../ui/chip-de-estado";
import { Logo } from "../ui/logo";
import { GradeDeCards, ItemDaGrade } from "../ui/grade-de-cards";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { SecaoBeneficiosDosDoisLados } from "./shared/SecaoBeneficiosDosDoisLados";
import { SecaoListaDePilares } from "./shared/SecaoListaDePilares";
import { SecaoCardDeConvite } from "./shared/SecaoCardDeConvite";

/* Seções do site: peças das páginas do site do estúdio. Todo o conteúdo é de exemplo. */

const BASE = import.meta.env.BASE_URL;
const FOTO = `${BASE}fotos/projeto-piloto-hero.webp`;

function logoDeExemplo(texto: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="40"><rect width="160" height="40" rx="8" fill="#E4E9F0"/><text x="80" y="25" font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#283043">${texto}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Logo de exemplo branco e sem fundo (como um logo pensado para fundo escuro): some no fundo claro sem a silhueta.
function logoBrancoDeExemplo(texto: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="40"><text x="80" y="26" font-family="sans-serif" font-size="18" font-weight="800" text-anchor="middle" fill="white">${texto}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function SecoesDoSiteShowcase() {
  const { t } = useI18n();
  // Textos e cargos de tamanhos diferentes, para mostrar a regra da mesma altura e o cargo em até duas linhas.
  const textoCurto = t(
    "Example testimonial: on the site this text comes from the public recommendation, with permission from who wrote it.",
    "Depoimento de exemplo: no site, este texto vem da recomendação pública, com a autorização de quem escreveu.",
  );
  const textoLongo = t(
    "A longer example testimonial: it tells how the work was done, what changed for the team and why the person recommends it. On the site, the text comes from the public recommendation, with permission from who wrote it.",
    "Um depoimento de exemplo mais longo: conta como o trabalho foi feito, o que mudou para o time e por que a pessoa recomenda. No site, o texto vem da recomendação pública, com a autorização de quem escreveu.",
  );
  const depoimentos = [
    { i: 1, texto: textoLongo, cargo: t("Role at an example company", "Cargo numa empresa de exemplo") },
    { i: 2, texto: textoCurto, cargo: t("Example role | Product | Innovation | Operations | Leadership | Automation | Artificial intelligence | Customer loyalty | 25 years in IT | 15 years in business", "Cargo de exemplo | Produto | Inovação | Operações | Liderança | Automação | Inteligência artificial | Fidelização | 25 anos de TI | 15 anos em negócios") },
    { i: 3, texto: textoCurto, cargo: t("Example role", "Cargo de exemplo") },
    { i: 4, texto: textoLongo, cargo: t("Role at an example company", "Cargo numa empresa de exemplo") },
  ].map(({ i, texto, cargo }) => ({ nome: t(`Example person ${i}`, `Pessoa de exemplo ${i}`), cargo, foto: `${BASE}avatares/avatar-${i}.svg`, texto }));
  return (
    <div className="space-y-20">
      <SectionBlock
        id="secoes-depoimentos"
        titulo={t("Testimonial card", "Card de depoimento")}
        quando={t(
          "The standard testimonial card: grey quote icon, the testimonial first, a divider and the person at the bottom (photo, name and role and, optionally, the origin). Home page and presentation pages. In a Carousel: one at a time on phones, two on tablets, three on desktop. Rules: cards side by side always have the same height, set by the longest testimonial, with the person pinned to the bottom so the dividers line up; the role takes at most two lines, with an ellipsis at the end of the second (no tooltip; screen readers read the full role). Hover: the same animation as the card with light (the \"Scope of work\" card of the Projeto Piloto): a soft brand-colour light follows the cursor inside the card and the card rises 6 px with a shadow, with no lit border (mouse only; nothing on touch; keyboard focus on a link inside lights it up still; with reduced motion, the card does not rise and the light stays still). Same component and API in the FindLook DS (there with profile, store and rating, which the studio site does not use).",
          "O card padrão de depoimento: aspas em cinza, o depoimento primeiro, um divisor e a pessoa embaixo (foto, nome e cargo e, se quiser, a origem). Página inicial e páginas de apresentação. No Carousel: um por vez no celular, dois no tablet, três no computador. Regras: os cards lado a lado têm sempre a mesma altura, a do maior depoimento, com a pessoa presa embaixo, então os divisores ficam na mesma linha; o cargo ocupa no máximo duas linhas, com reticências no fim da segunda (sem dica; os leitores de tela leem o cargo inteiro). Hover: a mesma animação do card com luz (o card do \"Escopo de atuação\" do Projeto Piloto): uma luz suave na cor da marca segue o cursor por dentro do card e o card sobe 6 px com sombra, sem contorno aceso (só com mouse; no toque, nada; foco pelo teclado num link dentro dele acende a luz parada; com menos movimento, o card não sobe e a luz fica parada). Mesmo componente e API no DS FindLook (lá com perfil, loja e nota, que o site do estúdio não usa).",
        )}
        arquivo="ui/card-de-depoimento.tsx · styles/theme.css (.ds-card-depoimento)"
        nomes={["CardDeDepoimento"]}
        api={`<CardDeDepoimento nome="…" cargo="…" foto="/img/…webp" origem="Recomendação no LinkedIn">
  “Texto do depoimento com <strong>o trecho principal</strong>.”
</CardDeDepoimento>`}
        faca={[t("Only real testimonials, with permission.", "Só depoimentos reais, com autorização."), t("Put the cards straight in a grid, a flex track or a Carousel: they stretch to the tallest one. In a GradeDeCards, use layout=\"grade\".", "Ponha os cards direto numa grade, numa trilha flex ou no Carousel: eles esticam até o mais alto. Numa GradeDeCards, use layout=\"grade\"."), t("In plain HTML pages, use the same classes (.ds-card-depoimento and its parts).", "Nas páginas de HTML puro, use as mesmas classes (.ds-card-depoimento e suas partes)."), t("In a carousel or scrolling track, leave 16 px above and 80 px below the cards, before the controls, so the lift and the shadow are not cut.", "Num carrossel ou numa trilha com rolagem, deixe 16 px em cima e 80 px embaixo dos cards, antes dos controles, para a subida e a sombra não serem cortadas.")]}
        naoFaca={[t("Don't put a resting shadow on the cards: border only.", "Não ponha sombra parada nos cards: só borda."), t("Don't light up the border on hover: only the light and the lift.", "Não acenda a borda no hover: só a luz e a subida."), t("Don't set a fixed height or align the cards to the top: the tallest testimonial sets the height of all.", "Não fixe a altura nem alinhe os cards pelo topo: o maior depoimento define a altura de todos."), t("Don't show the full role in the browser's title balloon or in a tooltip: two lines are enough.", "Não mostre o cargo inteiro no balão do navegador (title) nem numa dica: duas linhas bastam."), t("Don't rebuild the card by hand in the page.", "Não refaça o card à mão na página.")]}
      >
        <div data-demo="depoimentos-dm">
        <Carousel opts={{ align: "start" }} className="px-0">
          {/* 16 px em cima e 80 px embaixo: a subida de 6 px e a sombra do hover não são cortadas pelo carrossel */}
          <CarouselContent className="pt-4 pb-20">
            {depoimentos.map(d => (
              <CarouselItem key={d.nome} className="basis-[88%] sm:basis-1/2 lg:basis-1/3">
                <CardDeDepoimento nome={d.nome} cargo={d.cargo} foto={d.foto} origem={t("Example origin", "Origem de exemplo")}>
                  “{d.texto} <strong>{t("Key passage in bold.", "Trecho principal em negrito.")}</strong>”
                </CardDeDepoimento>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-3">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
        </div>
        <div className="space-y-2" data-demo="depoimentos-dm-escuro">
          <h3 className="text-body-sm font-semibold text-foreground">{t("In the dark theme: glass", "No tema escuro: vidro")}</h3>
          <p className="m-0 text-body-sm text-muted-foreground">{t("In the dark theme the card is the glass of the card with light (the same as the Projeto Piloto scope cards), with the dark-theme light on hover. The light theme does not change.", "No tema escuro, o card é o vidro do card com luz (o mesmo dos cards do escopo do Projeto Piloto), com a luz do tema escuro no hover. O tema claro não muda.")}</p>
          <GlassScene dark className="grid gap-6 pt-8 pb-16 sm:grid-cols-2">
            {depoimentos.slice(0, 2).map(d => (
              <CardDeDepoimento key={d.nome} nome={d.nome} cargo={d.cargo} foto={d.foto} origem={t("Example origin", "Origem de exemplo")}>
                “{d.texto} <strong>{t("Key passage in bold.", "Trecho principal em negrito.")}</strong>”
              </CardDeDepoimento>
            ))}
          </GlassScene>
        </div>
        <div className="space-y-2">
          <h3 className="text-body-sm font-semibold text-foreground">{t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)")}</h3>
          <CodeBlock>{`<figure class="ds-card-depoimento ds-com-luz ds-com-luz--sem-contorno">
  <span class="ds-luz-cursor" aria-hidden="true"></span>
  <blockquote class="ds-card-depoimento__texto">
    <span class="ds-card-depoimento__topo"><svg class="ds-card-depoimento__aspas" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">(ícone Quote da Lucide)</svg></span>
    “Texto do depoimento com <strong>o trecho principal</strong>.”
  </blockquote>
  <figcaption class="ds-card-depoimento__pessoa">
    <img class="ds-card-depoimento__foto" src="/img/…webp" alt="" loading="lazy">
    <span class="ds-card-depoimento__quem">
      <span class="ds-card-depoimento__nome">Nome</span>
      <span class="ds-card-depoimento__cargo">Cargo</span>
      <span class="ds-card-depoimento__origem">Recomendação no LinkedIn</span>
    </span>
  </figcaption>
</figure>
<script type="module">import { ligarLuzDoCursor } from "…/ui/ligar-luz-do-cursor"; ligarLuzDoCursor();</script>`}</CodeBlock>
          <p className="m-0 text-body-sm text-muted-foreground">{t("Without a photo: <span class=\"ds-card-depoimento__iniciais\" aria-hidden=\"true\">DM</span> in place of the img. The origin line is optional.", "Sem foto: <span class=\"ds-card-depoimento__iniciais\" aria-hidden=\"true\">DM</span> no lugar do img. A linha da origem é opcional.")}</p>
        </div>
      </SectionBlock>

      <SectionBlock
        id="secoes-artigos"
        titulo={t("Article card", "Card de artigo")}
        quando={t(
          "Articles and insights: photo, category and date, title, summary, reading time and “Read article” at the bottom right. One highlight per section, horizontal or vertical for the rest.",
          "Artigos e insights: foto, categoria e data, título, resumo, tempo de leitura e “Ler artigo” no canto inferior direito. Um destaque por seção; horizontal ou vertical para os outros.",
        )}
        arquivo="ui/card-de-artigo.tsx"
        nomes={["CardDeArtigo"]}
        api={`<CardDeArtigo formato="destaque" titulo="…" href="…" resumo="…" imagem="…" alt="…" categoria="Business design" data="01/09/2026" tempoDeLeitura="10 min de leitura" selo="Mais recente" novaAba />`}
      >
        <div className="grid gap-6">
          <CardDeArtigo formato="destaque" selo={t("Most recent", "Mais recente")} titulo={t("Example title of a highlighted article", "Título de exemplo de um artigo em destaque")} href="#secoes-artigos" imagem={FOTO} categoria="Business design" data="01/09/2026" tempoDeLeitura={t("10 min read", "10 min de leitura")} resumo={t("Example summary: one or two sentences that make people want to read the article.", "Resumo de exemplo: uma ou duas frases que dão vontade de ler o artigo.")} />
          <GradeDeCards className="md:grid-cols-2 gap-6">
            {[1, 2].map(i => (
              <ItemDaGrade key={i}>
                <CardDeArtigo formato="horizontal" titulo={t(`Example article ${i}`, `Artigo de exemplo ${i}`)} href="#secoes-artigos" imagem={FOTO} categoria={t("Service design", "Design de serviços")} data="03/07/26" tempoDeLeitura={t("8 min read", "8 min de leitura")} resumo={t("Short example summary.", "Resumo curto de exemplo.")} />
              </ItemDaGrade>
            ))}
          </GradeDeCards>
        </div>
      </SectionBlock>

      <SectionBlock
        id="secoes-logos"
        titulo={t("Logo strip", "Faixa de logos")}
        quando={t(
          "Companies served, partners, press: a strip that runs slowly, stops on hover and has a Pause button. With reduced motion it becomes a still grid.",
          "Empresas atendidas, parceiros, imprensa: uma faixa que corre devagar, para com o mouse em cima e tem o botão Pausar. Com menos movimento vira uma grade parada.",
        )}
        arquivo="ui/faixa-de-logos.tsx"
        nomes={["FaixaDeLogos"]}
        api={`<FaixaDeLogos rotulo="Empresas atendidas" logos={[{ nome: "Empresa", src: "/logos/empresa.svg" }]} />
<FaixaDeLogos silhueta … />                                  // todos em silhueta cinza
logos={[{ nome: "Empresa", src: "/logos/branco.svg", silhueta: true }]}   // só este`}
      >
        <ShowcaseCard>
          <FaixaDeLogos rotulo={t("Example companies", "Empresas de exemplo")} logos={["Marca A", "Marca B", "Marca C", "Marca D", "Marca E", "Marca F"].map(n => ({ nome: n, src: logoDeExemplo(n) }))} />
        </ShowcaseCard>
        <ShowcaseCard>
          <p className="mb-2 text-body-sm text-muted-foreground">{t("Silhouette: white or very colourful logos become a flat grey shape (token) on a light background.", "Silhueta (silhueta): logos brancos ou coloridos demais viram uma forma lisa no cinza do token --muted-foreground; ao passar o mouse, ficam no --foreground. Os de exemplo são brancos e sumiriam neste fundo.")}</p>
          <FaixaDeLogos silhueta rotulo={t("Example companies (silhouette)", "Empresas de exemplo (silhueta)")} logos={["Marca G", "Marca H", "Marca I", "Marca J", "Marca K", "Marca L"].map(n => ({ nome: n, src: logoBrancoDeExemplo(n) }))} />
        </ShowcaseCard>
      </SectionBlock>

      <SectionBlock
        id="secoes-citacao"
        titulo={t("Quote", "Citação")}
        quando={t(
          "A sentence from someone in the spotlight: “text” size inside running text (bar on the left), “highlight” size alone in a section.",
          "Uma frase de alguém em destaque: tamanho “texto” no meio do texto corrido (barra à esquerda), tamanho “destaque” sozinha numa seção.",
        )}
        arquivo="ui/citacao.tsx"
        nomes={["Citacao"]}
        api={`<Citacao autor="Nome" papel="Cargo">Frase dita pela pessoa.</Citacao>
<Citacao tamanho="destaque" autor="Nome" papel="Cargo">Frase em destaque.</Citacao>`}
      >
        <GradeDeCards className="md:grid-cols-2 gap-4">
          <ItemDaGrade>
            <ShowcaseCard className="h-full"><Citacao autor={t("Example person", "Pessoa de exemplo")} papel={t("Participant", "Participante")}>{t("Example quote in the middle of a text.", "Citação de exemplo no meio de um texto.")}</Citacao></ShowcaseCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <ShowcaseCard className="h-full"><Citacao tamanho="destaque" autor={t("Example person", "Pessoa de exemplo")} papel={t("Client", "Cliente")}>{t("An example sentence highlighted on its own.", "Uma frase de exemplo em destaque, sozinha.")}</Citacao></ShowcaseCard>
          </ItemDaGrade>
        </GradeDeCards>
      </SectionBlock>

      <SecaoListaDePilares id="secoes-pilares" />

      {/* Conteúdo real do Projeto Piloto (página projeto-piloto do site), com o título atual. */}
      <SecaoBeneficiosDosDoisLados
        id="secoes-beneficios"
        lados={[
          { id: "empresa", rotulo: t("For your company", "Para sua empresa"), icone: <Building />,
            titulo: t("More clarity to make decisions that drive your business.", "Mais clareza para tomar decisões que impulsionam seu negócio."),
            itens: [t("Specialised diagnosis", "Diagnóstico especializado"), t("Identification of frictions and opportunities", "Identificação de fricções e oportunidades"), t("Prioritised recommendations for decisions and concrete improvements", "Recomendações priorizadas para decisões e melhorias concretas")] },
          { id: "studio", rotulo: t("For the Studio", "Para o Studio"), icone: <Sparkles />,
            titulo: t("Experience that broadens our practice.", "Experiência que amplia nossa prática."),
            itens: [t("Work across different sectors and contexts", "Atuação em diferentes setores e contextos"), t("Continuous evolution of methods and tools", "Evolução contínua de métodos e ferramentas"), t("The chance to document case studies, with authorisation", "Possibilidade de documentar estudos de caso, mediante autorização")] },
        ]}
        api={`<BeneficiosDosDoisLados
  lados={[
    { id: "empresa", rotulo: "Para sua empresa", icone: <Building />,
      titulo: "Mais clareza para tomar decisões que impulsionam seu negócio.",
      itens: ["Diagnóstico especializado", "Identificação de fricções e oportunidades", "Recomendações priorizadas para decisões e melhorias concretas"] },
    { id: "studio", rotulo: "Para o Studio", icone: <Sparkles />,
      titulo: "Experiência que amplia nossa prática.",
      itens: ["Atuação em diferentes setores e contextos", "Evolução contínua de métodos e ferramentas", "Possibilidade de documentar estudos de caso, mediante autorização"] },
  ]}
/>`}
        html={`<div class="ds-beneficios-lados">
  <div class="ds-beneficios-lados__card">
    <div class="ds-beneficios-lados__alternador" role="radiogroup" aria-label="Benefícios">
      <label class="ds-beneficios-lados__opcao">
        <input type="radio" name="beneficios-piloto" value="empresa" checked>
        <svg aria-hidden="true"><!-- ícone Building --></svg><span>Para sua empresa</span>
      </label>
      <label class="ds-beneficios-lados__opcao">
        <input type="radio" name="beneficios-piloto" value="studio">
        <svg aria-hidden="true"><!-- ícone Sparkles --></svg><span>Para o Studio</span>
      </label>
    </div>
    <div class="ds-beneficios-lados__lados">
      <div class="ds-beneficios-lados__lado">
        <div class="ds-beneficios-lados__cabecalho">
          <span class="ds-beneficios-lados__base" aria-hidden="true"><svg><!-- Building --></svg></span>
          <p class="ds-beneficios-lados__rotulo">Para sua empresa</p>
        </div>
        <h3 class="ds-beneficios-lados__titulo">Mais clareza para tomar decisões que impulsionam seu negócio.</h3>
        <ul class="ds-beneficios-lados__lista">
          <li><svg class="ds-beneficios-lados__check" aria-hidden="true"><!-- CircleCheckBig --></svg><span>Diagnóstico especializado</span></li>
          …
        </ul>
      </div>
      <div class="ds-beneficios-lados__divisor" aria-hidden="true"></div>
      <div class="ds-beneficios-lados__lado">…Para o Studio…</div>
    </div>
  </div>
</div>`}
      />

      <SecaoCardDeConvite id="secoes-convite" />

      <SectionBlock
        id="secoes-flutuantes"
        titulo={t("Floating card and diffuse lights", "Cartão flutuante e luzes difusas")}
        quando={t(
          "CartaoFlutuante: small context cards over a hero photo, floating slowly. LuzesDifusas (from the FindLook DS): blurred brand lights behind a dark section or the hero photo. Both are decoration and stop with reduced motion.",
          "CartaoFlutuante: cartõezinhos de contexto sobre a foto do hero, flutuando devagar. LuzesDifusas (do DS da FindLook): luzes desfocadas da marca atrás de uma seção escura ou da foto do hero. Os dois são decoração e param com menos movimento.",
        )}
        arquivo="ui/cartao-flutuante.tsx · ui/luzes-difusas.tsx"
        nomes={["CartaoFlutuante", "LuzesDifusas"]}
        api={`<div className="relative isolate overflow-hidden">
  <LuzesDifusas variante="esquerda" />
  <img src="…" alt="" />
  <CartaoFlutuante className="absolute left-4 top-8" icone={<PenTool />} titulo="Design & UX" estado="Protótipo em validação" />
</div>`}
      >
        <div className="dark relative isolate grid min-h-[26rem] place-items-center overflow-hidden rounded-xl border border-border bg-graphite-950 p-6">
          <LuzesDifusas variante="esquerda" />
          <div className="relative w-full max-w-sm">
            <img src={FOTO} alt="" className="aspect-[4/5] w-full rounded-xl object-cover" />
            <CartaoFlutuante className="absolute -left-2 top-6 sm:-left-8" icone={<PenTool />} titulo="Design & UX" estado={t("Prototype in validation", "Protótipo em validação")} />
            <CartaoFlutuante className="absolute -right-2 top-1/2 sm:-right-8" atraso={0.6} tom="info" icone={<Search />} titulo={t("Research", "Pesquisa")} estado={t("User interviews", "Entrevistas com usuários")} />
            <CartaoFlutuante className="absolute bottom-6 left-4" atraso={1.2} tom="sucesso" icone={<Code2 />} titulo={t("Technology", "Tecnologia")} estado={t("Integration in progress", "Integração em andamento")} />
          </div>
        </div>
      </SectionBlock>

      <SectionBlock
        id="secoes-simulacao"
        titulo={t("Step simulation", "Simulação em etapas")}
        quando={t(
          "Tells a process in steps with an example screen that changes at each step (From connection to collaboration). Advances by itself while on screen, with Pause; arrows change the topic.",
          "Conta um processo em etapas com uma tela de exemplo que muda a cada etapa (Da conexão à colaboração). Avança sozinha enquanto está na tela, com Pausar; as setas trocam o tópico.",
        )}
        arquivo="ui/simulacao.tsx"
        nomes={["Simulacao", "MockDeCampo", "useCenaAtiva"]}
        api={`<Simulacao intro="Como sua participação acontece" topoDaTela={<><Logo variante="simbolo" className="h-5" />Rede de Parceiros</>}
  topicos={[{ id: "1", titulo: "Faça parte da rede", descricao: "…", cena: <…/> }]} />
// Campos de exemplo dentro da cena (ilustração, não são campos de verdade):
<GradeDeCampos>
  <MockDeCampo rotulo="Nome completo" valor="Pessoa de exemplo" obrigatorio digitar />
  <MockDeCampo rotulo="Senioridade" tipo="selecao" valor="Sênior" opcoes={["Pleno", "Sênior"]} aberta />
  <MockDeCampo rotulo="Setores" tipo="opcoes" opcoes={["Saúde", "Varejo"]} selecionadas={["Saúde"]} largo />
</GradeDeCampos>`}
        faca={[t("Use MockDeCampo for example fields inside the scene.", "Use MockDeCampo para os campos de exemplo dentro da cena: o valor é digitado quando a cena aparece e o leitor de tela lê rótulo e valor de uma vez."), t("All scenes stay in the HTML; only the active one shows.", "Todas as cenas ficam no HTML (buscadores e leitores de tela no servidor); só a ativa aparece.")]}
        naoFaca={[t("Don't put real fields or buttons inside the scene.", "Não ponha campos nem botões de verdade dentro da cena: ela é ilustração."), t("Don't use real people's data.", "Não use dados de pessoas reais.")]}
      >
        <Simulacao
          intro={t("How your participation happens", "Como sua participação acontece")}
          rotulo={t("Partner network demonstration", "Demonstração da Rede de Parceiros")}
          topoDaTela={<><Logo variante="simbolo" className="h-5" /><span className="text-body-sm font-semibold text-foreground">{t("Partner network", "Rede de Parceiros")}</span></>}
          topicos={[
            {
              id: "cadastro", titulo: t("Join the network", "Faça parte da rede"), descricao: t("Register your path, skills and areas.", "Cadastre sua trajetória, competências e áreas de atuação."),
              cena: (
                <div className="mx-auto grid max-w-md gap-4 rounded-lg border border-border bg-card p-4">
                  <p className="text-body font-semibold text-foreground">{t("I want to be a partner", "Quero ser parceiro")}</p>
                  <GradeDeCampos>
                    <MockDeCampo rotulo={t("Full name", "Nome completo")} valor={t("Example person", "Pessoa de exemplo")} obrigatorio digitar />
                    <MockDeCampo rotulo={t("Main specialty", "Especialidade principal")} valor="UX Research" obrigatorio digitar atraso={900} />
                    <MockDeCampo rotulo={t("Seniority", "Senioridade")} tipo="selecao" valor="Sênior" opcoes={["Pleno", "Sênior", "Especialista"]} aberta largo />
                    <MockDeCampo rotulo={t("Sectors", "Setores em que já atuou")} tipo="opcoes" opcoes={["Saúde", "Educação", "Varejo", "Indústria"]} selecionadas={["Saúde", "Varejo"]} largo />
                  </GradeDeCampos>
                </div>
              ),
            },
            {
              id: "match", titulo: t("Finding opportunities", "Identificação de oportunidades"), descricao: t("AI helps match project challenges and profiles, curated by the studio.", "A IA apoia a análise de compatibilidade entre desafios e perfis, com curadoria do Studio."),
              cena: (
                <div className="mx-auto flex max-w-sm items-center gap-3 rounded-lg border border-border bg-card p-4">
                  <img src={`${BASE}avatares/avatar-5.svg`} alt="" className="size-10 rounded-full" />
                  <div className="min-w-0 flex-1"><p className="text-body-sm font-semibold text-foreground">{t("Example person", "Pessoa de exemplo")}</p><p className="text-label text-muted-foreground">UX Research · Sênior</p></div>
                  <ChipDeEstado tom="sucesso" icone={<CircleCheck />}>{t("High match", "Alta compatibilidade")}</ChipDeEstado>
                </div>
              ),
            },
            {
              id: "convite", titulo: t("Invitation and alignment", "Convite e alinhamento"), descricao: t("We talk about interest, availability and scope.", "Conversamos sobre interesse, disponibilidade e escopo."),
              cena: (
                <Conversa className="mx-auto max-w-sm">
                  <BalaoDaConversa autor="eu">{t("Hello! We have a Health challenge that matches your profile. Interested?", "Olá! Temos um desafio em Saúde que combina com o seu perfil. Tem interesse?")}</BalaoDaConversa>
                  <IndicadorDeDigitacao />
                </Conversa>
              ),
            },
          ]}
        />
      </SectionBlock>

      <SectionBlock
        id="secoes-ecossistema"
        titulo={t("Ecosystem diagram", "Diagrama do ecossistema")}
        quando={t(
          "A centre with the parts around it (the partner network wheel): specialities in petals and, on an outer ring, the sectors. From 48 rem of space it is the wheel; below, the same list vertically, with a trunk from the centre and a spoke to each item.",
          "Um centro com as partes em volta (a roda da Rede de Parceiros): as especialidades em pétalas e, num anel de fora, os setores, cada um ligado por uma linha. A partir de 48 rem de espaço, a roda; abaixo, a mesma lista na vertical, com um tronco saindo do centro e um raio para cada item. Entra ao aparecer na tela (parado com menos movimento).",
        )}
        arquivo="ui/diagrama-de-ecossistema.tsx"
        nomes={["DiagramaDeEcossistema"]}
        api={`<DiagramaDeEcossistema rotulo="Ecossistema da Rede de Parceiros"
  centro={{ titulo: "12 setores", descricao: "Expertises conectadas.", icone: <Network /> }}
  rotuloDosItens="Especialidades" itens={[{ id: "design", rotulo: "Design", icone: <PenTool /> }, …]}
  rotuloDoAnelExterno="Setores" anelExterno={[{ id: "saude", rotulo: "Saúde", icone: <HeartPulse /> }, …]} />`}
        faca={[t("Use 6 to 10 short items on the inner ring and up to 12 outside.", "Use de 6 a 10 itens curtos no anel de dentro e até 12 no de fora."), t("Give each ring a name.", "Dê um nome a cada anel (rotuloDosItens, rotuloDoAnelExterno): é a lista que os leitores de tela percorrem.")]}
        naoFaca={[t("Don't make the items links.", "Não transforme os itens em links: o diagrama mostra o conjunto."), t("Don't use it for a sequence: that is the Timeline.", "Não use para uma sequência de passos: isso é a Timeline.")]}
      >
        <ShowcaseCard>
          <DiagramaDeEcossistema
            rotulo={t("Partner network ecosystem", "Ecossistema da Rede de Parceiros")}
            centro={{ titulo: t("12 sectors", "12 setores"), descricao: t("Connected expertise.", "Expertises conectadas."), icone: <Network /> }}
            rotuloDosItens={t("Specialities", "Especialidades")}
            itens={[
              { id: "design", rotulo: "Design", icone: <PenTool /> },
              { id: "dev", rotulo: "Dev", icone: <Code2 /> },
              { id: "dados", rotulo: "Dados", icone: <BarChart3 /> },
              { id: "marketing", rotulo: "Marketing", icone: <Megaphone /> },
              { id: "inovacao", rotulo: "Inovação", icone: <Lightbulb /> },
              { id: "negocios", rotulo: "Negócios", icone: <TrendingUp /> },
              { id: "ia", rotulo: "IA", icone: <Sparkles /> },
              { id: "pesquisa", rotulo: "Pesquisa", icone: <Search /> },
              { id: "ux", rotulo: "UX/UI", icone: <LayoutTemplate /> },
            ]}
            rotuloDoAnelExterno={t("Sectors", "Setores")}
            anelExterno={[
              { id: "saude", rotulo: "Saúde", icone: <HeartPulse /> },
              { id: "hospitalidade", rotulo: "Hospitalidade e Turismo", icone: <Briefcase /> },
              { id: "educacao", rotulo: "Educação", icone: <GraduationCap /> },
              { id: "varejo", rotulo: "Varejo", icone: <ShoppingBag /> },
              { id: "financeiro", rotulo: "Serviços Financeiros", icone: <Database /> },
              { id: "industria", rotulo: "Indústria", icone: <Factory /> },
              { id: "tecnologia", rotulo: "Tecnologia", icone: <Monitor /> },
              { id: "consumo", rotulo: "Bens de Consumo", icone: <Package /> },
              { id: "mobilidade", rotulo: "Mobilidade e Logística", icone: <Truck /> },
              { id: "energia", rotulo: "Energia e Sustentabilidade", icone: <Leaf /> },
              { id: "publico", rotulo: "Setor Público", icone: <Landmark /> },
              { id: "terceiro", rotulo: "Terceiro Setor", icone: <Users /> },
            ]}
          />
        </ShowcaseCard>
      </SectionBlock>

      <SectionBlock
        id="secoes-numeros"
        titulo={t("Numbers and navigation cards", "Números e cards de navegação")}
        quando={t(
          "BarraDeNumeros: three or four real numbers of a section (2 × 2 on phones). CardDeNavegacao: a whole card that leads to another page, with a grey hover and an arrow.",
          "BarraDeNumeros: três ou quatro números reais de uma seção (2 × 2 no celular). CardDeNavegacao: um card inteiro que leva a outra página, com hover cinza e seta.",
        )}
        arquivo="ui/barra-de-numeros.tsx · ui/card-de-navegacao.tsx"
        nomes={["BarraDeNumeros", "CardDeNavegacao"]}
        api={`<BarraDeNumeros itens={[{ valor: "15+", rotulo: "anos de experiência" }]} />
<CardDeNavegacao href="/projeto-piloto/" icone={<LayoutGrid />} titulo="Projeto Piloto" descricao="…" />`}
      >
        <BarraDeNumeros itens={[{ valor: "00", rotulo: t("example number", "número de exemplo") }, { valor: "00", rotulo: t("example number", "número de exemplo") }, { valor: "00", rotulo: t("example number", "número de exemplo") }, { valor: "00", rotulo: t("example number", "número de exemplo") }]} />
        <GradeDeCards className="md:grid-cols-3 gap-4">
          <ItemDaGrade><CardDeNavegacao href="#secoes-numeros" icone={<LayoutGrid />} titulo="Projeto Piloto" descricao={t("A new perspective on your experience challenges.", "Uma nova perspectiva sobre os desafios de experiência do seu negócio.")} /></ItemDaGrade>
          <ItemDaGrade><CardDeNavegacao href="#secoes-numeros" icone={<Handshake />} titulo={t("Partner network", "Rede de Parceiros")} descricao={t("Professionals who join the studio's projects.", "Profissionais que somam aos projetos do Studio.")} /></ItemDaGrade>
          <ItemDaGrade><CardDeNavegacao href="#secoes-numeros" icone={<BookOpen />} titulo={t("Articles", "Artigos")} descricao={t("Thoughts on experience and strategy.", "Reflexões sobre experiência e estratégia.")} /></ItemDaGrade>
        </GradeDeCards>
      </SectionBlock>

      <SectionBlock
        id="secoes-saiba-prosa"
        titulo={t("“Learn more” link and long text", "Link “Saiba mais” e texto longo")}
        quando={t(
          "LinkSaibaMais: the hero handle that invites to scroll (arrow moving gently). Prosa: DS typography for long text written in plain HTML (privacy policy, terms).",
          "LinkSaibaMais: a alça do hero que convida a rolar (seta que se move devagar). Prosa: a tipografia do DS para texto longo escrito em HTML simples (política de privacidade, termos).",
        )}
        arquivo="ui/link-saiba-mais.tsx · ui/prosa.tsx"
        nomes={["LinkSaibaMais", "Prosa"]}
        api={`<LinkSaibaMais href="#rede" />
<Prosa><h2>…</h2><p>…</p><ul><li>…</li></ul></Prosa>`}
      >
        <GradeDeCards className="md:grid-cols-[1fr_2fr] gap-4">
          <ItemDaGrade>
            <ShowcaseCard className="grid h-full place-items-center gap-6">
              <LinkSaibaMais href="#secoes-saiba-prosa">{t("Learn more", "Saiba mais")}</LinkSaibaMais>
              <LinkSaibaMais href="#secoes-saiba-prosa" direcao="direita">{t("See how it works", "Veja como funciona")}</LinkSaibaMais>
            </ShowcaseCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <ShowcaseCard className="h-full">
              <Prosa>
                <h2>{t("1. Example heading", "1. Título de exemplo")}</h2>
                <p>{t("Example paragraph of a long text, such as a privacy policy. ", "Parágrafo de exemplo de um texto longo, como uma política de privacidade. ")}<strong>{t("Important passage.", "Trecho importante.")}</strong> <a href="#secoes-saiba-prosa">{t("Example link", "Link de exemplo")}</a>.</p>
                <h3>{t("Example subheading", "Subtítulo de exemplo")}</h3>
                <ul><li>{t("First item", "Primeiro item")}</li><li>{t("Second item", "Segundo item")}</li></ul>
              </Prosa>
            </ShowcaseCard>
          </ItemDaGrade>
        </GradeDeCards>
      </SectionBlock>
      <SecaoLinkDeRedeSocial />
      <SecaoCardDeRedeSocial />
      <SecaoBotaoWhatsApp />
      <SecaoPilulaDeDestaque />
    </div>
  );
}
