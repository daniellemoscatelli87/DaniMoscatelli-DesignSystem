import React, { useState } from "react";
import { TokenTable, type TokenGroup } from "./shared/TokenTable";
import { Skeleton } from "../ui/skeleton";
import { SecaoEtiquetas, type ExemplosDeEtiquetas } from "./shared/EtiquetasDocs";
import { AvatarCircles } from "@/app/components/ui/avatar-circles";
import { CalendarCheck, CalendarClock, CircleAlert, CircleCheck, CircleDashed, CircleX, Eye, EyeOff, Handshake, Hourglass, Loader, Mail, MailCheck, MailOpen, MailX, MousePointerClick, Plus, SearchX, Send, Sparkles, UserX, Users, XCircle } from "lucide-react";
import {
  CheckCircle, CheckCircle2, AlertCircle, Info, X,
  Loader2, Clock, Check,
} from "lucide-react";
import { useI18n } from "../../i18n";
import { Alert as UiAlert, AlertTitle, AlertDescription } from "../ui/alert";
import { SectionHeader } from "./shared/SectionHeader";
import { AlertaComAcaoDoc } from "./AlertaComAcaoShowcase";
import { VejaEm } from "./shared/VejaEm";
import { DataTable, DoDont } from "./shared/Guidance";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { EstadoVazio } from "../ui/estado-vazio";
import { GrupoDeChipsFiltraveis } from "../ui/chip-filtravel";
import { GradeDeCards } from "../ui/grade-de-cards";
import { SecaoAbas } from "./shared/AbasDocs";
import { SecaoConfete, SecaoAvatarDecorativo } from "./shared/LacunasDocs";

type Bi = { en: string; pt: string };
type TFn = (en: string, pt: string) => string;

const DEMO_AVATARS = ["Ana", "Bruno", "Carla", "Diego", "Elisa", "Fábio"].map((name, i) => ({
  imageUrl: `${import.meta.env.BASE_URL}avatares/avatar-${i + 1}.svg`,
  profileUrl: "#avatar-circles",
  name,
}));

function ShowcaseCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`} style={{ boxShadow: "var(--shadow)" }}>
      {children}
    </div>
  );
}


function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h3 className="text-body-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">{title}</h3>
      {children}
    </div>
  );
}

/* ── Alert component ── */
type AlertKind = "success" | "error" | "warning" | "info";
const alertConfig: Record<AlertKind, { icon: React.ElementType; title: Bi; msg: Bi; bg: string; border: string; iconColor: string; titleColor: string }> = {
  success: {
    icon: CheckCircle2, title: { en: "Changes saved", pt: "Alterações salvas" },
    msg: { en: "You can keep editing or go back to the dashboard.", pt: "Você pode continuar editando ou voltar ao painel." },
    bg: "bg-[var(--success-muted,rgba(21,128,61,0.07))]",
    border: "border-success/20", iconColor: "text-success-text", titleColor: "text-success-text",
  },
  info: {
    icon: Info, title: { en: "New features available", pt: "Novos recursos disponíveis" },
    msg: { en: "See what changed in the dashboard under What's new.", pt: "Veja o que mudou no painel em Novidades." },
    bg: "bg-[var(--info-muted,rgba(29,78,216,0.07))]",
    border: "border-info/20", iconColor: "text-info-text", titleColor: "text-info-text",
  },
  warning: {
    icon: AlertCircle, title: { en: "Subscription expiring", pt: "Assinatura prestes a expirar" },
    msg: { en: "Update the payment within 3 days to avoid interruptions.", pt: "Atualize o pagamento em até 3 dias para evitar interrupções." },
    bg: "bg-[var(--warning-muted,rgba(180,83,9,0.07))]",
    border: "border-warning/20", iconColor: "text-warning-text", titleColor: "text-warning-text",
  },
  error: {
    icon: XCircle, title: { en: "No connection to the server", pt: "Sem conexão com o servidor" },
    msg: { en: "Check your internet and try again.", pt: "Confira sua internet e tente novamente." },
    bg: "bg-[var(--error-muted,rgba(140,27,27,0.07))]",
    border: "border-error/20", iconColor: "text-error-text", titleColor: "text-error-text",
  },
};

function Alert({ kind, dismissible = false }: { kind: AlertKind; dismissible?: boolean }) {
  const { t, bi } = useI18n();
  const [visible, setVisible] = useState(true);
  const cfg = alertConfig[kind];
  const Icon = cfg.icon;
  if (!visible) return null;
  // Componente real (ui/alert), o mesmo que o produto copia
  return (
    <UiAlert variant={kind} onFechar={dismissible ? () => setVisible(false) : undefined} rotuloFechar={t("Dismiss", "Dispensar")}>
      <Icon aria-hidden />
      <AlertTitle>{bi(cfg.title)}</AlertTitle>
      <AlertDescription>{bi(cfg.msg)}</AlertDescription>
    </UiAlert>
  );
}

/** Alerta compacto com "x": some ao fechar e volta pelo link, para a demonstração não ficar vazia. */
function AlertaCompactoComFechar() {
  const { t } = useI18n();
  const [visivel, setVisivel] = useState(true);
  if (!visivel) return <Button variant="link" size="sm" className="justify-self-start" onClick={() => setVisivel(true)}>{t("Show the alert again", "Mostrar o alerta de novo")}</Button>;
  return <UiAlert tom="sucesso" tamanho="compacto" onFechar={() => setVisivel(false)}><AlertTitle>{t("Changes saved", "Alterações salvas")}</AlertTitle></UiAlert>;
}

/* ── Toast ── */
const toastTypes = [
  { tipo: "success", label: { en: "Success", pt: "Sucesso" }, icon: CheckCircle, color: "text-success-text", bg: "bg-card", msg: { en: "Report exported successfully!", pt: "Relatório exportado com sucesso!" } },
  { tipo: "error", label: { en: "Error", pt: "Erro" },   icon: XCircle, color: "text-error-text", bg: "bg-card", msg: { en: "Failed to connect to server.", pt: "Falha ao conectar ao servidor." } },
  { tipo: "warning", label: { en: "Warning", pt: "Aviso" }, icon: AlertCircle,color: "text-warning-text",bg: "bg-card", msg: { en: "Low disk space — 2 GB remaining.", pt: "Pouco espaço em disco — restam 2 GB." } },
  { tipo: "loading", label: "Loading", icon: Loader2,     color: "text-info-text",   bg: "bg-card", msg: { en: "Syncing your data...", pt: "Sincronizando seus dados..." } },
];

/* ── Skeleton ── */

/* ── Progress ── */
const progressItems = [
  { label: { en: "Storage", pt: "Armazenamento" },    value: 65, color: "var(--chart-1)" },
  { label: { en: "Bandwidth", pt: "Largura de banda" },  value: 32, color: "var(--chart-2)" },
  { label: { en: "API Calls", pt: "Chamadas de API" },  value: 88, color: "var(--warning)" },
  { label: { en: "Seats", pt: "Assentos" },      value: 20, color: "var(--success)" },
];

/* ── Badges ── */

const chipVariants = [
  { label: "Design", pt: "Design", active: true },
  { label: "Development", pt: "Desenvolvimento", active: false },
  { label: "Marketing", pt: "Marketing", active: false },
  { label: "Finance", pt: "Finanças", active: true },
  { label: "Operations", pt: "Operações", active: false },
];


/* ── Timeline ── */
const timelineItems = [
  { icon: Check,         color: "bg-success text-white",   title: { en: "Deployment completed", pt: "Deploy concluído" },    desc: { en: "Production build deployed to edge network.", pt: "Build de produção publicado na rede de borda." },    time: { en: "Just now", pt: "Agora mesmo" } },
  { icon: Loader2,       color: "bg-info text-white",      title: { en: "Running tests", pt: "Executando testes" },           desc: { en: "96 of 112 test suites passing.", pt: "96 de 112 suítes de teste passando." },                time: { en: "2 min ago", pt: "há 2 min" } },
  { icon: Clock,         color: "bg-muted text-muted-foreground", title: { en: "Build queued", pt: "Build na fila" },  desc: { en: "Waiting for available runner.", pt: "Aguardando um runner disponível." },                  time: { en: "5 min ago", pt: "há 5 min" } },
  { icon: AlertCircle,   color: "bg-warning text-warning-foreground",   title: { en: "Warning: API latency", pt: "Aviso: latência da API" },    desc: { en: "P95 latency exceeded 800ms threshold.", pt: "A latência P95 excedeu o limite de 800ms." },         time: { en: "12 min ago", pt: "há 12 min" } },
  { icon: CheckCircle,   color: "bg-success text-white",   title: { en: "PR #284 merged", pt: "PR #284 mesclado" },          desc: { en: "Feature: enhanced search indexing.", pt: "Funcionalidade: indexação de busca aprimorada." },            time: { en: "1 hr ago", pt: "há 1 h" } },
];

function FeedbackShowcaseBase({ parte = "feedback" }: { parte?: "feedback" | "rotulos" }) {
  const { t, bi, lang } = useI18n();
  /* Exemplos das etiquetas: textos de exemplo de um site e de um painel. */
  const exemplosDm: ExemplosDeEtiquetas = {
    abertura: { texto: t("Example platform", "Plataforma de exemplo") },
    aberturaEscura: { texto: t("Contact & partnerships", "Contato & parcerias"), icone: Handshake },
    sobreFoto: { texto: t("Most recent", "Mais recente"), foto: `${import.meta.env.BASE_URL}fotos/projeto-piloto-hero.webp`, alt: t("Dani Moscatelli in a meeting with clients at the studio office", "Dani Moscatelli em reunião com clientes no escritório do estúdio") },
    secoes: [t("Social proof & recognition", "Prova social & reconhecimento"), t("Current scenario", "Cenário atual"), t("The challenge", "O desafio"), t("Method", "Método")],
    tituloDaSecao: t("What clients say about the projects we built together", "O que dizem os clientes dos projetos que construímos juntos"),
    temas: [t("Research", "Pesquisa"), t("Journeys", "Jornadas"), t("Retail and commerce", "Varejo e comércio"), t("Education and Edtechs", "Educação e Edtechs")],
    pilulas: [
      { icone: CircleCheck, texto: t("35 recommendations", "35 recomendações") },
      { icone: Handshake, texto: t("Excellence and commitment", "Excelência e compromisso") },
      { icone: Users, texto: t("Leaders, clients & peers", "Líderes, clientes & pares") },
    ],
    estados: [
      { estado: t("Unread", "Não lida"), tom: "novo", icone: Mail, nomeDoIcone: "Mail" },
      { estado: t("3 new", "3 novas"), tom: "novo", icone: Sparkles, nomeDoIcone: "Sparkles" },
      { estado: t("Not seen", "Não vista"), tom: "novo", icone: EyeOff, nomeDoIcone: "EyeOff" },
      { estado: t("Authorised", "Autorizado"), tom: "sucesso", icone: CircleCheck, nomeDoIcone: "CircleCheck" },
      { estado: t("Clicked the link", "Clicou no link"), tom: "sucesso", icone: MousePointerClick, nomeDoIcone: "MousePointerClick" },
      { estado: t("Complete", "Completa"), tom: "sucesso", icone: CircleCheck, nomeDoIcone: "CircleCheck" },
      { estado: t("Sent", "Enviado"), tom: "sucesso", icone: Send, nomeDoIcone: "Send" },
      { estado: "Online", tom: "sucesso", ponto: "aceso" },
      { estado: t("Awaiting reply", "Aguardando resposta"), tom: "aviso", icone: Hourglass, nomeDoIcone: "Hourglass" },
      { estado: t("Scheduled", "Agendado"), tom: "aviso", icone: CalendarClock, nomeDoIcone: "CalendarClock" },
      { estado: t("Sending", "Enviando"), tom: "aviso", icone: Loader, nomeDoIcone: "Loader" },
      { estado: t("Incomplete", "Incompleta"), tom: "aviso", icone: CircleDashed, nomeDoIcone: "CircleDashed" },
      { estado: t("Opened 3 times", "Aberto 3 vezes"), tom: "aviso", icone: MailOpen, nomeDoIcone: "MailOpen" },
      { estado: t("Refused", "Recusado"), tom: "erro", icone: CircleX, nomeDoIcone: "CircleX" },
      { estado: t("Not sent", "Não enviado"), tom: "erro", icone: CircleAlert, nomeDoIcone: "CircleAlert" },
      { estado: t("Read", "Lida"), tom: "neutro", icone: MailOpen, nomeDoIcone: "MailOpen" },
      { estado: t("Answered", "Respondida"), tom: "neutro", icone: MailCheck, nomeDoIcone: "MailCheck" },
      { estado: t("Meeting booked", "Reunião agendada"), tom: "neutro", icone: CalendarCheck, nomeDoIcone: "CalendarCheck" },
      { estado: t("Seen", "Vista"), tom: "neutro", icone: Eye, nomeDoIcone: "Eye" },
      { estado: t("Not invited", "Não convidado"), tom: "neutro", icone: UserX, nomeDoIcone: "UserX" },
      { estado: t("No e-mail", "Sem e-mail"), tom: "neutro", icone: MailX, nomeDoIcone: "MailX" },
      { estado: "Offline", tom: "neutro", ponto: "apagado" },
    ],
    origemDosEstados: t("Example states of an admin area (messages, invitations, surveys, partners). \"3 new\" stands for any number.", "Estados de exemplo de uma área administrativa (mensagens, convites, pesquisas, parceiros). \"3 novas\" vale para qualquer número."),
    /* Contraste medido no navegador (proposta 2026-11-29-tipos-de-etiqueta). */
    contraste: {
      marcador: t("Measured contrast (text on its background): 13.1:1 (dark 9.2:1; outline 10.0:1); the marker, 4.6:1 (dark 3.7:1), above the 3:1 for graphic elements.", "Contraste medido (texto sobre o fundo): 13,1:1 (escuro 9,2:1; contorno 10,0:1); o marcador, 4,6:1 (escuro 3,7:1), acima dos 3:1 de elemento gráfico."),
      secao: t("Measured contrast: 5.7:1 (dark 6.3:1 on the card, 5.5:1 on the page background).", "Contraste medido: 5,7:1 (escuro 6,3:1 sobre o card, 5,5:1 sobre o fundo da página)."),
      tema: t("Measured contrast: 14.8:1 (dark 11.9:1).", "Contraste medido: 14,8:1 (escuro 11,9:1)."),
      pilula: t("Measured contrast: text 16.1:1; the icon above 3:1.", "Contraste medido: texto 16,1:1; o ícone acima de 3:1."),
      estado: t("Measured contrast (on the card): new 4.66:1, success 4.8:1, warning 4.9:1, error 5.3:1, info 4.9:1, neutral 14.8:1; dark: new 4.66:1, success 6.4:1, warning 7.2:1, error 5.3:1, info 6.1:1, neutral 12.4:1.", "Contraste medido (sobre o card): novo 4,66:1, sucesso 4,8:1, aviso 4,9:1, erro 5,3:1, info 4,9:1, neutro 14,8:1; no escuro: novo 4,66:1, sucesso 6,4:1, aviso 7,2:1, erro 5,3:1, info 6,1:1, neutro 12,4:1."),
    },
  };
  const [chipActive, setChipActive] = useState<string[]>(["Design", "Finance"]);

  return (
    <div className="space-y-16">

      {/* ── TABS ── */}
      {parte === "feedback" && (
      <SecaoAbas />
      )}

      {/* ── ALERTS ── */}
      {parte === "feedback" && (
      <section id="alerts">
        <SectionHeader title={t("Alerts", "Alertas")} description={t("Status messages for feedback, warnings, and errors. All alerts follow the same pattern: icon with base, a short bold title that says what happened, a regular description that says what the person can do, and a background in the state colour. Without an action, use the plain Alert; when the reader needs to act, use the Alert with action.", "Mensagens de status para feedback, avisos e erros. Todos os alertas seguem o mesmo padrão: ícone com base, um título curto em negrito que diz o que aconteceu, uma descrição em peso regular que diz o que a pessoa pode fazer e fundo com a cor do estado. Sem ação, use o Alerta simples; quando a pessoa precisa agir, use o Alerta com ação.")} />
        <SubSection title={t("Alert Variants", "Variantes de alerta")}>
          <ShowcaseCard>
            <div className="space-y-3">
              {(Object.keys(alertConfig) as AlertKind[]).map(k => (
                <Alert key={k} kind={k} />
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Dismissible Alerts", "Alertas dispensáveis")}>
          <div id="alerta-fechar" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Alerts have no \"x\" by default. With onFechar, the alert shows the \"x\" in the top right corner (a 32 px button named \"Close\", or the name in rotuloFechar), and the page hides the alert. Use the \"x\" only when closing does not hide something the person still has to solve: a warning about a problem that is still there has no \"x\" and goes away by itself when the problem is solved.",
                "Os alertas não têm \"x\" por padrão. Com onFechar, o alerta mostra o \"x\" no canto superior direito (um botão de 32 px com o nome \"Fechar\", ou o nome de rotuloFechar), e a página esconde o alerta. Use o \"x\" só quando fechar não esconde algo que a pessoa ainda precisa resolver: um aviso sobre um problema que continua fica sem \"x\" e some sozinho quando o problema é resolvido.",
              )}
            </p>
            <div className="space-y-3">
              {(["success", "warning"] as AlertKind[]).map(k => (
                <Alert key={k} kind={k} dismissible />
              ))}
            </div>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Use the \"x\" for a message that is only news (\"Changes saved\").", "Use o \"x\" para uma mensagem que é só notícia (\"Alterações salvas\")."),
              t("Give the \"x\" a name that says what it closes when there is more than one alert on the page.", "Dê ao \"x\" um nome que diga o que ele fecha quando houver mais de um alerta na página."),
            ]}
            donts={[
              t("Don't put an \"x\" on a warning about a problem that is still open: the person would lose the warning without solving it.", "Não ponha \"x\" num aviso sobre um problema que continua aberto: a pessoa perderia o aviso sem resolver o problema."),
              t("Don't build the \"x\" by hand: use onFechar.", "Não monte o \"x\" à mão: use onFechar."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Compact size", "Tamanho compacto")}>
          <div id="alerta-compacto" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "For an alert inside another piece (a card, a form step, a list), where the default size would weigh too much: tamanho=\"compacto\". Smaller padding (12 × 16 px), title and description at 14 px, the description in grey and, with an icon, a 36 px base. Same corners, border, background and title colour as the default. The message follows the same rule: a short title and a description. Without an icon (icone={false}) when the piece next to it already shows the sign.",
                "Para um alerta dentro de outra peça (um card, uma etapa de cadastro, uma lista), onde o tamanho padrão pesaria demais: tamanho=\"compacto\". Respiro menor (12 × 16 px), título e descrição de 14 px, a descrição em cinza e, com ícone, base de 36 px. Mesmos cantos, borda, fundo e cor do título do padrão. A mensagem segue a mesma regra: título curto e descrição. Sem ícone (icone={false}) quando a peça ao lado já mostra o sinal.",
              )}
            </p>
            <DataTable
              head={[t("Variation", "Variação"), t("When", "Quando")]}
              rows={[
                [t("Compact with icon", "Compacto com ícone"), t("Inside a card or a list, alone", "Dentro de um card ou de uma lista, sozinho")],
                [t("Compact without icon", "Compacto sem ícone"), t("Next to a marker that already shows the state (a form step)", "Ao lado de um marcador que já mostra o estado (uma etapa de cadastro)")],
                [t("Compact with \"x\"", "Compacto com \"x\""), t("A short piece of news the person can dismiss", "Uma notícia curta que a pessoa pode dispensar")],
              ]}
            />
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <UiAlert tom="erro" tamanho="compacto"><AlertTitle>{t("Needs attention.", "Precisa de atenção.")}</AlertTitle><AlertDescription>{t("The tax ID does not match the company name.", "O CNPJ não confere com o nome da empresa.")}</AlertDescription></UiAlert>
              <UiAlert tom="aviso" tamanho="compacto" ocultarIconeNoCelular><AlertTitle>{t("Under review.", "Em análise.")}</AlertTitle><AlertDescription>{t("We are checking the documents you sent.", "Estamos conferindo os documentos enviados.")}</AlertDescription></UiAlert>
              <UiAlert tom="info" tamanho="compacto"><AlertTitle>{t("Draft saved", "Rascunho salvo")}</AlertTitle><AlertDescription>{t("You can finish it later.", "Você pode terminar depois.")}</AlertDescription></UiAlert>
              <AlertaCompactoComFechar />
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Message: title and description", "Mensagem: título e descrição")}>
          <div id="titulo-e-descricao" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Every alert message has two parts. The title is short and bold, and says what happened. The description is regular, and says what the person can do. A single sentence, bold or regular, is not the pattern: split it into title and description.",
                "Toda mensagem de alerta tem duas partes. O título é curto, em negrito, e diz o que aconteceu. A descrição fica em peso regular e diz o que a pessoa pode fazer. Uma frase só, em negrito ou não, não é o padrão: separe em título e descrição.",
              )}
            </p>
            <DataTable
              head={[t("Part", "Parte"), t("What it says", "O que diz"), t("How it looks", "Como aparece"), t("Example", "Exemplo")]}
              rows={[
                [t("Title (AlertTitle)", "Título (AlertTitle)"), t("What happened, in a few words", "O que aconteceu, em poucas palavras"), t("Bold, 15 px, tone colour", "Negrito, 15 px, na cor do tom"), t("No connection to the server", "Sem conexão com o servidor")],
                [t("Description (AlertDescription)", "Descrição (AlertDescription)"), t("What the person can do", "O que a pessoa pode fazer"), t("Regular, 14 px, tone colour", "Regular, 14 px, na cor do tom"), t("Check your internet and try again.", "Confira sua internet e tente novamente.")],
              ]}
            />
            <div className="mt-6 space-y-3">
              <UiAlert tom="erro"><AlertTitle>{t("No connection to the server", "Sem conexão com o servidor")}</AlertTitle><AlertDescription>{t("Check your internet and try again.", "Confira sua internet e tente novamente.")}</AlertDescription></UiAlert>
              <UiAlert tom="erro"><AlertTitle>{t("Wrong e-mail or password", "E-mail ou senha incorretos")}</AlertTitle><AlertDescription>{t("Check them and try again.", "Confira os dados e tente novamente.")}</AlertDescription></UiAlert>
            </div>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Title: what happened (\"No connection to the server\").", "Título: o que aconteceu (\"Sem conexão com o servidor\")."),
              t("Description: what to do (\"Check your internet and try again.\").", "Descrição: o que fazer (\"Confira sua internet e tente novamente.\")."),
            ]}
            donts={[
              t("Don't write the whole message in one sentence (\"No connection to the server. Check your internet and try again.\").", "Não escreva a mensagem inteira numa frase só (\"Sem conexão com o servidor. Confira sua internet e tente de novo.\")."),
              t("Don't invent a description when there is nothing to do: use only the title.", "Não invente uma descrição quando não há nada a fazer: use só o título."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Exceptions: title only, description only", "Exceções: só título, só descrição")}>
          <div id="alerta-sem-titulo" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Only the title: when there is nothing for the person to do and a description would invent content. The title sits centred on the icon. Only the description: for a supporting note that does not report something that happened (for example, a highlight in a side panel); it stays regular, centred on the icon. Both are exceptions, not the pattern.",
                "Só o título: quando não há nada para a pessoa fazer e uma descrição inventaria conteúdo. O título fica centralizado na altura do ícone. Só a descrição: para uma nota de apoio que não conta um acontecimento (por exemplo, um destaque numa coluna lateral); fica em peso regular, centralizada na altura do ícone. As duas são exceções, não o padrão.",
              )}
            </p>
            <div className="space-y-3">
              <UiAlert tom="sucesso"><AlertTitle>{t("Changes saved", "Alterações salvas")}</AlertTitle></UiAlert>
              <UiAlert tom="info"><AlertDescription>{t("You can change this later in Settings.", "Você pode mudar isso depois em Configurações.")}</AlertDescription></UiAlert>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Text colour and weight", "Cor e peso do texto")}>
          <div id="cor-do-texto-do-alerta" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "The text of every alert takes the colour of its tone, in the title and in the description: error --error-text, warning --warning-text, info --info-text, success --success-text (the neutral alert keeps --foreground and --muted-foreground). The title is bold, so it stands apart from the description, which is regular; a <strong> inside the description is bold too. The same in every alert and in the alert with action. The icon base mixes the tone with the card in sRGB, so it keeps the hue of the tone.",
                "O texto de todo alerta fica na cor do seu tom, no título e na descrição: erro --error-text, aviso --warning-text, informação --info-text, sucesso --success-text (o alerta neutro continua com --foreground e --muted-foreground). O título fica em negrito, para se separar bem da descrição, que fica em peso regular; um <strong> dentro da descrição também vai em negrito. Igual em todos os alertas e no alerta com ação. A base do ícone mistura o tom com o card em sRGB, para manter a matiz do tom.",
              )}
            </p>
            <DataTable
              head={[t("Tone", "Tom"), t("Light", "Claro"), t("Dark", "Escuro")]}
              rows={[
                [t("Error", "Erro"), "5,6:1", "6,0:1"],
                [t("Warning", "Aviso"), "5,1:1", "8,0:1"],
                [t("Info", "Informação"), "5,0:1", t("4.4:1 (below 4.5:1)", "4,4:1 (abaixo de 4,5:1)")],
                [t("Success", "Sucesso"), "5,0:1", "7,0:1"],
              ]}
            />
            <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t("Contrast of the text on the background of each alert, measured in the browser.", "Contraste do texto no fundo de cada alerta, medido no navegador.")}
            </p>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Write the alert text in its tone colour (the component does it).", "Escreva o texto do alerta na cor do tom (o componente já faz)."),
              t("Title in bold (what happened), description regular (what to do), in every alert.", "Título em negrito (o que aconteceu) e descrição em peso regular (o que fazer), em todos os alertas."),
            ]}
            donts={[
              t("Don't write an alert text in black or grey on a coloured alert.", "Não escreva o texto de um alerta colorido em preto ou cinza."),
              t("Don't write the title and the description with the same weight.", "Não escreva o título e a descrição com o mesmo peso."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Form error", "Erro no formulário")}>
          <div id="erro-no-formulario" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "When a form cannot be sent (required fields missing, an invalid e-mail, a failure when sending), the message goes in an error Alert (tom=\"erro\": the X in a circle) near the send button. Like every alert, the text is in the tone colour: --error-text, the same red as the field's MensagemDeErro. With 2 errors or more, use ResumoDeErros, which lists each field with a link to it. Each field still shows its own message.",
                "Quando o formulário não pode ser enviado (campo obrigatório vazio, e-mail inválido, falha no envio), a mensagem vai num Alert de erro (tom=\"erro\": o X no círculo) perto do botão de envio. Como em todo alerta, o texto fica na cor do tom: --error-text, o mesmo vermelho da MensagemDeErro do campo. Com 2 erros ou mais, use o ResumoDeErros, que lista cada campo com um link para ele. Cada campo continua com a própria mensagem.",
              )}
            </p>
            <div className="space-y-3">
              <UiAlert tom="erro"><AlertTitle>{t("Could not send", "Não foi possível enviar")}</AlertTitle><AlertDescription>{t("Fill in the required fields (*) and check the e-mail and phone.", "Preencha os campos obrigatórios (*) e confira o e-mail e o telefone.")}</AlertDescription></UiAlert>
            </div>
            <p className="mt-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Contrast of the red text on the error alert background: about 5.6:1 in the light theme and 6.0:1 in the dark one (AA asks for 4.5:1).",
                "Contraste do texto vermelho no fundo do alerta de erro: cerca de 5,6:1 no tema claro e 6,0:1 no escuro (o AA pede 4,5:1).",
              )}
            </p>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Use the error Alert (tom=\"erro\") for the form-level message, with the text in the error red.", "Use o Alert de erro (tom=\"erro\") para a mensagem do formulário, com o texto no vermelho de erro."),
              t("Title says what happened (\"Could not send\"); the description says what to do (\"Fill in the required fields (*)\").", "O título diz o que aconteceu (\"Não foi possível enviar\"); a descrição diz o que fazer (\"Preencha os campos obrigatórios (*)\")."),
            ]}
            donts={[
              t("Don't write the error message in black or in a hand-made box.", "Não escreva a mensagem de erro em preto nem numa caixa feita à mão."),
              t("Don't use the warning Alert (yellow, \"!\" in a circle) for an error.", "Não use o Alert de aviso (amarelo, \"!\" no círculo) para um erro."),
            ]}
          />
        </SubSection>

        <div id="alerta-com-acao" className="scroll-mt-32">
          <AlertaComAcaoDoc />
        </div>
      </section>
      )}

      {/* ── TOASTS ── */}
      {parte === "feedback" && (
      <section id="toasts">
        <SectionHeader title={t("Toasts", "Toasts")} description={t("Floating notification toasts for transient feedback messages.", "Notificações flutuantes (toasts) para mensagens de feedback temporárias.")} />
        <SubSection title={t("Try it", "Experimente")}>
          <ShowcaseCard>
            <p className="mb-3 text-body-sm text-muted-foreground">{t("Each button shows a real notification in the corner of the screen (ui/sonner).", "Cada botão mostra uma notificação de verdade no canto da tela (ui/sonner).")}</p>
            <div className="flex flex-wrap gap-2">
              {toastTypes.map(tt => (
                <Button key={tt.tipo} variant="outline" onClick={() => {
                  const msg = bi(tt.msg);
                  if (tt.tipo === "success") toast.success(msg);
                  else if (tt.tipo === "error") toast.error(msg);
                  else if (tt.tipo === "warning") toast.warning(msg);
                  else { const id = toast.loading(msg); setTimeout(() => toast.success(t("Done.", "Pronto."), { id }), 1800); }
                }}>
                  {typeof tt.label === "string" ? t("Loading", "Carregando") : bi(tt.label)}
                </Button>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>
        <SubSection title={t("Toast Variants", "Variantes de toast")}>
          <ShowcaseCard>
            <div className="space-y-2 max-w-sm">
              {toastTypes.map(toast => {
                const Icon = toast.icon;
                return (
                  <div key={toast.label} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3" style={{ boxShadow: "var(--shadow-md)" }}>
                    <Icon className={`h-4.5 w-4.5 shrink-0 ${toast.color} ${toast.label === "Loading" ? "animate-spin" : ""}`} style={{ height: "18px", width: "18px" }} />
                    <span className="text-body-sm font-medium text-foreground flex-1">{bi(toast.msg)}</span>
                    <button aria-label={t("Close", "Fechar")} className="text-muted-foreground hover:text-foreground transition-colors shrink-0">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </ShowcaseCard>
        </SubSection>
      </section>
      )}

      {/* ── PROGRESS ── */}
      {parte === "feedback" && (
      <section id="progress">
        <SectionHeader title={t("Progress Bars", "Barras de progresso")} description={t("Visual feedback for task completion and resource utilization.", "Feedback visual para conclusão de tarefas e uso de recursos.")} />
        <SubSection title={t("Progress Variants", "Variantes de progresso")}>
          <ShowcaseCard>
            <div className="space-y-5">
              {progressItems.map(p => (
                <div key={p.label.en}>
                  <div className="flex justify-between text-body-sm mb-1">
                    <span className="font-medium text-foreground">{bi(p.label)}</span>
                    <span className="text-muted-foreground font-mono">{p.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${p.value}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Indeterminate / Loading", "Indeterminado / Carregando")}>
          <ShowcaseCard>
            <div className="space-y-4">
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-primary rounded-full animate-[progress-indeterminate_1.5s_ease-in-out_infinite]"
                  style={{ animation: "indeterminate 1.5s ease-in-out infinite" }}
                />
              </div>
              <div className="flex items-center gap-2 text-body-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-primary-text" />
                {t("Processing your request...", "Processando sua solicitação...")}
              </div>
            </div>
          </ShowcaseCard>
        </SubSection>
      </section>
      )}

      {/* ── SKELETON ── */}
      {parte === "feedback" && (
      <section id="skeleton">
        <SectionHeader title={t("Skeleton Loading", "Skeleton loading")} description={t("Placeholder content while data loads. Matches the shape of the actual content.", "Conteúdo provisório enquanto os dados carregam. Segue a forma do conteúdo real.")} />
        <SubSection title={t("Skeleton States", "Estados de skeleton")}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card skeleton */}
            <ShowcaseCard>
              <div className="flex items-start gap-3 mb-4">
                <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
                <Skeleton className="h-3.5 w-4/6" />
              </div>
              <div className="mt-4 flex gap-2">
                <Skeleton className="h-8 w-20 rounded-sm" />
                <Skeleton className="h-8 w-16 rounded-sm" />
              </div>
            </ShowcaseCard>

            {/* Table skeleton */}
            <ShowcaseCard className="p-0 overflow-hidden">
              <div className="px-5 py-3 border-b border-border">
                <Skeleton className="h-4 w-28" />
              </div>
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-center gap-3 px-5 py-3 border-b border-border/50">
                  <Skeleton className="h-8 w-8 rounded-full shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-3.5 w-36" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-6 w-16 rounded-sm" />
                  <Skeleton className="h-3.5 w-16" />
                </div>
              ))}
            </ShowcaseCard>
          </div>
        </SubSection>
      </section>
      )}

      {/* ── BADGES CHIPS TAGS ── */}
      {parte === "rotulos" && (
      <section id="badges" className="space-y-12">
        {/* Etiquetas: os tipos. Substituem os antigos Badges, Tags, Selo e Selo de seção desta página. */}
        <SecaoEtiquetas exemplos={exemplosDm} />

        <div id="chips-filtraveis" className="scroll-mt-32">
        <SubSection title={t("Filter chips (clickable)", "Chips filtráveis (clicáveis)")}>
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{t("Not a tag: a filter chip turns a filter on and off (pressed in the selected pink with the check; grey on hover). A topic tag that needs a click becomes this chip.", "Não é etiqueta: o chip filtrável liga e desliga um filtro (ligado no rosa do selecionado com o check; cinza no hover). Etiqueta de tema que precisa de clique vira este chip.")}</p>
            <GrupoDeChipsFiltraveis
              rotulo={t("Filter by area", "Filtrar por área")}
              valor={chipActive}
              onValorChange={setChipActive}
              opcoes={chipVariants.map(c => ({ valor: c.label, rotulo: lang === "en" ? c.label : c.pt }))}
            />
          </ShowcaseCard>
        </SubSection>
        </div>
      </section>
      )}

      {/* ── TIMELINE ── */}
      {parte === "rotulos" && (
      <section id="rotulos-timeline">
        <VejaEm secao="timeline" titulo={t("The timeline has its own page", "A linha do tempo tem página própria")} texto={t("Steps, states and accessibility of the timeline are in Components > Timeline.", "Etapas, estados e acessibilidade da linha do tempo ficam em Componentes > Linha do tempo.")} rotuloBotao={t("See Timeline", "Ver Linha do tempo")} />
      </section>
      )}

      {/* ── AVATAR ── */}
      {parte === "rotulos" && (
      <section id="avatar">
        <SectionHeader title={t("Avatar", "Avatar")} description={t("User identity representation in various sizes with presence indicators.", "Representação da identidade do usuário em vários tamanhos, com indicadores de presença.")} />
        <SubSection title={t("Avatar Sizes & States", "Tamanhos e estados de avatar")}>
          <ShowcaseCard>
            <div className="flex flex-wrap items-end gap-6">
              {[
                { size: "h-6 w-6 text-caption",  label: "XS" },
                { size: "h-8 w-8 text-caption", label: "SM" },
                { size: "h-10 w-10 text-label",label: "MD" },
                { size: "h-12 w-12 text-body-sm",label: "LG" },
                { size: "h-14 w-14 text-body",   label: "XL" },
              ].map(({ size, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="relative">
                    <div className={`${size} rounded-full bg-primary/15 text-primary-text font-semibold flex items-center justify-center border-2 border-background`}>
                      AN
                    </div>
                    {label === "MD" && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-success border-2 border-background" />
                    )}
                  </div>
                  <span className="text-caption text-muted-foreground">{label}</span>
                </div>
              ))}
              {/* Avatar group */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex -space-x-2">
                  {["AN", "SL", "YT", "LO"].map((init, i) => (
                    <div
                      key={init}
                      className="h-10 w-10 rounded-full flex items-center justify-center text-label font-semibold border-2 border-background"
                      style={{ backgroundColor: `hsl(${i * 60}, 40%, ${35 + i * 8}%)`, color: "white", zIndex: 4 - i }}
                    >
                      {init}
                    </div>
                  ))}
                  <div className="h-10 w-10 rounded-full bg-muted border-2 border-background flex items-center justify-center text-label font-semibold text-muted-foreground z-0">
                    +5
                  </div>
                </div>
                <span className="text-caption text-muted-foreground">{t("Group", "Grupo")}</span>
              </div>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Avatar Circles">
          <div id="avatar-circles" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="text-body-sm leading-relaxed text-muted-foreground mb-5">
              {t("Overlapping avatar circles with a final “+N” circle, ported from Magic UI and adapted to the system tokens: borders follow the background, so it works on light and dark themes, and the “+N” only becomes a link when a destination is given. Use it as social proof next to a call to action. ", "Círculos de avatares sobrepostos com um último círculo “+N”, portado do Magic UI e adaptado aos tokens do sistema: as bordas seguem o fundo, então funciona nos temas claro e escuro, e o “+N” só vira link quando há um destino. Use como prova social ao lado de uma chamada para ação. ")}
              {t('Clients already using the service on a product page, participants of a challenge or members of an organization.', 'Clientes que já usam o serviço em uma página de produto, participantes de um desafio ou membros de uma organização.')}
            </p>
            <div className="flex flex-col gap-6">
              {([["sm", "SM · 32 px"], ["md", "MD · 40 px"], ["lg", "LG · 48 px"]] as const).map(([size, label]) => (
                <div key={size} className="flex flex-wrap items-center gap-4">
                  <AvatarCircles size={size} numPeople={99} moreHref="#avatar-circles" avatarUrls={DEMO_AVATARS} />
                  <span className="text-caption text-muted-foreground">{label}</span>
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-muted/40 p-4">
                <AvatarCircles numPeople={48} avatarUrls={DEMO_AVATARS.slice(0, 4)} />
                <p className="text-body-sm text-foreground">
                  <span className="font-semibold">{t("52 teams", "52 times")}</span>{" "}
                  <span className="text-muted-foreground">{t("already investigate their challenges here.", "já investigam seus desafios por aqui.")}</span>
                </p>
              </div>
            </div>
            <pre className="mt-4 whitespace-pre-wrap break-words rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { AvatarCircles } from "@/app/components/ui/avatar-circles";

<AvatarCircles
  numPeople={99}
  moreHref="/pessoas"
  avatarUrls={[
    { imageUrl: "/avatares/avatar-1.svg", profileUrl: "/perfil/ana", name: "Ana" },
    { imageUrl: "/avatares/avatar-2.svg", profileUrl: "/perfil/bruno", name: "Bruno" },
  ]}
/>`}</code></pre>
            <ul className="mt-4 grid gap-1 text-body-sm text-muted-foreground sm:grid-cols-2">
              <li>• {t("Props: avatarUrls (imageUrl, profileUrl, name), numPeople, moreHref, size sm | md | lg, className.", "Props: avatarUrls (imageUrl, profileUrl, name), numPeople, moreHref, size sm | md | lg, className.")}</li>
              <li>• {t("Three to six avatars; beyond that, the “+N” carries the rest.", "De três a seis avatares; acima disso, o “+N” resume o restante.")}</li>
              <li>• {t("Always pass name: it becomes the image alt text and the tooltip.", "Sempre informe name: vira o texto alternativo da imagem e o tooltip.")}</li>
              <li>• {t("Only show real people with consent; otherwise use initials avatars.", "Só mostre pessoas reais com consentimento; senão, use avatares de iniciais.")}</li>
            </ul>
          </ShowcaseCard>
        </SubSection>
      </section>
      )}

      {/* ── EMPTY STATE ── */}
      {parte === "rotulos" && (
      <section id="empty-states">
        <SectionHeader title={t("Empty States", "Estados vazios")} description={t("Clear, actionable empty states that guide users forward.", "Estados vazios claros e acionáveis que orientam o usuário.")} />
        <GradeDeCards className="grid-cols-1 md:grid-cols-2 gap-4">
          <ShowcaseCard>
            <EstadoVazio
              tamanho="sm"
              nivel={4}
              icone={<SearchX />}
              titulo={t("No results found", "Nenhum resultado encontrado")}
              descricao={t("Try adjusting your search or filters to find what you're looking for.", "Tente ajustar sua busca ou os filtros para encontrar o que procura.")}
              acoes={<Button variant="outline">{t("Clear filters", "Limpar filtros")}</Button>}
            />
          </ShowcaseCard>
          <ShowcaseCard>
            <EstadoVazio
              tamanho="sm"
              nivel={4}
              icone={<Plus />}
              titulo={t("Create your first project", "Crie seu primeiro projeto")}
              descricao={t("Projects help you organize your work and collaborate with your team.", "Projetos ajudam você a organizar seu trabalho e colaborar com sua equipe.")}
              acoes={<Button><Plus aria-hidden />{t("New Project", "Novo projeto")}</Button>}
            />
          </ShowcaseCard>
        </GradeDeCards>
        <p className="mt-3 text-body-sm text-muted-foreground">{t("Component: EstadoVazio (ui/estado-vazio.tsx). More in Frames & states.", "Componente: EstadoVazio (ui/estado-vazio.tsx). Mais em Molduras e estados.")}</p>
      </section>
      )}

      {/* ── Feedback Tokens ── */}
      {parte === "feedback" && (
      <section id="feedback-tokens" className="space-y-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Tokens — Feedback", "Tokens — Feedback")}</h2>
          <p className="text-body-sm text-muted-foreground mt-1">{t("CSS custom properties used by alerts, toasts, and status components.", "Propriedades CSS customizadas usadas por alertas, toasts e componentes de status.")}</p>
        </div>
        <TokenTable groups={feedbackTokenGroups(t)} />
      </section>
      )}

      {/* ── Labels / Badges Tokens ── */}
      {parte === "rotulos" && (
      <section id="badges-tokens" className="space-y-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Tokens — Labels & Badges", "Tokens — Rótulos e badges")}</h2>
          <p className="text-body-sm text-muted-foreground mt-1">{t("CSS custom properties used by badges, tags, avatars, and status pills.", "Propriedades CSS customizadas usadas por badges, tags, avatares e pílulas de status.")}</p>
        </div>
        <TokenTable groups={badgesTokenGroups(t)} />
      </section>
      )}
    </div>
  );
}

