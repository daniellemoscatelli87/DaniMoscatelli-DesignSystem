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
import { AlertaComAcao, LinkDoAlerta } from "../ui/alerta-com-acao";
import { SectionHeader } from "./shared/SectionHeader";
import { Nota } from "../ui/nota";
import { AlertaComAcaoDoc } from "./AlertaComAcaoShowcase";
import { VejaEm } from "./shared/VejaEm";
import { DataTable, DoDont } from "./shared/Guidance";
import { MolduraDoExemplo } from "./shared/DocDeComponente";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, CampoDoCadastro } from "../ui/cadastro-em-etapas";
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

/* ── Alertas: textos de exemplo (fictícios), um por tom ── */
type TomDeExemplo = "neutro" | "info" | "sucesso" | "aviso" | "erro";
const EXEMPLOS_DE_ALERTA: { tom: TomDeExemplo; titulo: Bi; descricao: Bi }[] = [
  { tom: "neutro", titulo: { en: "Sync scheduled", pt: "Sincronização agendada" }, descricao: { en: "The data will be updated at 6 pm.", pt: "Os dados serão atualizados às 18h." } },
  { tom: "info", titulo: { en: "New features available", pt: "Novos recursos disponíveis" }, descricao: { en: "See what changed in the dashboard under What's new.", pt: "Veja o que mudou no painel em Novidades." } },
  { tom: "sucesso", titulo: { en: "Deliverables reviewed today", pt: "Entregas revisadas hoje" }, descricao: { en: "The schedule stays as agreed.", pt: "O cronograma segue como combinado." } },
  { tom: "aviso", titulo: { en: "Subscription expiring", pt: "Assinatura prestes a expirar" }, descricao: { en: "Update the payment within 3 days to avoid interruptions.", pt: "Atualize o pagamento em até 3 dias para evitar interrupções." } },
  { tom: "erro", titulo: { en: "No connection to the server", pt: "Sem conexão com o servidor" }, descricao: { en: "Check your internet and try again.", pt: "Confira sua internet e tente novamente." } },
];

/* Contraste medido no navegador (Playwright, build estático, 1280 px, 11/12/2026): cor do texto sobre o pixel do fundo
   de cada alerta, dentro do card da demonstração, nos temas claro e escuro. Título na cor de texto do tom; descrição em
   --muted-foreground. [claro, escuro] */
const CONTRASTE_DO_ALERTA: { tom: TomDeExemplo; titulo: [number, number]; descricao: [number, number] }[] = [
  { tom: "neutro", titulo: [17.43, 14.55], descricao: [5.51, 6.06] },
  { tom: "info", titulo: [5.04, 4.39], descricao: [5.07, 5.51] },
  { tom: "sucesso", titulo: [5.04, 6.95], descricao: [5.08, 5.4] },
  { tom: "aviso", titulo: [5.13, 8.03], descricao: [5.18, 5.15] },
  { tom: "erro", titulo: [5.57, 5.99], descricao: [4.93, 5.48] },
];

/** Razão de contraste no formato do idioma ("5,0:1" ou "5.0:1"), com o aviso quando fica abaixo do AA. */
function formatarContraste(n: number, lang: string, t: TFn) {
  const v = (Math.floor(n * 10) / 10).toFixed(1);
  return `${lang === "pt" ? v.replace(".", ",") : v}:1${n < 4.5 ? ` ${t("(below 4.5:1)", "(abaixo de 4,5:1)")}` : ""}`;
}

/** Alerta de exemplo com "x": some ao fechar e volta pelo link, para a demonstração não ficar vazia. */
function AlertaQueFecha({ tom, titulo, descricao }: { tom: TomDeExemplo; titulo: string; descricao?: string }) {
  const { t } = useI18n();
  const [visivel, setVisivel] = useState(true);
  if (!visivel) return <Button variant="link" size="sm" className="justify-self-start" onClick={() => setVisivel(true)}>{t("Show the alert again", "Mostrar o alerta de novo")}</Button>;
  return (
    <UiAlert tom={tom} onFechar={() => setVisivel(false)} rotuloFechar={t("Dismiss", "Dispensar")}>
      <AlertTitle>{titulo}</AlertTitle>
      {descricao && <AlertDescription>{descricao}</AlertDescription>}
    </UiAlert>
  );
}

