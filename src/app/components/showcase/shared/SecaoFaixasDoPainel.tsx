import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { Callout, DataTable } from "./Guidance";
import { Button } from "../../ui/button";
import { Campo, GradeDeCampos } from "../../ui/campo";
import { ligarFaixasDaJanela } from "../../ui/ligar-faixas-da-janela";
import { ArrowRight, Lock } from "lucide-react";

/*
 * Documentação das faixas do painel lateral (cabeçalho e barra de ação em degradê, classes .ds-painel-lateral__… do
 * theme.css, que só aparecem quando há conteúdo passando por baixo: ligarFaixasDaJanela) e da escolha entre SidePanel, Sheet e Drawer. Padrão de documentação de componente do DS (SectionBlock).
 */

const HTML = `<aside role="dialog" aria-modal="true" aria-labelledby="titulo" class="… flex flex-col overflow-hidden">
  <div class="ds-painel-lateral__topo px-6 pt-5">…título e texto…</div>
  <div class="ds-painel-lateral__corpo flex-1 overflow-y-auto px-6 pt-4">…formulário…</div>
  <div class="ds-painel-lateral__acoes px-6"><button type="submit">Enviar</button></div>
  <!-- nota opcional, só com dados pessoais ou de pagamento: cadeado + texto, centralizada, na mesma faixa, sem linha -->
  <div class="ds-painel-lateral__rodape px-6"><svg aria-hidden="true">…cadeado…</svg> Ambiente seguro.</div>
</aside>

<script type="module">
  // As faixas só aparecem quando há conteúdo passando por baixo do cabeçalho ou das ações.
  import { ligarFaixasDaJanela } from ".../ui/ligar-faixas-da-janela";
  const desligar = ligarFaixasDaJanela(document.querySelector(".ds-painel-lateral__corpo"));
</script>

<!-- Em React, o SidePanel já aplica as três classes e liga as faixas à rolagem: -->
<SidePanelHeader … />  <SidePanelBody>…</SidePanelBody>
<!-- ambienteSeguro (desligado por padrão): só com dados pessoais ou de pagamento -->
<SidePanelActions ambienteSeguro>…</SidePanelActions>`;

/** Painel parado, dentro da página, só para mostrar as faixas: role o corpo e veja os campos sumirem no degradê. */
function PainelDeExemplo({ rotulo }: { rotulo: string }) {
  const { t } = useI18n();
  const corpo = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => ligarFaixasDaJanela(corpo.current), []);
  return (
    <div
      role="group"
      aria-label={rotulo}
      className="mx-auto flex h-[440px] w-full max-w-[400px] flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="ds-painel-lateral__topo px-6 pt-5">
        <p className="text-h4 font-extrabold leading-tight tracking-[-0.025em] text-foreground">{t("Start a conversation", "Inicie uma conversa")}</p>
        <p className="mt-1 text-label leading-snug text-muted-foreground">{t("Scroll the fields: the bands appear and the fields fade out before the button.", "Role os campos: as faixas aparecem e os campos somem aos poucos antes do botão.")}</p>
      </div>
      <div ref={corpo} className="ds-painel-lateral__corpo flex-1 overflow-y-auto px-6 pt-4" tabIndex={0} aria-label={t("Example fields", "Campos de exemplo")}>
        <GradeDeCampos>
          <Campo rotulo={t("Full name", "Nome completo")} obrigatorio autoComplete="off" />
          <Campo rotulo={t("Corporate e-mail", "E-mail corporativo")} obrigatorio type="email" autoComplete="off" />
          <Campo rotulo={t("Company", "Empresa")} autoComplete="off" />
          <Campo rotulo={t("Role", "Cargo")} autoComplete="off" />
          <Campo rotulo={t("City", "Cidade")} inteiro autoComplete="off" />
        </GradeDeCampos>
      </div>
      <div className="ds-painel-lateral__acoes px-6">
        <Button className="w-full" type="button">{t("Request a meeting", "Solicitar reunião")}<ArrowRight aria-hidden /></Button>
      </div>
      <div className="ds-painel-lateral__rodape px-6"><Lock aria-hidden /> {t("Secure environment.", "Ambiente seguro.")}</div>
    </div>
  );
}

