import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ClipboardCheck, Loader2 } from "lucide-react";
import { useI18n } from "../../i18n";
import { AlertaComAcao, BotaoDoAlerta, LinkDoAlerta, type TomDoAlerta } from "../ui/alerta-com-acao";
import { Button } from "../ui/button";
import { Callout, DataTable, DoDont, Mono } from "./shared/Guidance";

/**
 * Documentation for Alerta com ação.
 * Same structure as the FindLook DS; example texts adapted to consulting projects.
 */

function Rotulo({ children }: { children: React.ReactNode }) {
  return <h4 className="mb-4 text-body-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</h4>;
}

/* Project example with a simulated action: loading, then the alert turns into success. */
function DemoAvisoDoProjeto() {
  const { t } = useI18n();
  const [fase, setFase] = useState<"aviso" | "confirmando" | "confirmado">("aviso");
  const area = useRef<HTMLDivElement>(null);
  const primeiraVez = useRef(true);
  useEffect(() => {
    if (fase !== "confirmando") return;
    const id = window.setTimeout(() => setFase("confirmado"), 700);
    return () => window.clearTimeout(id);
  }, [fase]);
  // The clicked button disappears: focus moves to the next visible action
  useEffect(() => {
    if (primeiraVez.current) { primeiraVez.current = false; return; }
    if (fase === "confirmando") return;
    area.current?.querySelector<HTMLElement>(fase === "confirmado" ? '[data-slot="link-do-alerta"]' : '[data-slot="botao-do-alerta"]')?.focus();
  }, [fase]);

  return (
    <div ref={area}>
      {fase === "confirmado" ? (
        <AlertaComAcao
          tom="sucesso"
          titulo={t("Deliverables reviewed today", "Entregas revisadas hoje")}
          rotuloFechar={t("Close", "Fechar")}
          acoes={<>
            <LinkDoAlerta onClick={() => setFase("aviso")}>{t("Review notice", "Rever aviso")}</LinkDoAlerta>
            <BotaoDoAlerta><ArrowRight aria-hidden />{t("View deliverables", "Ver entregas")}</BotaoDoAlerta>
          </>}
        >
          {t("The schedule stays as planned.", "O cronograma segue como combinado.")}
        </AlertaComAcao>
      ) : (
        <AlertaComAcao
          tom="aviso"
          titulo={<>{t("Your project will be paused on", "Seu projeto vai ficar pausado na")} <span className="whitespace-nowrap">{t("Wednesday", "quarta-feira")}</span></>}
          acoes={
            <BotaoDoAlerta onClick={() => fase === "aviso" && setFase("confirmando")} aria-busy={fase === "confirmando"}>
              {fase === "confirmando"
                ? <><Loader2 aria-hidden className="animate-spin motion-reduce:animate-none" />{t("Confirming…", "Confirmando…")}</>
                : <><ClipboardCheck aria-hidden />{t("Confirm approval", "Confirmar aprovação")}</>}
            </BotaoDoAlerta>
          }
        >
          <p>{t(
            "We haven't heard back about the latest deliverables for 3 business days. While the project is paused, the next stage waits, so the team doesn't move ahead on something that may still change. Confirm to keep the schedule.",
            "Faz 3 dias úteis que não recebemos seu retorno sobre as últimas entregas. Com o projeto pausado, a próxima etapa fica em espera, para a equipe não avançar em algo que ainda pode mudar. Confirme para manter o cronograma.",
          )}</p>
          <p><strong>{t("Need changes?", "Precisa de ajustes?")}</strong> {t("Mark them as", "Marque como")} <strong>{t("“to adjust”", "“a ajustar”")}</strong> {t("before confirming.", "antes de confirmar.")}</p>
        </AlertaComAcao>
      )}
    </div>
  );
}