/* ── Aviso temporário (toast): exemplos com título e descrição de até 30 caracteres cada ── */
type TipoDoAviso = "success" | "error" | "warning" | "info" | "loading";
const AVISOS_DE_EXEMPLO: { tipo: TipoDoAviso; rotulo: Bi; titulo: Bi; descricao?: Bi }[] = [
  { tipo: "success", rotulo: { en: "Success", pt: "Sucesso" }, titulo: { en: "Record saved successfully.", pt: "Registro salvo com sucesso." } },
  { tipo: "error", rotulo: { en: "Error", pt: "Erro" }, titulo: { en: "Couldn't save", pt: "Não foi possível salvar" }, descricao: { en: "Check your connection.", pt: "Verifique a conexão." } },
  { tipo: "warning", rotulo: { en: "Warning", pt: "Aviso" }, titulo: { en: "Payment pending", pt: "Pagamento pendente" }, descricao: { en: "Update the card by Friday.", pt: "Atualize o cartão até sexta." } },
  { tipo: "info", rotulo: { en: "Information", pt: "Informação" }, titulo: { en: "New version available", pt: "Nova versão disponível" }, descricao: { en: "Reload the page.", pt: "Recarregue a página." } },
  { tipo: "loading", rotulo: { en: "Loading", pt: "Carregando" }, titulo: { en: "Saving changes", pt: "Salvando alterações" } },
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
        <SectionHeader title={t("Alerts", "Alertas")} description={t("Messages about a state on the page: something worked, needs attention or went wrong. Every alert follows the same pattern: an icon with a base, a short bold title in the colour of the state that says what happened, a description in grey that says what the person can do, and a light background and border in the colour of the state. Without an action, use the Alert; when the person needs to act, use the Alert with action. A tip or a remark is not an alert: use the Note.", "Mensagens sobre um estado da página: algo deu certo, pede atenção ou deu errado. Todo alerta segue o mesmo padrão: ícone com base, um título curto em negrito na cor do estado, que diz o que aconteceu, uma descrição em cinza, que diz o que a pessoa pode fazer, e fundo e borda claros na cor do estado. Sem ação, use o Alerta; quando a pessoa precisa agir, use o Alerta com ação. Dica ou observação não é alerta: use a Nota.")} />
        <SubSection title={t("Tones", "Tons")}>
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Choose the tone with tom. Each tone has its own icon, so the same message always has the same sign: the alert puts the icon by itself. Warning and error are read out at once by screen readers (role=\"alert\"); the others are read when the person gets there (role=\"status\").",
                "Escolha o tom com tom. Cada tom tem o próprio ícone, para a mesma mensagem ter sempre o mesmo sinal: o alerta põe o ícone sozinho. Aviso e erro são lidos na hora pelos leitores de tela (role=\"alert\"); os outros, quando a pessoa chega até eles (role=\"status\").",
              )}
            </p>
            <div className="space-y-3">
              {EXEMPLOS_DE_ALERTA.map(e => (
                <UiAlert key={e.tom} tom={e.tom}>
                  <AlertTitle>{bi(e.titulo)}</AlertTitle>
                  <AlertDescription>{bi(e.descricao)}</AlertDescription>
                </UiAlert>
              ))}
            </div>
          </ShowcaseCard>
          <DataTable
            head={[t("Tone", "Tom"), t("Icon", "Ícone"), t("When", "Quando"), t("Screen reader", "Leitor de tela")]}
            rows={[
              ["neutro", t("“i” in grey", "“i” em cinza"), t("A notice with no state", "Um recado sem estado"), "status"],
              ["info", t("“i” in a circle", "“i” no círculo"), t("Useful information, no problem", "Uma informação útil, sem problema"), "status"],
              ["sucesso", t("Check in a circle", "Check no círculo"), t("Something worked", "Algo deu certo"), "status"],
              ["aviso", t("“!” in a circle", "“!” no círculo"), t("Something needs attention", "Algo pede atenção"), "alert"],
              ["erro", t("“X” in a circle", "“X” no círculo"), t("Something went wrong or is blocked", "Algo deu errado ou está bloqueado"), "alert"],
            ]}
          />
        </SubSection>

        <SubSection title={t("One size: compact", "Um tamanho só: compacto")}>
          <div id="alerta-compacto" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "The alert has a single size, compact on the computer and on the phone, so it never takes too much room: the same alert works alone on the page or inside a card, a form step or a list. The tamanho prop is still accepted, so older code keeps working, but \"padrao\" and \"compacto\" now look the same.",
                "O alerta tem um tamanho só, compacto no computador e no celular, para nunca ocupar espaço demais: o mesmo alerta serve sozinho na página ou dentro de um card, de uma etapa de cadastro ou de uma lista. A prop tamanho continua aceita, para o código antigo seguir funcionando, mas \"padrao\" e \"compacto\" hoje têm o mesmo desenho.",
              )}
            </p>
            <DataTable
              head={[t("Part", "Parte"), t("How it looks", "Como fica")]}
              rows={[
                [t("Box", "Caixa"), t("12 × 16 px padding and 16 px corners. Card background with the colour of the state at 7% (9% in the warning) and border at 22%. The neutral one keeps the card background and border.", "Respiro de 12 × 16 px e cantos de 16 px. Fundo do card com a cor do estado a 7% (9% no aviso) e borda a 22%. O neutro fica com o fundo e a borda do card.")],
                [t("Icon", "Ícone"), t("Always there, on the left: a 40 px base with 12 px corners, in the colour of the state at 18% (30% in the warning, so the light amber does not disappear), with a 20 px icon. The neutral one has a grey base and a grey icon.", "Sempre presente, à esquerda: base de 40 px com cantos de 12 px, na cor do estado a 18% (30% no aviso, para o âmbar claro não sumir), com ícone de 20 px. O neutro tem base cinza e ícone cinza.")],
                [t("Icon on the phone", "Ícone no celular"), t("With ocultarIconeNoCelular, the icon leaves below 640 px, so the alert gets smaller.", "Com ocultarIconeNoCelular, o ícone sai abaixo de 640 px, para o alerta ficar menor.")],
                [t("Title", "Título"), t("14 px, bold, in the text colour of the state, with 20 px lines.", "14 px, negrito, na cor de texto do estado, com linhas de 20 px.")],
                [t("Description", "Descrição"), t("14 px, regular, in grey (--muted-foreground), 4 px below the title.", "14 px, peso regular, em cinza (--muted-foreground), 4 px abaixo do título.")],
                [t("Alignment", "Alinhamento"), t("With a longer description, the title lines up with the top of the icon. With only the title, it sits centred on the height of the icon.", "Com descrição maior, o título fica alinhado com o topo do ícone. Só com o título, ele fica centralizado na altura do ícone.")],
                [t("Width and height", "Largura e altura"), t("The text takes all the width left beside the icon, and each line goes to the end before breaking. The alert is always as tall as its content: in a grid, it does not stretch to the height of the alert next to it.", "O texto ocupa toda a largura que sobra ao lado do ícone, e cada linha vai até o fim antes de quebrar. O alerta tem sempre a altura do próprio conteúdo: numa grade, não estica para ficar da altura do vizinho.")],
              ]}
            />
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <UiAlert tom="erro"><AlertTitle>{t("Tax ID does not match", "CNPJ não confere")}</AlertTitle><AlertDescription>{t("Check the company name and the number.", "Confira o nome da empresa e o número.")}</AlertDescription></UiAlert>
              <UiAlert tom="aviso" ocultarIconeNoCelular><AlertTitle>{t("Documents under review", "Documentos em análise")}</AlertTitle><AlertDescription>{t("We'll let you know when we're done. (On the phone, this one hides the icon.)", "Avisamos quando terminarmos. (No celular, este esconde o ícone.)")}</AlertDescription></UiAlert>
              <UiAlert tom="info"><AlertTitle>{t("Draft saved", "Rascunho salvo")}</AlertTitle><AlertDescription>{t("You can finish it later.", "Você pode terminar depois.")}</AlertDescription></UiAlert>
              <UiAlert tom="sucesso"><AlertTitle>{t("Deliverables reviewed today.", "Entregas revisadas hoje.")}</AlertTitle></UiAlert>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Dismissible Alerts", "Alertas dispensáveis")}>
          <div id="alerta-fechar" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Alerts have no \"x\" by default. With onFechar, the alert shows the \"x\" in the top right corner: a 32 px button in the text colour of the state, named \"Close\" (or the name in rotuloFechar); on touch screens the tap area grows to 44 px around it. The page decides what happens and hides the alert. Use the \"x\" only when closing does not hide something the person still has to solve: a warning about a problem that is still there has no \"x\" and goes away by itself when the problem is solved. An alert with the accordion arrow never has the \"x\".",
                "Os alertas não têm \"x\" por padrão. Com onFechar, o alerta mostra o \"x\" no canto superior direito: um botão de 32 px na cor de texto do estado, com o nome \"Fechar\" (ou o nome de rotuloFechar); nas telas de toque, a área de toque cresce para 44 px em volta dele. A página decide o que acontece e esconde o alerta. Use o \"x\" só quando fechar não esconde algo que a pessoa ainda precisa resolver: um aviso sobre um problema que continua fica sem \"x\" e some sozinho quando o problema é resolvido. Alerta com a seta do acordeão nunca tem \"x\".",
              )}
            </p>
            <div className="grid gap-3">
              <AlertaQueFecha tom="sucesso" titulo={t("Deliverables reviewed today", "Entregas revisadas hoje")} descricao={t("The schedule stays as agreed.", "O cronograma segue como combinado.")} />
              <AlertaQueFecha tom="info" titulo={t("New features available.", "Novos recursos disponíveis.")} />
            </div>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Use the \"x\" for a message that is only news (\"Deliverables reviewed today\").", "Use o \"x\" para uma mensagem que é só notícia (\"Entregas revisadas hoje\")."),
              t("Give the \"x\" a name that says what it closes when there is more than one alert on the page.", "Dê ao \"x\" um nome que diga o que ele fecha quando houver mais de um alerta na página."),
            ]}
            donts={[
              t("Don't put an \"x\" on a warning about a problem that is still open: the person would lose the warning without solving it.", "Não ponha \"x\" num aviso sobre um problema que continua aberto: a pessoa perderia o aviso sem resolver o problema."),
              t("Don't build the \"x\" by hand: use onFechar.", "Não monte o \"x\" à mão: use onFechar."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Accordion: only for long errors", "Acordeão: só para erros longos")}>
          <div id="alerta-acordeao" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Most alerts stay open, with no accordion, on the computer and on the phone. The accordion is only for an error that needs a lot of explanation, and it is switched on with recolhivel. Closed, it shows the title and, below it, a \"Learn more\" link with a down arrow, which invites the person to open it. Open, the description comes right below the title and the link becomes \"Show less\", at the end. The link has the look of the alert link: underlined, in the text colour of the state. While the alert is an accordion it has no \"x\". An alert with actions never becomes an accordion.",
                "A maioria dos alertas fica aberta, sem acordeão, no computador e no celular. O acordeão é só para um erro que precisa de muita explicação, e é ligado com recolhivel. Fechado, ele mostra o título e, embaixo, o link \"Saiba mais\" com a seta para baixo, que convida a pessoa a abrir. Aberto, a descrição vem logo abaixo do título e o link vira \"Ver menos\", no fim. O link tem o desenho do link do alerta: sublinhado, na cor de texto do estado. Enquanto é acordeão, o alerta não tem \"x\". Alerta com ações nunca vira acordeão.",
              )}
            </p>
            <UiAlert tom="erro" recolhivel rotulosDoAcordeao={{ abrir: t("Learn more", "Saiba mais"), fechar: t("Show less", "Ver menos") }}>
              <AlertTitle>{t("We couldn't import the spreadsheet", "Não foi possível importar a planilha")}</AlertTitle>
              <AlertDescription>
                <p>{t("3 rows have problems:", "3 linhas têm problemas:")}</p>
                <ul>
                  <li>{t("Row 4: the date is empty", "Linha 4: a data está vazia")}</li>
                  <li>{t("Row 9: the amount has letters", "Linha 9: o valor tem letras")}</li>
                  <li>{t("Row 15: the e-mail is missing the @", "Linha 15: falta o @ no e-mail")}</li>
                </ul>
                <p>{t("Fix these rows in the spreadsheet and import it again.", "Corrija essas linhas na planilha e importe de novo.")}</p>
              </AlertDescription>
            </UiAlert>
          </ShowcaseCard>
          <DataTable
            head={[t("recolhivel", "recolhivel"), t("What happens", "O que acontece")]}
            rows={[
              [t("Not set (default)", "Sem a prop (padrão)"), t("The alert stays open, with no accordion, on any screen.", "O alerta fica aberto, sem acordeão, em qualquer tela.")],
              ["true", t("Accordion on any screen, with \"Learn more\" (only for an error that needs a lot of explanation).", "Acordeão em qualquer tela, com \"Saiba mais\" (só para um erro que precisa de muita explicação).")],
            ]}
          />
          <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The link tells screen readers whether the description is open or closed, with a 44 px tap area. The description opens and closes with the height and the fade of the motion tokens; with reduced motion it just appears.",
              "O link diz aos leitores de tela se a descrição está aberta ou fechada, com área de toque de 44 px. A descrição abre e fecha com a altura e o esmaecer dos tokens de movimento; com \"menos movimento\", ela só aparece.",
            )}
          </p>
          <DoDont
            dos={[
              t("Leave the alert open: most messages fit in a title and a short description.", "Deixe o alerta aberto: a maioria das mensagens cabe num título e numa descrição curta."),
              t("Use the accordion for an error that needs a lot of detail, keeping the title visible and the \"Learn more\" link.", "Use o acordeão num erro que precisa de muito detalhe, com o título à mostra e o link \"Saiba mais\"."),
            ]}
            donts={[
              t("Don't hide a short message in an accordion: the person would have to open it to read two lines.", "Não esconda uma mensagem curta num acordeão: a pessoa teria de abrir para ler duas linhas."),
              t("Don't open the accordion by the title alone, with no link: the person may not notice there is more to read.", "Não abra o acordeão só pelo título, sem o link: a pessoa pode não perceber que há mais para ler."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Long description: in topics", "Descrição longa: em tópicos")}>
          <div id="alerta-topicos" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "When the description explains several problems (an error with details, a list of things to fix), it always follows the same order, so the person finds each part without reading everything: 1) a context sentence that says how many and where (\"3 rows have problems:\"); 2) the topics, one per problem, short and with no full stop (\"Row 4: the date is empty\"); 3) a sentence that says what to do (\"Fix these rows in the spreadsheet and import it again.\"). The topics use the alert's own list (ul or ol inside the description), with the bullet in the colour of the description. See the accordion example above.",
                "Quando a descrição explica vários problemas (um erro com detalhes, uma lista de pendências), ela segue sempre a mesma ordem, para a pessoa achar cada parte sem ler tudo: 1) uma frase de contexto, que diz quantos e onde (\"3 linhas têm problemas:\"); 2) os tópicos, um por problema, curtos e sem ponto final (\"Linha 4: a data está vazia\"); 3) uma frase que diz o que fazer (\"Corrija essas linhas na planilha e importe de novo.\"). Os tópicos usam a lista do próprio alerta (ul ou ol dentro da descrição), com o marcador na cor da descrição. Veja o exemplo do acordeão acima.",
              )}
            </p>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("One topic per problem, starting with the place (row, field, item) and then what is wrong.", "Um tópico por problema, começando pelo lugar (linha, campo, item) e depois o que está errado."),
              t("End with a sentence that says what to do.", "Terminar com uma frase que diz o que fazer."),
            ]}
            donts={[
              t("Don't put several problems in one running sentence: the person has to read everything to find theirs.", "Não junte vários problemas numa frase corrida: a pessoa precisa ler tudo para achar o dela."),
              t("Don't use topics for a message of one or two sentences.", "Não use tópicos numa mensagem de uma ou duas frases."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Link inside an alert", "Link dentro do alerta")}>
          <div id="alerta-link" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "A link inside any alert follows the colours of the alert: underlined, in the text colour of the state (blue alert, blue link; red alert, red link), never in the colour of the brand. It is the LinkDoAlerta, from the alert with action. When the only action is a secondary one, the alert has just the link, below the text and lined up with the title, with no filled button. The text can lead into it, ending with \"or:\".",
                "Um link dentro de qualquer alerta segue as cores do alerta: sublinhado, na cor de texto do estado (alerta azul, link azul; alerta vermelho, link vermelho), nunca na cor da marca. É o LinkDoAlerta, do alerta com ação. Quando a única ação é secundária, o alerta tem só o link, embaixo do texto e alinhado com o título, sem botão cheio. O texto pode levar até ele, terminando em \"ou:\".",
              )}
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <AlertaComAcao tom="info" titulo={t("Your answers were recovered", "Seus dados foram recuperados")} acoes={<LinkDoAlerta>{t("Start over", "Começar do zero")}</LinkDoAlerta>}>
                {t("Continue where you left off or:", "Continue de onde parou ou:")}
              </AlertaComAcao>
              <AlertaComAcao tom="erro" titulo={t("Payment not approved", "Pagamento não aprovado")} acoes={<LinkDoAlerta>{t("Change card", "Trocar cartão")}</LinkDoAlerta>}>
                {t("Try again in a few minutes or:", "Tente de novo em alguns minutos ou:")}
              </AlertaComAcao>
            </div>
          </ShowcaseCard>
          <DoDont
            dos={[t("Use the LinkDoAlerta, in the text colour of the state.", "Use o LinkDoAlerta, na cor de texto do estado.")]}
            donts={[t("Don't use the brand-coloured link (Button variant=\"link\") inside an alert: it breaks the colour of the message.", "Não use o link na cor da marca (Button variant=\"link\") dentro de um alerta: ele quebra a cor da mensagem.")]}
          />
        </SubSection>

        <SubSection title={t("Message: title and description", "Mensagem: título e descrição")}>
          <div id="titulo-e-descricao" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Every alert message has two parts. The title is short and bold, in the colour of the state, and says what happened. The description is regular, in grey, and says what the person can do. A single sentence, bold or regular, is not the pattern: split it into title and description.",
                "Toda mensagem de alerta tem duas partes. O título é curto, em negrito, na cor do estado, e diz o que aconteceu. A descrição fica em peso regular, em cinza, e diz o que a pessoa pode fazer. Uma frase só, em negrito ou não, não é o padrão: separe em título e descrição.",
              )}
            </p>
            <DataTable
              head={[t("Part", "Parte"), t("What it says", "O que diz"), t("How it looks", "Como aparece"), t("Example", "Exemplo")]}
              rows={[
                [t("Title (AlertTitle)", "Título (AlertTitle)"), t("What happened, in a few words", "O que aconteceu, em poucas palavras"), t("Bold, 14 px, in the text colour of the tone", "Negrito, 14 px, na cor de texto do tom"), t("No connection to the server", "Sem conexão com o servidor")],
                [t("Description (AlertDescription)", "Descrição (AlertDescription)"), t("What the person can do", "O que a pessoa pode fazer"), t("Regular, 14 px, in grey (--muted-foreground)", "Regular, 14 px, em cinza (--muted-foreground)"), t("Check your internet and try again.", "Confira sua internet e tente novamente.")],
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

        <SubSection title={t("Exception: title only", "Exceção: só título")}>
          <div id="alerta-sem-titulo" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "Only the title: when there is nothing for the person to do and a description would invent content. The title sits centred on the height of the icon and ends with a full stop, because it is the whole message. A supporting sentence without a title (a tip, a remark) is not an alert: use the Note.",
                "Só o título: quando não há nada para a pessoa fazer e uma descrição inventaria conteúdo. O título fica centralizado na altura do ícone e termina com ponto, porque é a mensagem inteira. Uma frase de apoio sem título (uma dica, uma observação) não é alerta: use a Nota.",
              )}
            </p>
            <div className="space-y-3">
              <UiAlert tom="sucesso"><AlertTitle>{t("Deliverables reviewed today.", "Entregas revisadas hoje.")}</AlertTitle></UiAlert>
              <Nota borda tipo="observacao">{t("You can change this later in Settings.", "Você pode mudar isso depois em Configurações.")}</Nota>
            </div>
          </ShowcaseCard>
          <div className="mt-3">
            <VejaEm secao="feedback" ancora="nota" titulo={t("The Note has its own section", "A Nota tem seção própria")} texto={t("Types, the two looks, narrow space and accessibility of the Note are in Feedback > Note.", "Tipos, as duas aparências, espaço estreito e acessibilidade da Nota ficam em Feedback > Nota.")} rotuloBotao={t("See Note", "Ver Nota")} />
          </div>
        </SubSection>

        <SubSection title={t("Text colour and weight", "Cor e peso do texto")}>
          <div id="cor-do-texto-do-alerta" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "The title takes the text colour of the tone: error --error-text, warning --warning-text, info --info-text, success --success-text (the neutral one uses --foreground). The description is always grey (--muted-foreground), in every tone. The title is bold, so it stands apart from the description, which is regular; a <strong> inside the description is bold, in the same grey. The same in the Alert and in the Alert with action.",
                "O título fica na cor de texto do tom: erro --error-text, aviso --warning-text, informação --info-text, sucesso --success-text (o neutro usa --foreground). A descrição fica sempre em cinza (--muted-foreground), em todos os tons. O título fica em negrito, para se separar bem da descrição, que fica em peso regular; um <strong> dentro da descrição vai em negrito, no mesmo cinza. Igual no Alerta e no Alerta com ação.",
              )}
            </p>
            <DataTable
              head={[t("Tone", "Tom"), t("Title (light · dark)", "Título (claro · escuro)"), t("Description (light · dark)", "Descrição (claro · escuro)")]}
              rows={CONTRASTE_DO_ALERTA.map(c => [
                c.tom,
                `${formatarContraste(c.titulo[0], lang, t)} · ${formatarContraste(c.titulo[1], lang, t)}`,
                `${formatarContraste(c.descricao[0], lang, t)} · ${formatarContraste(c.descricao[1], lang, t)}`,
              ])}
            />
            <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t("Contrast of each text on the background of its alert, measured in the browser. AA asks for 4.5:1. In the dark theme, the info title is just below it.", "Contraste de cada texto no fundo do seu alerta, medido no navegador. O AA pede 4,5:1. No tema escuro, o título de informação fica um pouco abaixo disso.")}
            </p>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Leave the colours to the component: title in the tone, description in grey.", "Deixe as cores com o componente: título no tom, descrição em cinza."),
              t("Title in bold (what happened), description regular (what to do), in every alert.", "Título em negrito (o que aconteceu) e descrição em peso regular (o que fazer), em todos os alertas."),
            ]}
            donts={[
              t("Don't paint the description in the tone colour or in black.", "Não pinte a descrição na cor do tom nem de preto."),
              t("Don't write the title and the description with the same weight.", "Não escreva o título e a descrição com o mesmo peso."),
            ]}
          />
        </SubSection>

        <SubSection title={t("Form error", "Erro no formulário")}>
          <div id="erro-no-formulario" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "When a form cannot be sent (required fields missing, an invalid e-mail, a failure when sending), the message goes in an error Alert (tom=\"erro\": the X in a circle) near the send button. Like every alert, the title is in the tone colour, --error-text (the same red as the field's MensagemDeErro), and the description in grey. With 2 errors or more, use ResumoDeErros, which lists each field with a link to it. Each field still shows its own message.",
                "Quando o formulário não pode ser enviado (campo obrigatório vazio, e-mail inválido, falha no envio), a mensagem vai num Alert de erro (tom=\"erro\": o X no círculo) perto do botão de envio. Como em todo alerta, o título fica na cor do tom, --error-text (o mesmo vermelho da MensagemDeErro do campo), e a descrição em cinza. Com 2 erros ou mais, use o ResumoDeErros, que lista cada campo com um link para ele. Cada campo continua com a própria mensagem.",
              )}
            </p>
            <div className="space-y-3">
              <UiAlert tom="erro"><AlertTitle>{t("Could not send", "Não foi possível enviar")}</AlertTitle><AlertDescription>{t("Fill in the required fields (*) and check the e-mail and phone.", "Preencha os campos obrigatórios (*) e confira o e-mail e o telefone.")}</AlertDescription></UiAlert>
            </div>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Use the error Alert (tom=\"erro\") for the form-level message.", "Use o Alert de erro (tom=\"erro\") para a mensagem do formulário."),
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

      {/* ── NOTA ── */}
      {parte === "feedback" && (
      <section id="nota">
        <SectionHeader title={t("Note", "Nota")} description={t("Short supporting text next to a content: a filling tip, a remark, a “Who it's for” in a card. It is not an alert nor a temporary notice: it does not tell about an event or a state (success, warning, error) and it does not go away. That is why it does not use the state colours. Component Nota, in ui/nota.tsx.", "Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um “Para quem” num card. Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some. Por isso não usa as cores de estado. Componente Nota, em ui/nota.tsx.")} />

        <SubSection title={t("Model", "Modelo")}>
          <div id="nota-branca" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "A white card with 16 px corners, in three parts: icon, highlighted term and description. The icon stands alone on the left, in a 40 px round base (light pink base, icon in the brand colour); on the right, the bold term on top and the description below, with no dividing line. A decorative wave sits in the bottom left corner, near the icon, in the colour of the icon base. On a grey background (the page, for example) it has no border: the background already separates the card. On a white or very light background (inside a card, for example), add borda: a thin 1 px border in the border colour, so the note does not blend into the background.",
                "Card branco com cantos de 16 px, em três partes: ícone, termo em destaque e descrição. O ícone fica sozinho à esquerda, numa base redonda de 40 px (base rosa clara, ícone na cor da marca); à direita, o termo em negrito em cima e a descrição embaixo, sem linha de separação. Uma onda decorativa fica no canto inferior esquerdo, perto do ícone, na cor da base do ícone. Sobre um fundo cinza (a página, por exemplo), fica sem borda: o fundo já separa o card. Sobre um fundo branco ou muito claro (dentro de um card, por exemplo), use borda: uma borda fina de 1 px na cor das bordas, para a nota não se misturar com o fundo.",
              )}
            </p>
            <div className="grid gap-4">
              <MolduraDoExemplo rotulo={t("On the grey page: no border", "Sobre a página cinza: sem borda")}>
                <div className="grid gap-4 p-4 sm:p-6">
                  <Nota tipo="dica">{t("Answer in your own words: there are no right answers.", "Responda com suas palavras: não há respostas certas.")}</Nota>
                  <Nota tipo="observacao">{t("You can change this later in Settings.", "Você pode mudar isso depois em Configurações.")}</Nota>
                </div>
              </MolduraDoExemplo>
              <MolduraDoExemplo rotulo={t("On white: with borda", "Sobre o branco: com borda")}>
                <div className="bg-card p-4 sm:p-6">
                  <Nota borda tipo="observacao">{t("The changes apply to the next invoices.", "As mudanças valem para as próximas faturas.")}</Nota>
                </div>
              </MolduraDoExemplo>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Type, term and icon", "Tipo, termo e ícone")}>
          <div id="nota-tipos" className="scroll-mt-32" />
          <DataTable
            head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
            rows={[
              [`tipo="dica"`, t("A suggestion of how to do something. Light bulb icon; term “Tip”.", "Uma sugestão de como fazer. Ícone de lâmpada; termo “Dica”.")],
              [`tipo="observacao" ${t("(default)", "(padrão)")}`, t("A clarification. Note-pad icon; term “Remark”.", "Um esclarecimento. Ícone de bloco de anotação; termo “Observação”.")],
              ["rotulo", t("Swaps the term (“Who it's for”, “Fictitious example”). A “:” at the end is removed, because the term stands alone.", "Troca o termo (“Para quem”, “Exemplo fictício”). Um “:” no fim do termo é tirado, porque o termo fica sozinho.")],
              ["icone", t("Swaps the icon of the type (a lucide icon).", "Troca o ícone do tipo (um ícone lucide).")],
              ["borda", t("Thin border, for a white or very light background.", "Borda fina, para fundo branco ou muito claro.")],
            ]}
          />
          <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            {t("The “i” stays with the info alerts, so the same sign does not have two meanings. The note takes the width of the content around it and has no close button nor action.", "O “i” fica com os alertas de informação, para o mesmo sinal não ter dois sentidos. A nota ocupa a largura do conteúdo em volta e não tem fechar nem ação.")}
          </p>
          <div className="mt-4">
            <ShowcaseCard>
              <Nota borda tipo="dica" rotulo={t("Who it's for:", "Para quem:")}>{t("Teams starting their first research project.", "Equipes começando o primeiro projeto de pesquisa.")}</Nota>
            </ShowcaseCard>
          </div>
        </SubSection>

        <SubSection title={t("Narrow space", "Espaço estreito")}>
          <div id="nota-estreita" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "The note follows its own width, not the screen's. Below 28 rem (on the phone or in a price card), the icon stays on the left with a 32 px base, and the paddings get smaller. The description is 14 px with 20 px lines, in grey, and each line goes to the end before breaking.",
                "A nota segue a própria largura, não a da tela. Abaixo de 28 rem (no celular ou num card de preço), o ícone continua à esquerda, com base de 32 px, e os respiros diminuem. A descrição tem 14 px e linhas de 20 px, em cinza, e cada linha vai até o fim antes de quebrar.",
              )}
            </p>
            <div className="grid max-w-sm gap-4">
              <Nota borda tipo="dica">{t("Use the name people know the company by.", "Use o nome pelo qual as pessoas conhecem a empresa.")}</Nota>
              <Nota borda tipo="observacao">{t("The changes apply to the next invoices.", "As mudanças valem para as próximas faturas.")}</Nota>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Accessibility", "Acessibilidade")}>
          <ShowcaseCard>
            <ul className="m-0 grid list-disc gap-2 pl-5 text-body-sm leading-relaxed text-muted-foreground">
              <li>{t("The term and the description are read together, as one sentence: “Tip: …”. The icon and the wave are hidden from screen readers, because they only decorate.", "O termo e a descrição são lidos juntos, como uma frase: “Dica: …”. O ícone e a onda ficam escondidos dos leitores de tela, porque só enfeitam.")}</li>
              <li>{t("The note has no role of alert or status: it is part of the content and is read in order, like the text around it.", "A nota não tem papel de alerta nem de status: faz parte do conteúdo e é lida na ordem, como o texto em volta.")}</li>
              <li>{t("Nothing to click: no close button and no action.", "Nada para clicar: sem fechar e sem ação.")}</li>
            </ul>
          </ShowcaseCard>
        </SubSection>

        <DoDont
          dos={[
            t("Use the Note for a tip or a remark next to a field, a step or a card.", "Use a Nota para uma dica ou observação ao lado de um campo, de uma etapa ou de um card."),
            t("Pick the type by the meaning: dica to suggest how to do it, observacao to clarify.", "Escolha o tipo pelo sentido: dica para sugerir como fazer, observacao para esclarecer."),
            t("On a white or very light background, use the note with borda.", "Sobre fundo branco ou muito claro, use a nota com borda."),
          ]}
          donts={[
            t("Don't use the Note for an event or a state (saved, failed, expired): that is an Alert or a temporary notice.", "Não use a Nota para um acontecimento ou estado (salvou, falhou, venceu): isso é Alerta ou aviso temporário."),
            t("Don't paint the note in success, warning or error colours, nor put the “i” of the info alerts on it.", "Não pinte a nota com as cores de sucesso, aviso ou erro, nem ponha nela o “i” dos alertas de informação."),
            t("Don't add a close button or an action: when the person has to act, use the Alert with action.", "Não ponha fechar nem ação: quando a pessoa precisa agir, use o Alerta com ação."),
          ]}
        />
      </section>
      )}

      {/* ── TOASTS (aviso temporário) ── */}
      {parte === "feedback" && (
      <section id="toasts">
        <SectionHeader title={t("Temporary notice (toast)", "Aviso temporário (toast)")} description={t("Tells the result of an action and goes away by itself. On the computer it is a band at the top of the screen; on the phone, a bar at the bottom. Mount <Toaster /> once at the root of the app and call toast.success(), toast.error(), toast.warning(), toast.info() or toast.loading() from \"sonner\". Always choose a type: it gives the colour and the icon.", "Conta o resultado de uma ação e some sozinho. No computador, é uma faixa no topo da tela; no celular, uma barra no rodapé. Monte <Toaster /> uma vez na raiz do app e chame toast.success(), toast.error(), toast.warning(), toast.info() ou toast.loading() de \"sonner\". Escolha sempre um tipo: ele dá a cor e o ícone.")} />
        <SubSection title={t("Try it", "Experimente")}>
          <ShowcaseCard>
            <p className="mb-3 text-body-sm text-muted-foreground">{t("Each button shows a real notice (ui/sonner): at the top of the screen on the computer, at the bottom on the phone.", "Cada botão mostra um aviso de verdade (ui/sonner): no topo da tela no computador, no rodapé no celular.")}</p>
            <div className="flex flex-wrap gap-2">
              {AVISOS_DE_EXEMPLO.map(a => (
                <Button key={a.tipo} variant="outline" onClick={() => {
                  const titulo = bi(a.titulo);
                  const opcoes = a.descricao ? { description: bi(a.descricao) } : undefined;
                  if (a.tipo === "loading") { const id = toast.loading(titulo); setTimeout(() => toast.success(t("Changes saved.", "Alterações salvas."), { id }), 1800); }
                  else toast[a.tipo](titulo, opcoes);
                }}>
                  {bi(a.rotulo)}
                </Button>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Computer and phone", "Computador e celular")}>
          <div id="aviso-computador-celular" className="scroll-mt-32" />
          <DataTable
            head={[t("Screen", "Tela"), t("Where and how", "Onde e como"), t("Text", "Texto"), t("Movement", "Movimento")]}
            rows={[
              [
                t("Computer and tablet (640 px and up)", "Computador e tablet (de 640 px em diante)"),
                t("A band from edge to edge at the top of the screen, as tall as the header and covering it entirely, with the icon and the text centred and the close button (“x”) in the right corner. Border only at the bottom and a light shadow.", "Uma faixa de ponta a ponta no topo da tela, da altura do cabeçalho, cobrindo-o por inteiro, com o ícone e o texto centralizados e o Fechar (“x”) no canto direito. Borda só embaixo e sombra leve."),
                t("One sentence, in bold, on one line: the title and the description appear together, with a full stop between them.", "Uma frase só, em negrito, numa linha: o título e a descrição aparecem juntos, com um ponto entre eles."),
                t("Comes down from the top and, at the end of the time, leaves going up.", "Desce de cima e, no fim do tempo, some subindo."),
              ],
              [
                t("Phone (below 640 px)", "Celular (abaixo de 640 px)"),
                t("A bar at the bottom, as wide as the screen with a 16 px margin, square corners, a discreet border and a shadow, with the icon and the text on the left and the close button on the right. The icon lines up with the title, at the top.", "Uma barra no rodapé, na largura da tela com 16 px de margem, cantos retos, borda discreta e sombra, com o ícone e o texto à esquerda e o Fechar à direita. O ícone fica alinhado com o título, no alto."),
                t("At most two lines: the title in bold on top and the description below, in grey.", "No máximo duas linhas: o título em negrito em cima e a descrição embaixo, em cinza."),
                t("Comes up from the bottom and leaves going down.", "Sobe de baixo e some descendo."),
              ],
            ]}
          />
        </SubSection>

        <SubSection title={t("Colour, time and close", "Cor, tempo e fechar")}>
          <div id="aviso-cor-e-tempo" className="scroll-mt-32" />
          <DataTable
            head={[t("Part", "Parte"), t("How it works", "Como funciona")]}
            rows={[
              [t("Colour by type", "Cor por tipo"), t("The same language as the alert, with the same meaning: success green, error red, warning amber, information blue. Light background in the colour of the type, border in the colour of the type, icon and bold text in the text colour of the type. Loading uses the information tone.", "A mesma linguagem do alerta, com o mesmo sentido: sucesso verde, erro vermelho, aviso âmbar, informação azul. Fundo claro na cor do tipo, borda na cor do tipo, ícone e texto em negrito na cor de texto do tipo. O carregando usa o tom de informação.")],
              [t("Time line", "Linha do tempo"), t("A thin line at the foot, in the colour of the type, grows from left to right (the reading direction); when it reaches the end, the notice goes away. It stops while the mouse is over the notice. Loading has no line, because it has no deadline. By default the notice lasts 5 seconds (duration on the Toaster).", "Uma linha fina no pé, na cor do tipo, cresce da esquerda para a direita (o sentido da leitura); quando chega ao fim, o aviso some. Ela para enquanto o mouse está em cima do aviso. O carregando não tem a linha, porque não tem prazo. Por padrão, o aviso dura 5 segundos (duration no Toaster).")],
              [t("Close (“x”)", "Fechar (“x”)"), t("Always there, in the text colour of the type: 32 px of drawing and a 44 px tap area on the phone.", "Sempre presente, na cor de texto do tipo: 32 px de desenho e 44 px de área de toque no celular.")],
              [t("Reduced motion", "Menos movimento"), t("The notice just appears and disappears, without sliding, and the time line does not show.", "O aviso só aparece e some, sem deslizar, e a linha do tempo não aparece.")],
              [t("Line breaks", "Quebra de linha"), t("The text fills each line to the end, like all text in the design system. The notice never cuts the text.", "O texto preenche cada linha até o fim, como todo texto do design system. O aviso nunca corta o texto.")],
            ]}
          />
        </SubSection>

        <SubSection title={t("Writing: two lines on the phone", "Escrita: duas linhas no celular")}>
          <div id="aviso-escrita" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t(
                "On the phone the notice has at most two lines: the title on one and the description on the other. Write each one with up to 30 characters, counting the spaces, so it fits on one line even on the smallest phones. The notice does not cut the text: the two lines depend on the writing. Write the title without a full stop and the description as a complete sentence, because on the computer they become a single sentence with a full stop between them. With no description, the title is the whole message and ends with a full stop.",
                "No celular, o aviso tem no máximo duas linhas: o título numa e a descrição na outra. Escreva cada um com até 30 caracteres, contando os espaços, para caber numa linha até nos celulares menores. O aviso não corta o texto: quem garante as duas linhas é a escrita. Escreva o título sem ponto final e a descrição como frase completa, porque no computador os dois viram uma frase só, com um ponto entre eles. Sem descrição, o título é a mensagem inteira e termina com ponto.",
              )}
            </p>
            <DataTable
              head={[t("Type", "Tipo"), t("Title", "Título"), t("Description", "Descrição"), t("On the computer", "No computador")]}
              rows={AVISOS_DE_EXEMPLO.filter(a => a.tipo !== "loading").map(a => [
                bi(a.rotulo),
                `${bi(a.titulo)} (${bi(a.titulo).length})`,
                a.descricao ? `${bi(a.descricao)} (${bi(a.descricao).length})` : "—",
                a.descricao ? `${bi(a.titulo)}. ${bi(a.descricao)}` : bi(a.titulo),
              ])}
            />
            <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              {t("In brackets, the number of characters, counting the spaces.", "Entre parênteses, o número de caracteres, contando os espaços.")}
            </p>
          </ShowcaseCard>
          <DoDont
            dos={[
              t("Title with up to 30 characters, without a full stop: what happened (\"Couldn't save\").", "Título com até 30 caracteres, sem ponto final: o que aconteceu (\"Não foi possível salvar\")."),
              t("Description with up to 30 characters, as a complete sentence: what to do (\"Check your connection.\").", "Descrição com até 30 caracteres, como frase completa: o que fazer (\"Verifique a conexão.\")."),
              t("Always choose a type (success, error, warning, info or loading).", "Escolha sempre um tipo (sucesso, erro, aviso, informação ou carregando)."),
            ]}
            donts={[
              t("Don't write a long sentence (\"We couldn't save your changes because the connection dropped.\"): on the phone it goes past two lines.", "Não escreva uma frase longa (\"Não foi possível salvar as alterações porque a conexão caiu.\"): no celular, ela passa de duas linhas."),
              t("Don't end the title with a full stop when there is a description: on the computer the notice already puts one between them.", "Não termine o título com ponto quando houver descrição: no computador, o aviso já põe um entre os dois."),
              t("Don't use the notice for something the person must still see or solve: it goes away by itself. Use an Alert.", "Não use o aviso para algo que a pessoa ainda precisa ver ou resolver: ele some sozinho. Use um Alerta."),
            ]}
          />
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

        <SubSection title={t("Form with more than 5 steps", "Formulário com mais de 5 etapas")}>
          <div id="progress-etapas" className="scroll-mt-32 space-y-4">
            <p className="text-body-sm text-muted-foreground">
              {t("Up to 5 steps, the form uses the Stepper. With more than 5, it uses this Progress bar: the name of the step on top, with “Step X of N” below it on the phone and to its right on the computer; the track stays light gray and the bar fills as the steps are done. Many steps side by side get cramped and hard to read. The step-by-step form (MolduraDoCadastro) switches by itself. Inside a window, on the phone and the tablet, the window title and “Step X of N” disappear when the person scrolls, and the step name and the bar stay; on the computer, nothing disappears.", "Até 5 etapas, o formulário usa o Stepper. Com mais de 5, usa esta Barra de progresso: o nome da etapa em cima, com “Etapa X de N” embaixo dele no celular e à direita no computador; o trilho fica cinza claro e a barra enche conforme as etapas ficam prontas. Muitas etapas lado a lado ficam apertadas e difíceis de ler. O cadastro em etapas (MolduraDoCadastro) troca sozinho. Dentro de uma janela, no celular e no tablet, o título da janela e “Etapa X de N” somem quando a pessoa rola, e ficam o nome da etapa e a barra; no computador, nada some.")}
            </p>
            <DemoProgressoDoCadastro />
          </div>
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
    group: t("Temporary notice (toast)", "Aviso temporário (toast)"),
    tokens: [
      { name: "--popover",           description: t("Base of the notice, under the light tint of the type", "Base do aviso, embaixo da tinta clara do tipo"), light: "#FFFFFF", dark: "rgba(19,26,39,0.95)", isColor: true },
      { name: "--muted-foreground",  description: t("Description on the phone", "Descrição no celular"), light: "#5A6A80", dark: "#8898B0", isColor: true },
      { name: "--shadow-md",         description: t("Shadow of the band at the top (computer)", "Sombra da faixa do topo (computador)"), light: "0 4px 12px …" },
      { name: "--shadow-xl",         description: t("Shadow of the bar at the bottom (phone)", "Sombra da barra do rodapé (celular)"), light: "0 16px 48px …" },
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

/* Formulário com mais de 5 etapas: a moldura do cadastro troca o Stepper pela Barra de progresso sozinha. */
function DemoProgressoDoCadastro() {
  const { t } = useI18n();
  const etapas = [{ titulo: t("Your details", "Seus dados") }, { titulo: t("Address", "Endereço") }, { titulo: t("Experience", "Experiência") }, { titulo: t("Areas", "Áreas") }, { titulo: t("Availability", "Disponibilidade") }, { titulo: t("Portfolio", "Portfólio") }, { titulo: t("Review", "Revisão") }];
  const [atual, setAtual] = useState(2);
  const ultima = atual === etapas.length - 1;
  return (
    <MolduraDoCadastro etapas={etapas} atual={atual} rotulo={t("Registration steps", "Etapas do cadastro")}>
      <EtapaDoCadastro
        titulo={etapas[atual].titulo}
        obrigatorios={t("Field(s) marked with (*) are required.", "Campo(s) marcado(s) com (*) são obrigatório(s).")}
        onSubmit={(e) => { e.preventDefault(); setAtual((a) => (a + 1) % etapas.length); }}
        barra={<BarraDaEtapa onVoltar={atual > 0 ? () => setAtual((a) => a - 1) : undefined} rotuloContinuar={ultima ? t("Start over", "Recomeçar") : t("Continue", "Continuar")} />}
      >
        <CampoDoCadastro rotulo={etapas[atual].titulo} obrigatorio placeholder={t("Type here", "Digite aqui")} />
      </EtapaDoCadastro>
    </MolduraDoCadastro>
  );
}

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