export function SecaoFaixasDoPainel({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <SectionBlock
      id={id}
      titulo={t("Header and action bands", "Faixas do cabeçalho e da ação")}
      quando={t(
        "The header and the action bar of a window sit on a very light band (light grey to white) that dissolves into the content in a gradient, with no divider line. The bands appear only when there is content passing underneath: with nothing to scroll, the header and the actions stay clean. The top band appears as soon as the content goes up under the header; the bottom one, while there is still content below the buttons. The content fades out gradually before the button, with no hard cut; behind the button, what scrolls underneath is blurred, like frosted glass. It comes ready in the SidePanel and the Sobreposicao; in plain HTML and in the Sheet, use the classes and ligarFaixasDaJanela.",
        "O cabeçalho e a barra de ação de uma janela ficam numa faixa bem clara (cinza claro até o branco) que se dissolve no conteúdo em degradê, sem linha divisória. As faixas só aparecem quando há conteúdo passando por baixo: sem nada para rolar, o cabeçalho e as ações ficam limpos. A faixa de cima aparece assim que o conteúdo sobe por baixo do cabeçalho; a de baixo, enquanto ainda há conteúdo abaixo dos botões. O conteúdo some aos poucos antes do botão, sem corte seco; atrás do botão, o que rola por baixo fica desfocado, como um vidro fosco. Vem pronto no SidePanel e na Sobreposicao; em HTML puro e no Sheet, use as classes e o ligarFaixasDaJanela.",
      )}
      arquivo="ui/side-panel.tsx · ui/ligar-faixas-da-janela.ts · styles/theme.css (.ds-painel-lateral__topo, __corpo, __acoes)"
      nomes={["SidePanelHeader", "SidePanelBody", "SidePanelActions", "ligarFaixasDaJanela"]}
      api={HTML}
      faca={[
        t("Use the full SidePanel: the bands come ready.", "Use o SidePanel completo: as faixas vêm prontas."),
        t("In plain HTML, apply the three classes together (top on the header, body on the scrolling area and actions on the button bar) and call ligarFaixasDaJanela on the body, so the bands appear only with scroll.", "Em HTML puro, aplique as três classes juntas (topo no cabeçalho, corpo na área que rola e ações na barra do botão) e chame o ligarFaixasDaJanela no corpo, para as faixas só aparecerem com rolagem."),
        t("In the action bar, the buttons together on the right on the computer (the main one last); on the phone, one alone takes the whole width and two split it, side by side; labels of up to two words; when the window asks for personal or payment data, the security note (lock + \"Secure environment.\") goes centred below it.", "Na barra de ação, no computador, os botões juntos à direita (o principal por último); no celular, um sozinho ocupa a largura toda e dois dividem a largura, lado a lado; rótulos de até duas palavras; quando a janela pede dados pessoais ou de pagamento, a nota de segurança (cadeado + \"Ambiente seguro.\") vai centralizada embaixo dela."),
      ]}
      naoFaca={[
        t("Don't add a line (border) between the body and the action bar: the gradient already separates them.", "Não ponha linha (borda) entre o corpo e a barra de ação: o degradê já separa."),
        t("Don't give the action bar its own background (bg-card, bg-white): it covers the gradient.", "Não dê fundo próprio à barra de ação (bg-card, bg-white): ele cobre o degradê."),
        t("Don't use vertical padding utilities (py-…, pb-…) on the body or the bar: they cancel the room the gradient needs.", "Não use espaçamento vertical utilitário (py-…, pb-…) no corpo ou na barra: ele anula o respiro do degradê."),
        t("Don't put a line between the action bar and the note, or a brand name next to the note: the panel already says where the person is.", "Não ponha linha entre a barra de ação e a nota, nem nome de marca ao lado da nota: o painel já diz onde a pessoa está."),
      ]}
    >
      <ShowcaseCard rotulo={t("Live example · scroll the fields", "Exemplo ao vivo · role os campos")}>
        <PainelDeExemplo rotulo={t("Side panel bands example", "Exemplo das faixas do painel lateral")} />
      </ShowcaseCard>
      <DataTable
        head={[t("Part", "Parte"), t("How it is", "Como é")]}
        rows={[
          [t("When it appears", "Quando aparece"), t("Only with scroll. Top band: when the content has gone up under the header. Bottom band: while there is content below the buttons. It fades in and out in --duration-normal; with “reduce motion”, it changes without transition.", "Só com rolagem. Faixa de cima: quando o conteúdo subiu por baixo do cabeçalho. Faixa de baixo: enquanto há conteúdo abaixo dos botões. Entra e sai em --duration-normal; com “menos movimento”, troca sem transição.")],
          [t("Band colour", "Cor da faixa"), t("--painel-lateral-faixa: --graphite-50 at 50% over the card (#F6F8FA, light grey that fades to white) in light, --graphite-800 in dark. In the action bar and the note, the band is at 85% (--painel-lateral-faixa-vidro), so the blur shows through.", "--painel-lateral-faixa: --graphite-50 a 50% sobre o card (#F6F8FA, cinza claro que vai até o branco) no claro, --graphite-800 no escuro. Na barra de ação e na nota, a faixa fica a 85% (--painel-lateral-faixa-vidro), para o desfoque aparecer.")],
          [t("Header", "Cabeçalho"), t("Full band from the top edge; the last 32 px (--space-8), below the text, are the gradient to transparent. In windows (Sobreposicao and SidePanel, .ds-painel-lateral__topo--sobre), the gradient and the blur have 48 px (--space-12) and lie over the body, so the text that scrolls up fades well before the title.", "Faixa cheia desde a borda de cima; os últimos 32 px (--space-8), abaixo do texto, são o degradê até o transparente. Nas janelas (Sobreposicao e SidePanel, .ds-painel-lateral__topo--sobre), o degradê e o desfoque têm 48 px (--space-12) e ficam por cima do corpo, para o texto que sobe sumir bem antes do título.")],
          [t("Action bar", "Barra de ação"), t("The mirror: 32 px of gradient from transparent, over the end of the body, then 12 px around the button on the full band.", "O espelho: 32 px de degradê a partir do transparente, por cima do fim do corpo, e depois 12 px em volta do botão sobre a faixa cheia.")],
          [t("Blur", "Desfoque"), t("12 px (--painel-lateral-desfoque) behind the action bar and the window header: it fades in with the gradient and is full at the height of the button. With “reduce transparency”, the band is solid again and without blur.", "12 px (--painel-lateral-desfoque) atrás da barra de ação e do cabeçalho das janelas: entra junto com o degradê e fica cheio na altura do botão. Com “menos transparência”, a faixa volta a ser cheia e sem desfoque.")],
          [t("Body", "Corpo"), t("Scrolls on its own; 16 px at the bottom, plus 32 px when an action bar follows, so the last field comes out whole from under the gradient.", "Rola sozinho; 16 px embaixo, mais 32 px quando há barra de ação depois dele, para o último campo sair inteiro de baixo do degradê.")],
          [t("Clicks and scroll", "Clique e rolagem"), t("Only the button takes the click: scrolling and tapping on the gradient reach the content behind it.", "Só o botão recebe o clique: a rolagem e o toque sobre o degradê chegam ao conteúdo de trás.")],
          [t("Security note (optional)", "Nota de segurança (opcional)"), t("Off by default (ambienteSeguro on the actions); only where the person types personal or payment data. Below the button, on the same band and with no line: lock (12 px) + \"Secure environment.\" in 11 px (--text-caption), --muted-foreground, centred, 12 px from the bottom edge. No brand name next to it.", "Desligada por padrão (ambienteSeguro nas ações); só onde a pessoa informa dados pessoais ou de pagamento. Embaixo do botão, na mesma faixa e sem linha: cadeado (12 px) + \"Ambiente seguro.\" em 11 px (--text-caption), --muted-foreground, centralizado, a 12 px da borda de baixo. Sem nome de marca ao lado.")],
        ]}
      />
    </SectionBlock>
  );
}