function DemoInfoFechavel() {
  const { t } = useI18n();
  const [aberto, setAberto] = useState(true);
  const area = useRef<HTMLDivElement>(null);
  const primeiraVez = useRef(true);
  useEffect(() => {
    if (primeiraVez.current) { primeiraVez.current = false; return; }
    area.current?.querySelector<HTMLElement>(aberto ? '[data-slot="botao-do-alerta"]' : "button")?.focus();
  }, [aberto]);
  return (
    <div ref={area} className="grid">
      {aberto ? (
        <AlertaComAcao
          tom="info"
          titulo={t("New version of the project portal", "Nova versão do portal do projeto")}
          onFechar={() => setAberto(false)}
          rotuloFechar={t("Close", "Fechar")}
          acoes={<>
            <LinkDoAlerta onClick={() => setAberto(false)}>{t("Not now", "Agora não")}</LinkDoAlerta>
            <BotaoDoAlerta>{t("See updates", "Ver novidades")}</BotaoDoAlerta>
          </>}
        >
          {t("Deliverables now show their stage in the list. You can change this in settings.", "As entregas agora mostram a etapa na lista. Você pode mudar isso nas configurações.")}
        </AlertaComAcao>
      ) : (
        <Button variant="link" size="sm" className="justify-self-start" onClick={() => setAberto(true)}>{t("Show the alert again", "Mostrar o alerta de novo")}</Button>
      )}
    </div>
  );
}

/* Contraste medido no navegador (Playwright, build estático, 1280 px, 11/12/2026): texto do botão sobre o pixel do fundo
   do botão e texto do link sobre o pixel do fundo do alerta, nos temas claro e escuro. [claro, escuro] */
const CONTRASTES: { tom: TomDoAlerta; nome: [string, string]; botao: [number, number]; link: [number, number] }[] = [
  { tom: "info", nome: ["Info", "Informação"], botao: [6.29, 5.22], link: [5.04, 4.48] },
  { tom: "sucesso", nome: ["Success", "Sucesso"], botao: [6.35, 6.38], link: [5.04, 7.1] },
  { tom: "aviso", nome: ["Warning", "Aviso"], botao: [6.37, 5.21], link: [5.13, 8.22] },
  { tom: "erro", nome: ["Error", "Erro"], botao: [6.74, 6.11], link: [5.57, 6.11] },
];

const exemploDeCodigo = `import { AlertaComAcao, BotaoDoAlerta, LinkDoAlerta } from "@/app/components/ui/alerta-com-acao";

<AlertaComAcao
  tom="aviso"
  titulo="Reunião sem confirmação"
  acoes={<>
    <LinkDoAlerta onClick={adiar}>Lembrar depois</LinkDoAlerta>
    <BotaoDoAlerta onClick={confirmar}>Confirmar reunião</BotaoDoAlerta>
  </>}
>
  A reunião de abertura ainda não foi confirmada.
</AlertaComAcao>`;

