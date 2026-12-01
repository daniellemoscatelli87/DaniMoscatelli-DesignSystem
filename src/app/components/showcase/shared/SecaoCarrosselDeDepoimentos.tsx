import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, CodeBlock } from "./SectionBlock";
import { CardDeDepoimento } from "../../ui/card-de-depoimento";
import { CarrosselDeDepoimentos } from "../../ui/carrossel-de-depoimentos";

/* Carrossel de depoimentos: a documentação do componente, igual nos dois DS (só os exemplos mudam). */
const BASE = import.meta.env.BASE_URL;

export function SecaoCarrosselDeDepoimentos() {
  const { t } = useI18n();
  const curto = t("Example testimonial: on the site, this text comes from the public recommendation, with the writer's permission.", "Depoimento de exemplo: no site, este texto vem da recomendação pública, com a autorização de quem escreveu.");
  const longo = t("A longer example testimonial: it tells how the work was done, what changed for the team and why the person recommends it.", "Um depoimento de exemplo mais longo: conta como o trabalho foi feito, o que mudou para o time e por que a pessoa recomenda.");
  const depoimentos = [1, 2, 3, 4, 5].map(i => ({ nome: t(`Example person ${i}`, `Pessoa de exemplo ${i}`), cargo: t("Example role", "Cargo de exemplo"), foto: `${BASE}avatares/avatar-${((i - 1) % 4) + 1}.svg`, texto: i % 2 ? longo : curto }));
  const cards = depoimentos.map(d => (
    <CardDeDepoimento key={d.nome} nome={d.nome} cargo={d.cargo} foto={d.foto} origem={t("Example origin", "Origem de exemplo")}>
      “{d.texto} <strong>{t("Key passage in bold.", "Trecho principal em negrito.")}</strong>”
    </CardDeDepoimento>
  ));
  return (
    <SectionBlock
      id="secoes-carrossel-depoimentos"
      titulo={t("Testimonial carousel", "Carrossel de depoimentos")}
      quando={t("The testimonial cards side by side, with the arrows below: one per screen on phones (the next one peeks at the edge), two from 640 px and three from 1024 px, all with the same height. The track scrolls sideways (finger, mouse, arrows or keyboard) and stops at the start of each card; each arrow moves one card and is disabled at the start or the end. The room for the hover is part of the component, in both themes: 16 px above the track for the 6 px lift, 96 px below for the shadow (the arrows sit 48 px below the cards) and, at the sides, the track reaches into the section padding (16 px on phones, 24 px from 640 px) and fades out there, so the shadow never ends in a line.", "Os cards de depoimento lado a lado, com as setas embaixo: um por tela no celular (o próximo aparece na borda), dois a partir de 640 px e três a partir de 1024 px, todos com a mesma altura. A trilha rola para o lado (com o dedo, o mouse, as setas ou o teclado) e para no começo de cada card; cada seta anda um card e fica desabilitada no começo ou no fim. O respiro para o hover faz parte do componente, nos dois temas: 16 px em cima da trilha para a subida de 6 px, 96 px embaixo para a sombra (as setas ficam 48 px abaixo dos cards) e, dos lados, a trilha avança sobre o respiro da seção (16 px no celular, 24 px a partir de 640 px) e se apaga aos poucos ali, então a sombra nunca termina numa linha.")}
      arquivo="ui/carrossel-de-depoimentos.tsx · ui/ligar-carrossel-de-depoimentos.ts · styles/theme.css (.ds-carrossel-depoimentos)"
      nomes={["CarrosselDeDepoimentos", "ligarCarrosselDeDepoimentos"]}
      api={`<CarrosselDeDepoimentos rotulo="Depoimentos" textos={{ anterior: "Depoimentos anteriores", proximo: "Próximos depoimentos" }}>
  <CardDeDepoimento nome="…" cargo="…">…</CardDeDepoimento>
  …
</CarrosselDeDepoimentos>`}
      faca={[
        t("Use it whenever testimonials are shown side by side with arrows: it already has the room for the hover and the arrows of the DS.", "Use sempre que os depoimentos aparecem lado a lado com setas: ele já tem o respiro do hover e as setas do DS."),
        t("Leave at least the side room of the section (16 px on phones, 24 px from 640 px): the track uses it for the shadow.", "Deixe pelo menos o respiro dos lados da seção (16 px no celular, 24 px a partir de 640 px): a trilha usa esse espaço para a sombra."),
        t("In plain HTML pages, use the same classes and call ligarCarrosselDeDepoimentos().", "Nas páginas de HTML puro, use as mesmas classes e chame ligarCarrosselDeDepoimentos()."),
      ]}
      naoFaca={[
        t("Don't build the carousel by hand with the Carousel, padding and your own arrows: the room and the navigation would differ from page to page.", "Não monte o carrossel à mão com o Carousel, respiros e setas próprias: o respiro e a navegação ficariam diferentes em cada página."),
        t("Don't add dots, counters or other arrows: the navigation is the two arrows of the DS.", "Não acrescente pontinhos, contador ou outras setas: a navegação são as duas setas do DS."),
        t("Don't put the carousel inside a box that cuts what overflows (overflow: hidden) without room around it.", "Não ponha o carrossel dentro de uma caixa que corta o que passa (overflow: hidden) sem respiro em volta."),
      ]}
    >
      <div className="space-y-2" data-demo="carrossel-depoimentos">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Live: in the page's theme", "Ao vivo: no tema da página")}</h3>
        <CarrosselDeDepoimentos rotulo={t("Example testimonials", "Depoimentos de exemplo")}>{cards}</CarrosselDeDepoimentos>
      </div>
      <div className="space-y-2" data-demo="carrossel-depoimentos-escuro">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Live: dark theme", "Ao vivo: tema escuro")}</h3>
        <div className="dark rounded-lg bg-background px-4 pt-6 pb-8 sm:px-6">
          <CarrosselDeDepoimentos rotulo={t("Example testimonials, dark theme", "Depoimentos de exemplo, tema escuro")}>{cards}</CarrosselDeDepoimentos>
        </div>
      </div>
      <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
        {t("Accessibility: the track is a region with a name, reachable by the keyboard (the arrow keys scroll it); the arrows are real buttons with a name and the DS tip, linked to the track (aria-controls), disabled at the ends, 40 px with a mouse and 44 px on touch. With reduced motion, the track moves without smooth scrolling.", "Acessibilidade: a trilha é uma região com nome, alcançável pelo teclado (as setas do teclado a rolam); as setas são botões de verdade, com nome e a dica do DS, ligadas à trilha (aria-controls), desabilitadas nas pontas, com 40 px no mouse e 44 px no toque. Com menos movimento, a trilha anda sem rolagem suave.")}
      </p>
      <div className="space-y-2">
        <h3 className="text-body-sm font-semibold text-foreground">{t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)")}</h3>
        <CodeBlock>{`<div class="ds-carrossel-depoimentos">
  <div class="ds-carrossel-depoimentos__trilha" id="depoimentos-trilha" role="region" aria-label="Depoimentos" tabindex="0">
    <div class="ds-carrossel-depoimentos__item"><figure class="ds-card-depoimento ds-com-luz ds-com-luz--sem-contorno">…</figure></div>
    …
  </div>
  <div class="ds-carrossel-depoimentos__nav">
    <button type="button" class="ds-carrossel-depoimentos__botao" data-carrossel="anterior" aria-controls="depoimentos-trilha" aria-label="Depoimentos anteriores" data-ds-dica="Depoimentos anteriores">(ArrowLeft)</button>
    <button type="button" class="ds-carrossel-depoimentos__botao" data-carrossel="proximo" aria-controls="depoimentos-trilha" aria-label="Próximos depoimentos" data-ds-dica="Próximos depoimentos">(ArrowRight)</button>
  </div>
</div>
<script type="module">import { ligarCarrosselDeDepoimentos } from "…/ui/ligar-carrossel-de-depoimentos"; ligarCarrosselDeDepoimentos();</script>`}</CodeBlock>
      </div>
    </SectionBlock>
  );
}