export function SecaoQualPainelUsar({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <SectionBlock
      id={id}
      titulo={t("Side panel, Sheet or Drawer: which to use", "Painel lateral, Sheet ou Drawer: qual usar")}
      quando={t(
        "Three pieces of the system slide over the page. Choose by the task: the Side panel holds a task with a header, content and one action; the Sheet is the plain base, with no design of its own, from any side; the Drawer rises from the bottom of the phone screen for quick choices.",
        "Três peças do sistema deslizam por cima da página. Escolha pela tarefa: o Painel lateral guarda uma tarefa com cabeçalho, conteúdo e uma ação; o Sheet é a base simples, sem desenho próprio, de qualquer lado; o Drawer sobe da base da tela do celular para escolhas rápidas.",
      )}
      arquivo="ui/side-panel.tsx · ui/sheet.tsx · ui/drawer.tsx"
      nomes={["SidePanel", "Sheet", "Drawer"]}
    >
      <DataTable
        head={[t("Piece", "Peça"), t("Use for", "Use para"), t("How it is", "Como é")]}
        rows={[
          [
            t("Side panel (SidePanel)", "Painel lateral (SidePanel)"),
            t("A longer task that should not take the person off the page: a form with several fields, the details of an item, notifications, the menu of an admin area on the phone.", "Uma tarefa longa que não deve tirar a pessoa da página: formulário com vários campos, detalhes de um item, notificações, o menu de uma área administrativa no celular."),
            t("From the right (or left); full screen on the phone, 540 px on the computer (640 px in the large size); rounded corners; header with title and text (and the item's state above the title, when there is one); scrolling body; action bar and an optional centred security note; header and action bands in a gradient, only when there is scroll.", "Pela direita (ou esquerda); tela inteira no celular, 540 px no computador (640 px no tamanho grande); cantos arredondados; cabeçalho com título e texto (e o estado do item acima do título, quando houver); corpo que rola; barra de ação e nota de segurança opcional, centralizada; faixas do cabeçalho e da ação em degradê, só quando há rolagem."),
          ],
          [
            t("Sheet", "Sheet"),
            t("A simple panel over the page when no ready-made piece fits; it is also the base of other pieces (the Sidebar on the phone).", "Um painel simples por cima da página quando nenhuma peça pronta serve; também é a base de outras peças (a Sidebar no celular)."),
            t("From any side (right, left, top, bottom); 75% of the width up to 384 px; page background and no header or action design of its own. With a header and an action, give it the card background (bg-card) and the same bands as the Side panel (example in Overlays › Dialogs).", "De qualquer lado (direita, esquerda, cima, baixo); 75% da largura até 384 px; fundo da página e nenhum desenho próprio de cabeçalho e ação. Com cabeçalho e ação, dê a ele o fundo do card (bg-card) e as mesmas faixas do Painel lateral (exemplo em Overlays › Diálogos)."),
          ],
          [
            t("Drawer", "Drawer"),
            t("Quick choices on the phone: filters, the actions of an item, a short menu.", "Escolhas rápidas no celular: filtros, ações de um item, um menu curto."),
            t("Rises from the bottom of the screen, with a handle to drag it down; height follows the content.", "Sobe da base da tela, com uma alça para arrastar para baixo; a altura segue o conteúdo."),
          ],
        ]}
      />
      <Callout title={t("In case of doubt", "Na dúvida")}>
        {t(
          "If the task fits in a panel with a header, content and a button, use the Side panel: it already brings the width, corners, bands and behaviour (focus, Esc, scroll lock). Leave the Sheet for panels that don't follow that design, and the Drawer for the phone.",
          "Se a tarefa cabe num painel com cabeçalho, conteúdo e botão, use o Painel lateral: ele já traz largura, cantos, faixas e comportamento (foco, Esc, rolagem travada). Deixe o Sheet para painéis que fogem desse desenho, e o Drawer para o celular.",
        )}
      </Callout>
    </SectionBlock>
  );
}