const feedbackTokenGroups = (t: TFn): TokenGroup[] => [
  {
    group: t("Status Colors", "Cores de status"),
    tokens: [
      { name: "--success",              description: t("Positive / confirmed action", "Ação positiva / confirmada"),    light: "#388459", dark: "#22C55E", isColor: true },
      { name: "--success-foreground",   description: t("Text on success", "Texto sobre sucesso"),               light: "#FFFFFF", dark: "#131A27", isColor: true },
      { name: "--success-muted",        description: t("Success tinted background", "Fundo com tom de sucesso"),      light: "rgba(79,181,123,0.10)", dark: "rgba(34,197,94,0.12)", isColor: true },
      { name: "--success-text",         description: t("Success text and icon on light backgrounds (alert button)", "Texto e ícone de sucesso sobre fundo claro (botão do alerta)"), light: "#327650", dark: "#22C55E", isColor: true },
      { name: "--warning",              description: t("Caution / pending action", "Atenção / ação pendente"),       light: "#F0A020", dark: "#F5B040", isColor: true },
      { name: "--warning-foreground",   description: t("Text on warning (graphite, never white)", "Texto sobre aviso (grafite, nunca branco)"),               light: "#131A27", dark: "#131A27", isColor: true },
      { name: "--warning-muted",        description: t("Warning tinted background", "Fundo com tom de aviso"),      light: "rgba(240,160,32,0.14)", dark: "rgba(245,176,64,0.14)", isColor: true },
      { name: "--warning-text",         description: t("Warning text and icon on light backgrounds (alert icon and button)", "Texto e ícone de aviso sobre fundo claro (ícone e botão dos alertas)"), light: "#935E0A", dark: "#F5B040", isColor: true },
      { name: "--error",                description: t("Error / failure state", "Estado de erro / falha"),          light: "#B82828", dark: "#E88080", isColor: true },
      { name: "--error-foreground",     description: t("Text on error", "Texto sobre erro"),                 light: "#FFFFFF", dark: "#131A27", isColor: true },
      { name: "--error-muted",          description: t("Error tinted background", "Fundo com tom de erro"),        light: "rgba(184,40,40,0.10)",  dark: "rgba(232,128,128,0.15)",  isColor: true },
      { name: "--error-text",           description: t("Error text and icon on light backgrounds (alert icon and button)", "Texto e ícone de erro sobre fundo claro (ícone e botão dos alertas)"), light: "#B82828", dark: "#E88080", isColor: true },
      { name: "--info",                 description: t("Informational notice", "Aviso informativo"),           light: "#3D7CAA", dark: "#3B82F6", isColor: true },
      { name: "--info-foreground",      description: t("Text on info", "Texto sobre info"),                  light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
      { name: "--info-muted",           description: t("Info tinted background", "Fundo com tom de info"),         light: "rgba(68,138,188,0.10)", dark: "rgba(59,130,246,0.12)", isColor: true },
      { name: "--info-text",            description: t("Info text and icon on light backgrounds (alert button)", "Texto e ícone de info sobre fundo claro (botão do alerta)"), light: "#366E97", dark: "#3B82F6", isColor: true },
      { name: "--destructive",          description: t("Destructive / irreversible", "Destrutivo / irreversível"),     light: "#D44D4D", dark: "#D44D4D", isColor: true },
      { name: "--destructive-foreground",description: t("Text on destructive", "Texto sobre destrutivo"),           light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
    ],
  },
  {
    group: t("Toast / Notification Surface", "Superfície de toast / notificação"),
    tokens: [
      { name: "--popover",           description: t("Toast background", "Fundo do toast"),       light: "#FFFFFF",             dark: "rgba(19,26,39,0.95)", isColor: true },
      { name: "--popover-foreground",description: t("Toast text", "Texto do toast"),             light: "#131A27",             dark: "#E4E9F0",             isColor: true },
      { name: "--border",            description: t("Toast border", "Borda do toast"),           light: "rgba(19,26,39,0.09)", dark: "rgba(255,255,255,0.07)", isColor: true },
      { name: "--shadow-md",         description: t("Toast elevation", "Elevação do toast"),       light: "0 4px 12px …" },
    ],
  },
];

const badgesTokenGroups = (t: TFn): TokenGroup[] => [
  {
    group: t("Badge / Tag Colors", "Cores de badge / tag"),
    tokens: [
      { name: "--primary",      description: t("Primary badge fill", "Preenchimento do badge primário"),   light: "#D44D4D", dark: "#D44D4D", isColor: true },
      { name: "--primary-muted",description: t("Primary badge tinted", "Badge primário com tom"), light: "#FAE4E4", dark: "rgba(212,77,77,0.15)", isColor: true },
      { name: "--success",      description: t("Success badge", "Badge de sucesso"),        light: "#388459", dark: "#22C55E", isColor: true },
      { name: "--success-muted",description: t("Success badge tinted", "Badge de sucesso com tom"), light: "rgba(79,181,123,0.10)", dark: "rgba(34,197,94,0.12)", isColor: true },
      { name: "--warning",      description: t("Warning badge", "Badge de aviso"),        light: "#F0A020", dark: "#F5B040", isColor: true },
      { name: "--warning-muted",description: t("Warning badge tinted", "Badge de aviso com tom"), light: "rgba(240,160,32,0.14)", dark: "rgba(245,176,64,0.14)", isColor: true },
      { name: "--info",         description: t("Info badge", "Badge de info"),           light: "#3D7CAA", dark: "#3B82F6", isColor: true },
      { name: "--info-muted",   description: t("Info badge tinted", "Badge de info com tom"),    light: "rgba(68,138,188,0.10)", dark: "rgba(59,130,246,0.12)", isColor: true },
      { name: "--violet",       description: t("Violet accent badge", "Badge de destaque violeta"),  light: "#ba69dc", dark: "#eb6cff", isColor: true },
      { name: "--violet-muted", description: t("Violet badge tinted", "Badge violeta com tom"),  light: "rgba(186,105,220,0.10)", dark: "rgba(235,108,255,0.12)", isColor: true },
      { name: "--orange",       description: t("Orange accent badge", "Badge de destaque laranja"),  light: "#fa9852", dark: "#ff8833", isColor: true },
      { name: "--orange-muted", description: t("Orange badge tinted", "Badge laranja com tom"),  light: "rgba(250,152,82,0.10)", dark: "rgba(255,136,51,0.12)", isColor: true },
      { name: "--card 95% / --graphite-200", description: t("Tag with marker: background and border (dark: --card and --border-strong)", "Etiqueta com marcador: fundo e borda (escuro: --card e --border-strong)"), light: "#FFFFFF / #B3BDD0", dark: "card", isColor: false },
      { name: "--graphite-700", description: t("Tag with marker: text (graphite-200 in dark)", "Etiqueta com marcador: texto (graphite-200 no escuro)"), light: "#283043", dark: "#B3BDD0", isColor: true },
      { name: "--etiqueta-secao-fundo", description: t("Section tag background (crimson-50; brand at 15% in dark)", "Fundo da etiqueta de seção (crimson-50; marca a 15% no escuro)"), light: "#FDF2F2", dark: "rgba(204,69,69,0.15)", isColor: true },
      { name: "--etiqueta-secao-borda", description: t("Section tag border (crimson-100; crimson-300 at 35% in dark)", "Borda da etiqueta de seção (crimson-100; crimson-300 a 35% no escuro)"), light: "#F9DADA", dark: "rgba(232,128,128,0.35)", isColor: true },
      { name: "--muted",        description: t("Neutral / default badge", "Badge neutro / padrão"),light: "#E8EDF3", dark: "rgba(40,48,67,0.60)", isColor: true },
    ],
  },
  {
    group: t("Avatar", "Avatar"),
    tokens: [
      { name: "--border",        description: t("Avatar ring border", "Borda do anel do avatar"),      light: "rgba(19,26,39,0.09)", dark: "rgba(255,255,255,0.07)", isColor: true },
      { name: "--muted",         description: t("Avatar fallback bg", "Fundo de fallback do avatar"),     light: "#E8EDF3",             dark: "rgba(40,48,67,0.60)",    isColor: true },
      { name: "--muted-foreground",description: t("Avatar initials text", "Texto das iniciais do avatar"), light: "#627288",             dark: "#8898B0",                isColor: true },
      { name: "--primary",       description: t("Avatar active ring", "Anel ativo do avatar"),     light: "#D44D4D",             dark: "#D44D4D",                isColor: true },
    ],
  },
];

/* Peças compartilhadas (shared/LacunasDocs): a mesma documentação nos dois design systems. */
export function FeedbackShowcase({ parte = "feedback" }: { parte?: "feedback" | "rotulos" }) {
  return (
    <>
      <FeedbackShowcaseBase parte={parte} />
      {parte === "feedback" && (
        <div className="mt-20 space-y-20">
        <SecaoConfete />
        <SecaoAvatarDecorativo />
        </div>
      )}
    </>
  );
}