export function AlertaComAcaoDoc() {
  const { t, lang } = useI18n();
  const forte = "font-semibold text-foreground";
  const razao = (n: number) => {
    const v = (Math.floor(n * 10) / 10).toFixed(1);
    return `${lang === "pt" ? v.replace(".", ",") : v}:1${n < 4.5 ? ` ${t("(below 4.5:1)", "(abaixo de 4,5:1)")}` : ""}`;
  };
  const par = (v: [number, number]) => `${razao(v[0])} · ${razao(v[1])}`;
  return (
    <div className="space-y-10">
      <div>
        <h3 className="font-[family-name:var(--font-display)] text-h4 font-semibold tracking-[-0.01em] text-foreground">{t("Alert with action", "Alerta com ação")}</h3>
        <p className="mt-1 max-w-3xl text-body leading-relaxed text-muted-foreground">
          {t(
            "A notice that asks the reader to act. The same look as the Alert (icon with a base, title in the colour of the tone, description in grey) with the actions below the text: one primary action filled in the tone and, if needed, a secondary one as a link, in the text colour of the tone. Component",
            "Aviso que pede uma ação de quem lê. O mesmo desenho do Alerta (ícone com base, título na cor do tom, descrição em cinza), com as ações embaixo do texto: uma ação principal cheia no tom e, se precisar, uma secundária em forma de link, na cor de texto do tom. Componente",
          )} <Mono>AlertaComAcao</Mono>, {t("with", "com")} <Mono>BotaoDoAlerta</Mono> {t("and", "e")} <Mono>LinkDoAlerta</Mono>, {t("in", "em")} <Mono>ui/alerta-com-acao.tsx</Mono>.
        </p>
      </div>

      <div>
        <Rotulo>{t("Example: notice in a client project", "Exemplo: aviso num projeto do cliente")}</Rotulo>
        <DemoAvisoDoProjeto />
      </div>

      <div>
        <Rotulo>{t("The 4 states (example texts)", "Os 4 estados (textos de exemplo)")}</Rotulo>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <DemoInfoFechavel />
          <AlertaComAcao tom="sucesso" titulo={t("Deliverables reviewed today", "Entregas revisadas hoje")} acoes={<BotaoDoAlerta><ArrowRight aria-hidden />{t("View deliverables", "Ver entregas")}</BotaoDoAlerta>}>
            {t("The schedule stays as planned.", "O cronograma segue como combinado.")}
          </AlertaComAcao>
          <AlertaComAcao tom="aviso" titulo={t("Meeting not confirmed", "Reunião sem confirmação")} acoes={<><LinkDoAlerta>{t("Remind me later", "Lembrar depois")}</LinkDoAlerta><BotaoDoAlerta>{t("Confirm meeting", "Confirmar reunião")}</BotaoDoAlerta></>}>
            {t("The kickoff meeting hasn't been confirmed yet. Without it, the research stage can't start.", "A reunião de abertura ainda não foi confirmada. Sem ela, não dá para começar a etapa de pesquisa.")}
          </AlertaComAcao>
          <AlertaComAcao tom="erro" titulo={t("Your project is paused", "Seu projeto está pausado")} acoes={<><LinkDoAlerta>{t("View pending items", "Ver pendências")}</LinkDoAlerta><BotaoDoAlerta>{t("Resume project", "Retomar projeto")}</BotaoDoAlerta></>}>
            {t("The team can't move to the next stage. Confirm the pending items to resume.", "A equipe não consegue avançar para a próxima etapa. Confirme as pendências para retomar.")}
          </AlertaComAcao>
        </div>
      </div>

      <div>
        <Rotulo>{t("Anatomy", "Anatomia")}</Rotulo>
        <DataTable
          head={[t("Part", "Parte"), t("How it looks", "Como fica")]}
          rows={[
            [t("Box, icon and text", "Caixa, ícone e texto"), t("As in the Alert, a single compact size: 12 × 16 px padding, a 40 px icon base on the left, a 14 px bold title in the text colour of the tone and a 14 px regular description in grey (--muted-foreground), 4 px below the title. With a longer description, the title lines up with the top of the icon. On the phone, the icon can leave (ocultarIconeNoCelular).", "Como no Alerta, um tamanho só, compacto: respiro de 12 × 16 px, base do ícone de 40 px à esquerda, título de 14 px em negrito na cor de texto do tom e descrição de 14 px, peso regular, em cinza (--muted-foreground), 4 px abaixo do título. Com descrição maior, o título fica alinhado com o topo do ícone. No celular, o ícone pode sair (ocultarIconeNoCelular).")],
            [t("Topics and steps", "Tópicos e etapas"), t("The description can have topics (<ul>) or steps (<ol>), with grey markers and 4 px between items.", "A descrição pode ter tópicos (<ul>) ou etapas (<ol>), com marcadores em cinza e 4 px entre os itens.")],
            [t("Where the actions go", "Lugar das ações"), t("Always below the text, never beside it, in the text column, lined up with the title (never with the icon), on the computer and on the phone. Fixed order: the link (secondary) on the left and the filled button (primary) on the right.", "Sempre embaixo do texto, nunca ao lado, na coluna do texto, alinhadas com o título (nunca com o ícone), no computador e no celular. Ordem fixa: o link (secundária) à esquerda e o botão cheio (principal) à direita.")],
            [t("Primary button", "Botão principal"), t("A pill filled in the tone, with the same background as the icon base; text and icon in the text colour of the tone, a little deeper. 32 px high on every screen; on touch screens the tap area grows to 44 px around it, without showing. The label never wraps.", "Uma cápsula cheia no tom, com o mesmo fundo da base do ícone; texto e ícone na cor de texto do tom, um pouco mais funda. 32 px de altura em todas as telas; nas telas de toque, a área de toque cresce para 44 px por fora, sem aparecer. O rótulo nunca quebra de linha.")],
            [t("Link", "Link"), t("Underlined, in the text colour of the tone (blue alert, blue link; red alert, red link). Same 32 px height as the button, with the same 44 px tap area.", "Sublinhado, na cor de texto do tom (alerta azul, link azul; alerta vermelho, link vermelho). A mesma altura do botão, 32 px, com a mesma área de toque de 44 px.")],
            [t("Three dots", "Três pontinhos"), t("An action never goes under the other, not even on the phone. When the link and the button do not fit side by side, the link goes into a round 32 px button with three vertical dots (“More actions”), filled in the same colour as the button, in the place of the link, to the left of the button. It opens the design system menu. When there is room again, the link comes back.", "Uma ação nunca fica embaixo da outra, nem no celular. Quando o link e o botão não cabem lado a lado, o link vai para um botão redondo de 32 px com três pontinhos verticais (“Mais ações”), cheio na mesma cor do botão, no lugar do link, à esquerda do botão. Ele abre o menu do design system. Quando há espaço de novo, o link volta.")],
            [t("Close (“x”)", "Fechar (“x”)"), t("Optional (onFechar), in the text colour of the tone, as in the Alert.", "Opcional (onFechar), na cor de texto do tom, como no Alerta.")],
            [t("Only a link", "Só um link"), t("When the only action is a secondary one (for example, \"Start over\"), the alert has just the link, below the text and lined up with the title, with no filled button.", "Quando a única ação é secundária (por exemplo, \"Começar do zero\"), o alerta tem só o link, embaixo do texto e alinhado com o título, sem botão cheio.")],
            [t("Accordion", "Acordeão"), t("An alert with actions never becomes an accordion. Without actions, it behaves like the Alert: open by default, and an accordion with \"Learn more\" only for a long error (recolhivel).", "Alerta com ações nunca vira acordeão. Sem ações, ele se comporta como o Alerta: aberto por padrão, e acordeão com \"Saiba mais\" só num erro longo (recolhivel).")],
          ]}
        />
      </div>

      <div>
        <Rotulo>{t("With topics and steps (example texts)", "Com tópicos e etapas (textos de exemplo)")}</Rotulo>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AlertaComAcao tom="aviso" titulo={t("Billing details missing", "Faltam dados para a cobrança")} acoes={<><LinkDoAlerta>{t("Later", "Depois")}</LinkDoAlerta><BotaoDoAlerta>{t("Complete details", "Completar dados")}</BotaoDoAlerta></>}>
            <p>{t("To issue the next invoice, fill in:", "Para emitir a próxima nota, preencha:")}</p>
            <ul>
              <li>{t("Company tax ID", "CNPJ da empresa")}</li>
              <li>{t("Billing address", "Endereço de cobrança")}</li>
            </ul>
          </AlertaComAcao>
          <AlertaComAcao tom="info" titulo={t("How to send the materials", "Como enviar os materiais")} acoes={<BotaoDoAlerta>{t("Open folder", "Abrir pasta")}</BotaoDoAlerta>}>
            <ol>
              <li>{t("Open the project folder.", "Abra a pasta do projeto.")}</li>
              <li>{t("Upload the files.", "Envie os arquivos.")}</li>
              <li>{t("Let the team know in the chat.", "Avise a equipe pelo chat.")}</li>
            </ol>
          </AlertaComAcao>
        </div>
      </div>

      <div>
        <Rotulo>{t("When the actions do not fit (narrow space)", "Quando as ações não cabem (espaço estreito)")}</Rotulo>
        <div className="max-w-xs">
          <AlertaComAcao tom="aviso" titulo={t("Meeting not confirmed", "Reunião sem confirmação")} acoes={<><LinkDoAlerta>{t("Remind me later", "Lembrar depois")}</LinkDoAlerta><BotaoDoAlerta>{t("Confirm meeting", "Confirmar reunião")}</BotaoDoAlerta></>}>
            {t("Without it, the research stage can't start.", "Sem ela, a etapa de pesquisa não começa.")}
          </AlertaComAcao>
        </div>
        <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
          {t("The same alert in a narrow column: the link went into the three dots, on the left of the button. Open it to see “Remind me later”.", "O mesmo alerta numa coluna estreita: o link foi para os três pontinhos, à esquerda do botão. Abra para ver “Lembrar depois”.")}
        </p>
      </div>

      <div>
        <Rotulo>{t("Usage rules", "Regras de uso")}</Rotulo>
        <DoDont
          dos={[
            t("Put the actions below the text, never beside it: the link on the left and the button on the right.", "Coloque as ações embaixo do texto, nunca ao lado: o link à esquerda e o botão à direita."),
            t("Use a single primary action (BotaoDoAlerta), filled in the tone, and, if a second one is needed, the link (LinkDoAlerta).", "Use uma só ação principal (BotaoDoAlerta), cheia no tom, e, se precisar de uma segunda, o link (LinkDoAlerta)."),
            t("When the only action is secondary, use just the link (LinkDoAlerta), in the text colour of the tone.", "Quando a única ação é secundária, use só o link (LinkDoAlerta), na cor de texto do tom."),
            t("Write labels of at most 2 words, on one line (\"Confirm meeting\").", "Escreva rótulos de no máximo 2 palavras, numa linha só (\"Confirmar reunião\")."),
            t("Keep the title in bold and the description regular; use <strong> only for what the reader must see.", "Deixe o título em negrito e a descrição em peso regular; destaque com <strong> só o que a pessoa precisa ver."),
            t("Use role=\"alert\" for warning and error and role=\"status\" for info and success (the component does this).", "Use role=\"alert\" em aviso e erro e role=\"status\" em info e sucesso (o componente já faz isso)."),
          ]}
          donts={[
            t("Put one action under the other: when they do not fit, the component moves the link to the three dots.", "Pôr uma ação embaixo da outra: quando não cabem, o componente leva o link para os três pontinhos."),
            t("Use an outline button, a button in the strong state colour, or more than one button.", "Usar botão de contorno, botão na cor forte do estado ou mais de um botão."),
            t("Put a list of requirements (what is done and what is missing) inside the alert: it is a status; show it outside the alert.", "Pôr dentro do alerta uma lista de requisitos (o que já foi cumprido e o que falta): ela é um status; mostre-a fora do alerta."),
            t("Use the alert with action only to inform: without an action, use the Alert.", "Usar o alerta com ação só para informar: sem ação, use o Alerta."),
          ]}
        />
      </div>

      <div>
        <Rotulo>{t("Contrast of the actions", "Contraste das ações")}</Rotulo>
        <DataTable
          head={[t("Tone", "Tom"), t("Button text on its background (light · dark)", "Texto do botão no fundo dele (claro · escuro)"), t("Link on the alert (light · dark)", "Link no alerta (claro · escuro)")]}
          rows={CONTRASTES.map(c => [t(c.nome[0], c.nome[1]), par(c.botao), par(c.link)])}
        />
        <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
          {t(
            "Measured in the browser; AA asks for 4.5:1, and in the dark theme the info link is just below it. The button text uses the text colour of the tone with 30% of --foreground, because the text colour alone was below 4.5:1 on that background. The link uses the text colour of the tone, with a 35% underline that turns solid on hover.",
            "Medido no navegador; o AA pede 4,5:1, e no tema escuro o link de informação fica um pouco abaixo disso. O texto do botão usa a cor de texto do tom com 30% de --foreground, porque só a cor de texto ficava abaixo de 4,5:1 nesse fundo. O link usa a cor de texto do tom, com sublinhado a 35% que fica inteiro no hover.",
          )}
        </p>
      </div>

      <div className="space-y-3">
        <Rotulo>{t("When to use", "Quando usar")}</Rotulo>
        <Callout title={t("All alerts follow this pattern", "Todos os alertas seguem este padrão")}>
          {t("The Alert", "O Alerta")} (<Mono>Alert</Mono>) {t(
            "has the same look: icon with a base, title in the colour of the tone and description in grey, all at 14 px. Use the",
            "tem a mesma aparência: ícone com base, título na cor do tom e descrição em cinza, tudo em 14 px. Use o",
          )} <strong className={forte}>{t("Alert", "Alerta")}</strong> {t(
            "to report a state without asking for anything (changes saved, upload failed). Use the",
            "para informar um estado sem pedir nada (alterações salvas, falha ao enviar). Use o",
          )} <strong className={forte}>{t("Alert with action", "Alerta com ação")}</strong> {t(
            "when the reader needs to do something to solve or avoid the problem. For short-lived feedback on an action, use the temporary notice (toast).",
            "quando a pessoa precisa fazer algo para resolver ou evitar o problema. Para retorno passageiro de uma ação, use o aviso temporário (toast).",
          )}
        </Callout>
      </div>

      <div>
        <Rotulo>{t("How to use", "Como usar")}</Rotulo>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-border bg-card p-4 text-label leading-relaxed text-muted-foreground"><code>{exemploDeCodigo}</code></pre>
      </div>
    </div>
  );
}
