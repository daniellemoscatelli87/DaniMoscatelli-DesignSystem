import React from "react";
import { TokenTable, type TokenGroup } from "./shared/TokenTable";
import { valorDoToken } from "./shared/temaTokens";
import { Heading } from "@/app/components/ui/heading";
import { Check, X } from "lucide-react";
import { useI18n } from "../../i18n";
import { VejaEm } from "./shared/VejaEm";
import { SectionHeader } from "./shared/SectionHeader";

const graphiteScale = [
  { name: "50",  var: "--graphite-50",  hex: "#EDF0F5" },
  { name: "100", var: "--graphite-100", hex: "#D6DCE6" },
  { name: "200", var: "--graphite-200", hex: "#B3BDD0" },
  { name: "300", var: "--graphite-300", hex: "#8898B0" },
  { name: "400", var: "--graphite-400", hex: "#627288" },
  { name: "500", var: "--graphite-500", hex: "#495669" },
  { name: "600", var: "--graphite-600", hex: "#374155" },
  { name: "700", var: "--graphite-700", hex: "#283043" },
  { name: "800", var: "--graphite-800", hex: "#1C2333" },
  { name: "900", var: "--graphite-900", hex: "#131A27" },
  { name: "950", var: "--graphite-950", hex: "#0D1119" },
];

const crimsonScale = [
  { name: "50",  hex: "#FDF2F2" },
  { name: "100", hex: "#F9DADA" },
  { name: "200", hex: "#F3B3B3" },
  { name: "300", hex: "#E88080" },
  { name: "400", hex: "#D44D4D" },
  { name: "500", hex: "#B82828" },
  { name: "600", hex: "#8C1B1B" },
  { name: "700", hex: "#6D1313" },
  { name: "800", hex: "#520E0E" },
  { name: "900", hex: "#3A0909" },
  { name: "950", hex: "#220505" },
];

const semanticColors = [
  { name: "Background", pt: "Fundo",       token: "--background",        swatch: "bg-background",       text: "text-foreground", light: "#F6F7F9", dark: "#0D1119" },
  { name: "Surface (Card)", pt: "Superfície (Card)",   token: "--card",              swatch: "bg-card",             text: "text-card-foreground", light: "#FFFFFF", dark: "rgba(19,26,39,.75)" },
  { name: "Foreground", pt: "Texto (foreground)",       token: "--foreground",        swatch: "bg-foreground",       text: "text-background", light: "#131A27", dark: "#E4E9F0" },
  { name: "Muted", pt: "Suave (muted)",            token: "--muted-foreground",  swatch: "bg-muted-foreground", text: "text-background", light: "#5A6A80", dark: "#8898B0" },
  { name: "Primary", pt: "Primária",          token: "--primary",           swatch: "bg-primary",          text: "text-primary-foreground", light: "#CC4545", dark: "#CC4545" },
  { name: "Selected", pt: "Selecionado",      token: "--primary-suave",     swatch: "bg-primary-suave",    text: "text-primary-text", light: "#FCEEEE", dark: "rgba(212,77,77,.22)" },
  { name: "Highlight", pt: "Destaque",        token: "--primary-muted",     swatch: "bg-primary-muted",    text: "text-primary-text", light: "#FAE4E4", dark: "rgba(212,77,77,.15)" },
  { name: "Hover", pt: "Hover",               token: "--accent",            swatch: "bg-accent",           text: "text-foreground", light: "#E8EDF3", dark: "rgba(40,48,67,.6)" },
  { name: "Border", pt: "Borda",           token: "--border",            swatch: "bg-border",           text: "text-foreground", light: "rgba(19,26,39,.09)", dark: "rgba(255,255,255,.07)" },
  { name: "Success", pt: "Sucesso",          token: "--success",           swatch: "bg-success",          text: "text-white", light: "#388459", dark: "#22C55E" },
  { name: "Warning", pt: "Aviso",          token: "--warning",           swatch: "bg-warning",          text: "text-warning-foreground", light: "#F0A020", dark: "#F5B040" },
  { name: "Error", pt: "Erro",            token: "--error",             swatch: "bg-error",            text: "text-error-foreground", light: "#B82828", dark: "#E88080" },
  { name: "Info", pt: "Informação",             token: "--info",              swatch: "bg-info",             text: "text-white", light: "#3D7CAA", dark: "#3B82F6" },
  { name: "Success text", pt: "Texto de sucesso", token: "--success-text",    swatch: "bg-success-text",     text: "text-white", light: "#327650", dark: "#22C55E" },
  { name: "Warning text", pt: "Texto de aviso",   token: "--warning-text",    swatch: "bg-warning-text",     text: "text-white", light: "#935E0A", dark: "#F5B040" },
  { name: "Error text", pt: "Texto de erro",      token: "--error-text",      swatch: "bg-error-text",       text: "text-white", light: "#B82828", dark: "#E88080" },
  { name: "Info text", pt: "Texto de info",       token: "--info-text",       swatch: "bg-info-text",        text: "text-white", light: "#366E97", dark: "#3B82F6" },
];

/** Tamanho em px de cada token de texto (classes text-*, definidas em theme.css). */
const PX_DO_TOKEN: Record<string, string> = {
  "text-caption-sm": "10px", "text-caption": "11px", "text-label": "12px", "text-body-sm": "14px", "text-body": "16px", "text-body-lg": "18px",
  "text-h4": "20px", "text-h3": "24px", "text-h2": "32px", "text-h1": "40px",
  "text-display-md": "36px", "text-display-lg": "48px", "text-display-xl": "64px",
};

const DISPLAY_TOKEN: Record<string, string> = { "4rem": "text-display-xl", "3rem": "text-display-lg", "2.25rem": "text-display-md", "1.5rem": "text-h3" };

const typeScaleItems = [
  { label: "H1",          size: "text-h1",   weight: "font-bold",     tracking: "tracking-[-0.02em]",  sample: "Heading One", ptLabel: "H1", ptSample: "Título Um" },
  { label: "H2",          size: "text-h2",     weight: "font-bold",     tracking: "tracking-[-0.015em]", sample: "Heading Two", ptLabel: "H2", ptSample: "Título Dois" },
  { label: "H3",          size: "text-h3",   weight: "font-semibold", tracking: "tracking-[-0.01em]",  sample: "Heading Three", ptLabel: "H3", ptSample: "Título Três" },
  { label: "H4",          size: "text-h4",  weight: "font-semibold", tracking: "",                    sample: "Heading Four", ptLabel: "H4", ptSample: "Título Quatro" },
  { label: "Subtitle L",  size: "text-h4",  weight: "font-medium",   tracking: "",                    sample: "Section subtitle large — contextual emphasis", ptLabel: "Subtítulo G", ptSample: "Subtítulo de seção grande — ênfase contextual" },
  { label: "Subtitle",    size: "text-body-lg", weight: "font-medium",   tracking: "",                    sample: "Section subtitle — contextual emphasis", ptLabel: "Subtítulo", ptSample: "Subtítulo de seção — ênfase contextual" },
  { label: "Body Large",  size: "text-body-lg", weight: "font-normal",   tracking: "",                    sample: "Large body — introductions, institutional pages and strategic copy.", ptLabel: "Corpo grande", ptSample: "Corpo grande — introduções, páginas institucionais e textos estratégicos." },
  { label: "Body",        size: "text-body",     weight: "font-normal",   tracking: "",                    sample: "Standard body text used for most content and descriptions.", ptLabel: "Corpo", ptSample: "Texto padrão usado na maior parte do conteúdo e das descrições." },
  { label: "Body Small",  size: "text-body-sm", weight: "font-normal",   tracking: "",                    sample: "Small body — secondary info, cards and component copy.", ptLabel: "Corpo pequeno", ptSample: "Corpo pequeno — informações secundárias, cards e textos de componentes." },
  { label: "Label",       size: "text-label",  weight: "font-semibold", tracking: "tracking-[0.08em]",   sample: "DISCOVERY · STRATEGY · EXPERIENCE", ptLabel: "Rótulo", ptSample: "DESCOBERTA · ESTRATÉGIA · EXPERIÊNCIA" },
  { label: "Caption",     size: "text-caption",weight: "font-medium",   tracking: "tracking-[0.10em]",   sample: "CATEGORIES · DATES · METADATA · OVERLINE", ptLabel: "Legenda", ptSample: "CATEGORIAS · DATAS · METADADOS · OVERLINE" },
  { label: "Caption S",   size: "text-caption-sm", weight: "font-semibold", tracking: "tracking-[0.08em]", sample: "STEP NAME · STATUS", ptLabel: "Legenda pequena", ptSample: "NOME DA ETAPA · SITUAÇÃO" },
  { label: "Button",      size: "text-body-sm", weight: "font-semibold", tracking: "tracking-[-0.01em]",  sample: "Button Label", ptLabel: "Botão", ptSample: "Rótulo do Botão" },
];

const displayScaleItems = [
  { label: "Display XL", size: "4rem",   weight: "700", tracking: "-0.03em",  sample: "DESIGN WHAT'S NEXT.", ptLabel: "Display XL", ptSample: "PROJETE O QUE VEM A SEGUIR." },
  { label: "Display L",  size: "3rem",   weight: "700", tracking: "-0.025em", sample: "MAKE EXPERIENCE MATTER.", ptLabel: "Display G", ptSample: "FAÇA A EXPERIÊNCIA IMPORTAR." },
  { label: "Display M",  size: "2.25rem",weight: "600", tracking: "-0.02em",  sample: "Build for change.", ptLabel: "Display M", ptSample: "Construa para a mudança." },
  { label: "Statement",  size: "1.5rem", weight: "500", tracking: "-0.01em",  sample: "Innovation · Technology · Energy", ptLabel: "Declaração", ptSample: "Inovação · Tecnologia · Energia" },
];

const radiusScale = [
  { name: "XS — 6px",   value: "6px",   cls: "rounded-xs" },
  { name: "SM — 8px",   value: "8px",   cls: "rounded-sm" },
  { name: "MD — 12px",  value: "12px",  cls: "rounded-md" },
  { name: "LG — 16px",  value: "16px",  cls: "rounded-lg" },
  { name: "XL — 24px",  value: "24px",  cls: "rounded-xl" },
  { name: "Full",       value: "9999px",cls: "rounded-full" },
];

const spacingScale = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];

const shadowTokens = [
  { name: "shadow-xs",  label: "Subtle", pt: "Sutil",    css: "0 1px 2px rgba(13,17,25,0.05)" },
  { name: "shadow-sm",  label: "Small", pt: "Pequena",     css: "0 1px 3px rgba(13,17,25,0.07), 0 2px 6px rgba(13,17,25,0.05)" },
  { name: "shadow",     label: "Default", pt: "Padrão",   css: "0 2px 6px rgba(13,17,25,0.07), 0 6px 20px rgba(13,17,25,0.05)" },
  { name: "shadow-md",  label: "Medium", pt: "Média",    css: "0 4px 12px rgba(13,17,25,0.08), 0 12px 36px rgba(13,17,25,0.06)" },
  { name: "shadow-lg",  label: "Large", pt: "Grande",     css: "0 8px 24px rgba(13,17,25,0.09), 0 24px 64px rgba(13,17,25,0.07)" },
  { name: "shadow-xl",  label: "XL", pt: "XL",        css: "0 16px 48px rgba(13,17,25,0.10), 0 40px 96px rgba(13,17,25,0.08)" },
];


function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h3 className="text-body-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-4">{title}</h3>
      {children}
    </div>
  );
}

export function FoundationShowcase() {
  const { t, bi } = useI18n();
  const foundationTokenGroups = getFoundationTokenGroups(t);
  return (
    <div className="space-y-16">

      {/* ── COLORS ── */}
      <section id="colors">
        <SectionHeader title={t("Color Palette", "Paleta de cores")} description={t("A cold graphite gray system with subtle blue undertones paired with a burnt crimson accent.", "Um sistema de cinza grafite frio com sutis tons de azul, combinado a um acento carmim queimado.")} />

        <SubSection title={t("Graphite Scale", "Escala Graphite")}>
          <div className="grid grid-cols-11 gap-1">
            {graphiteScale.map((c) => (
              <div key={c.name} className="flex flex-col gap-1">
                <div
                  className="h-14 rounded-sm border border-border/40"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-caption font-medium text-muted-foreground text-center">{c.name}</span>
                <span className="text-caption text-muted-foreground/70 text-center font-mono">{c.hex}</span>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title={t("Crimson Scale", "Escala Crimson")}>
          <div className="grid grid-cols-11 gap-1">
            {crimsonScale.map((c) => (
              <div key={c.name} className="flex flex-col gap-1">
                <div
                  className="h-14 rounded-sm border border-border/40"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-caption font-medium text-muted-foreground text-center">{c.name}</span>
                <span className="text-caption text-muted-foreground/70 text-center font-mono">{c.hex}</span>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title={t("Light pinks: selected, hover and highlight", "Rosas claros: selecionado, hover e destaque")}>
          <div id="cores-selecao" className="grid gap-3 md:grid-cols-3">
            {[
              { token: "--primary-suave", nome: t("Selected", "Selecionado"), classe: "bg-[var(--primary-suave)] text-primary-text", uso: t("The middle pink. The active menu item, the selected chip, segment and row, the chosen plan. It stays pink when the pointer is over it. Text in --primary-text: 5.5:1.", "O rosa do meio. Item ativo do menu, chip, segmento e linha selecionados, plano escolhido. Continua rosa com o mouse em cima. Texto em --primary-text: 5,5:1.") },
              { token: "--accent", nome: t("Hover", "Hover"), classe: "bg-accent text-foreground", uso: t("Light grey, never pink. Shows that an item that is not selected can be clicked. Text in --foreground (14.8:1) or --muted-foreground (4.7:1). Full-width list rows use --row-hover, a lighter grey.", "Cinza claro, nunca rosa. Mostra que um item não selecionado pode ser clicado. Texto em --foreground (14,8:1) ou --muted-foreground (4,7:1). Linhas de lista de ponta a ponta usam o --row-hover, um cinza mais claro.") },
              { token: "--primary-muted", nome: t("Highlight", "Destaque"), classe: "bg-[var(--primary-muted)] text-primary-text", uso: t("Bases of clickable icons (IconeComBase clicavel), status chips and support bands. It never marks a selection. Text in --primary-text: 5.1:1.", "Bases de ícones clicáveis (IconeComBase clicavel), chips de estado e faixas de apoio. Nunca marca seleção. Texto em --primary-text: 5,1:1.") },
            ].map(n => (
              <div key={n.token} className="rounded-xl border border-border bg-card p-4">
                <div className={`flex h-10 items-center rounded-sm px-3 text-body-sm font-medium ${n.classe}`}>{n.nome}</div>
                <p className="mt-2 font-mono text-label text-muted-foreground">{n.token} · {valorDoToken(n.token)?.claro}</p>
                <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{n.uso}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{t(
            "The same in both design systems: the selected state uses the middle pink, hover becomes light grey, and the stronger pink is only for highlights. A selected item under the pointer keeps the selected pink.",
            "Igual nos dois design systems: o selecionado fica no rosa do meio, o hover passa a ser cinza claro e o rosa mais forte é só para destaque. Um item selecionado com o mouse em cima continua no rosa do selecionado.",
          )}</p>
        </SubSection>

        <SubSection title={t("Semantic Tokens", "Tokens semânticos")}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {semanticColors.map((c) => (
              <div key={c.name} className="flex flex-col gap-2">
                <div className={`h-12 rounded-md border border-border/40 ${c.swatch}`} />
                <div>
                  <div className="text-body-sm font-medium text-foreground">{bi({ en: c.name, pt: c.pt })}</div>
                  <div className="text-caption text-muted-foreground font-mono">{c.token}</div>
                  <div className="mt-1 space-y-1 font-mono text-caption">
                    <div className="flex items-center justify-between gap-2 text-muted-foreground">
                      <span className="uppercase tracking-[0.08em] opacity-70">{t("Light", "Claro")}</span>
                      <span className="text-foreground/80">{valorDoToken(c.token)?.claro ?? c.light}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-muted-foreground">
                      <span className="uppercase tracking-[0.08em] opacity-70">{t("Dark", "Escuro")}</span>
                      <span className="text-foreground/80">{valorDoToken(c.token)?.escuro ?? c.dark}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SubSection>
      </section>

      {/* ── TYPOGRAPHY ── */}
      <section id="typography" className="space-y-10">
        <SectionHeader title={t("Typography", "Tipografia")} description={t("Three-family system with complementary roles: clarity, impact and emotion.", "Sistema de três famílias com papéis complementares: clareza, impacto e emoção.")} />

        <SubSection title={t("Headline with highlight (hero pattern)", "Título com destaque (padrão do hero)")}>
          <div className="bg-card rounded-lg border border-border p-6 sm:p-8 space-y-6" style={{ boxShadow: "var(--shadow-xs)" }}>
            <Heading level={2} size="hero">{t("Turn people's experience into a **strategic asset** for your business.", "Transforme a experiência das pessoas em **ativo estratégico** para o seu negócio.")}</Heading>
            <div className="h-px bg-border" />
            <div className="grid gap-6 md:grid-cols-2">
              <div><p className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">{t("Page title", "Título de página")}</p><Heading level={3} size="page">{t("Design **principles**", "Princípios de **design**")}</Heading></div>
              <div><p className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">{t("Section / card", "Seção / card")}</p><Heading level={3} size="section">{t("Join **our network**", "Faça parte da **nossa rede**")}</Heading></div>
            </div>
            <ul className="grid gap-1 text-body-sm text-muted-foreground sm:grid-cols-2">
              <li>• {t("One highlight per title, one to three words, in the primary color; never the whole title.", "Um destaque por título, de uma a três palavras, na cor primária; nunca o título inteiro.")}</li>
              <li>• {t("Highlight the expression that carries the value (“strategic asset”), not a connector.", "Destaque a expressão que carrega o valor (“ativo estratégico”), não um conectivo.")}</li>
              <li>• {t("Plus Jakarta Sans Bold (700), as on the site hero. Hero: tracking -0.03em, line height 1.1. Page: -0.035em. Section: -0.02em.", "Plus Jakarta Sans Bold (700), como no hero do site. Hero: tracking -0,03em, entrelinha 1,1. Página: -0,035em. Seção: -0,02em.")}</li>
              <li>• {t("Large text, so the primary color passes contrast on light and dark backgrounds.", "Texto grande, então a cor primária passa no contraste nos fundos claro e escuro.")}</li>
            </ul>
            <pre className="whitespace-pre-wrap break-words rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { Heading } from "@/app/components/ui/heading";
<Heading level={1} size="hero">Transforme a experiência das pessoas em **ativo estratégico** para o seu negócio.</Heading>`}</code></pre>
          </div>
        </SubSection>

        {/* ── Role overview ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              role: "PRIMARY", roleLabel: t("PRIMARY", "PRIMÁRIA"),
              family: "Plus Jakarta Sans",
              token: "--font-sans",
              proportion: "70%",
              pillColor: "bg-primary/10 text-primary-text border-primary/20",
              barColor: "bg-primary",
              traits: [t("Human", "Humano"), t("Functional", "Funcional"), t("Clear", "Claro"), t("System", "Sistema")],
              uses: t("Body · Headings · UI · Navigation · Buttons · Forms", "Corpo · Títulos · UI · Navegação · Botões · Formulários"),
              weights: "400 · 500 · 600 · 700 · 800",
              specimen: t("The quick brown fox jumps.", "A rápida raposa marrom pula."),
              specimenStyle: { fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "-0.02em" },
            },
            {
              role: "DISPLAY", roleLabel: t("DISPLAY", "DISPLAY"),
              family: "Space Grotesk",
              token: "--font-display",
              proportion: "20%",
              pillColor: "bg-info/10 text-info-text border-info/20",
              barColor: "bg-info",
              traits: [t("Innovation", "Inovação"), t("Impact", "Impacto"), t("Technology", "Tecnologia"), t("Energy", "Energia")],
              uses: t("Hero headlines · Campaigns · Numbers · Statements · Strategic sections", "Títulos hero · Campanhas · Números · Declarações · Seções estratégicas"),
              weights: "500 · 600 · 700",
              specimen: t("MAKE IT MATTER.", "FAÇA IMPORTAR."),
              specimenStyle: { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "-0.025em" },
            },
            {
              role: "ACCENT", roleLabel: t("ACCENT", "ACENTO"),
              family: "Fraunces",
              token: "--font-accent",
              proportion: "10%",
              pillColor: "bg-warning/10 text-warning-text border-warning/20",
              barColor: "bg-warning",
              traits: [t("Emotion", "Emoção"), t("Editorial", "Editorial"), t("Personality", "Personalidade"), t("Humanity", "Humanidade")],
              uses: t("Manifestos · Quotes · Emotional statements · Editorial headings · Storytelling", "Manifestos · Citações · Declarações emocionais · Títulos editoriais · Storytelling"),
              weights: t("Regular · Italic", "Regular · Itálico"),
              specimen: t("But make it human.", "Mas faça humano."),
              specimenStyle: { fontFamily: "var(--font-accent)", fontStyle: "italic", fontWeight: 400, fontSize: "1.5rem" },
            },
          ].map(f => (
            <div key={f.role} className="rounded-lg border border-border bg-card p-5 flex flex-col gap-4" style={{ boxShadow: "var(--shadow-xs)" }}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className={`inline-block px-2 py-1 rounded-sm border text-caption font-bold tracking-[0.08em] ${f.pillColor}`}>{f.roleLabel}</span>
                  <p className="mt-1 text-body font-bold text-foreground leading-tight break-words">{f.family}</p>
                  <p className="text-caption font-mono text-muted-foreground mt-1">{f.token}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-h3 font-black text-foreground leading-none">{f.proportion}</p>
                  <p className="text-caption text-muted-foreground mt-1">{t("of usage", "de uso")}</p>
                </div>
              </div>

              {/* Proportion bar */}
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${f.barColor}`} style={{ width: f.proportion }} />
              </div>

              {/* Traits */}
              <div className="flex flex-wrap gap-1">
                {f.traits.map((tr, ti) => (
                  <span key={ti} className="px-2 py-1 rounded-sm bg-muted text-caption font-semibold text-muted-foreground">{tr}</span>
                ))}
              </div>

              {/* Specimen */}
              <div className="rounded-md bg-muted/40 border border-border/60 px-4 py-3 min-h-[52px] flex items-center">
                <span style={f.specimenStyle} className="text-foreground leading-tight">{f.specimen}</span>
              </div>

              {/* Meta */}
              <div className="space-y-1 text-caption">
                <p className="text-muted-foreground leading-relaxed"><span className="font-semibold text-foreground/70">{t("Use in:", "Usar em:")}</span> {f.uses}</p>
                <p className="text-muted-foreground"><span className="font-semibold text-foreground/70">{t("Weights:", "Pesos:")}</span> {f.weights}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Sem viúvas ── */}
        <div id="sem-viuvas" className="scroll-mt-32 space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="text-body-sm font-bold text-foreground uppercase tracking-[0.07em]">{t("No widows", "Sem viúvas")}</h3>
            <div className="h-px flex-1 bg-border" />
          </div>
          <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "A line never ends with a short loose word: an article, a preposition or a conjunction (a, an, the, of, to, in, and, or…; in Portuguese, e, a, o, ou, de, do, da, no, na, em, para, com…). The short word stays tied to the next one and the two change lines together. It applies to every text: titles, descriptions, alerts, labels, help texts, buttons, documentation and examples. The DS text components (alerts, account frame, page header, empty states, fields and the steps of a form) already apply it; in text written by hand outside them, use semViuvas (ui/utils.ts), which ties the short word to the next with a non-breaking space.",
              "Uma linha nunca termina com uma palavra curta solta: artigo, preposição ou conjunção (e, a, o, ou, de, do, da, no, na, em, para, com…). A palavra curta fica presa à seguinte, e as duas mudam de linha juntas. Vale para todo texto: títulos, descrições, alertas, rótulos, textos de ajuda, botões, documentação e exemplos. Os componentes de texto do DS (alertas, moldura de conta, cabeçalho da página, estados vazios, campos e as etapas do cadastro) já aplicam a regra; em texto escrito à mão fora deles, use semViuvas (ui/utils.ts), que prende a palavra curta à seguinte com um espaço que não quebra.",
            )}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-error-text">{t("Don't", "Não faça")}</p>
              <p className="text-subtitle font-bold leading-snug text-foreground">{t("We couldn't import the", "Não foi possível importar a")}<br />{t("spreadsheet", "planilha")}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-success-text">{t("Do", "Faça")}</p>
              <p className="text-subtitle font-bold leading-snug text-foreground">{t("We couldn't import", "Não foi possível importar")}<br />{t("the spreadsheet", "a planilha")}</p>
            </div>
          </div>
        </div>

        {/* ── Plus Jakarta Sans — escala ── */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="text-body-sm font-bold text-foreground uppercase tracking-[0.07em]">Plus Jakarta Sans — {t("Type scale", "Escala tipográfica")}</h3>
            <div className="h-px flex-1 bg-border" />
          </div>
          <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "Each size of the scale is a token: text-caption-sm (10 px), text-caption (11 px), text-label (12), text-body-sm and text-button (14), text-body (16), text-body-lg and text-subtitle (18), text-h4 and text-subtitle-lg (20), text-h3 (24), text-h2 (32), text-h1 (40) and text-display-md, -lg and -xl (36, 48 and 64). Use only these classes, never a size typed by hand. A size outside the scale goes to the nearest step: 13 px becomes 14, 15 becomes 16, 9 becomes 10, 28 becomes 32. The 10 px size is used only in short labels in capital letters with wider letter spacing (for example, a step name in a compact strip); never in lowercase text or in sentences. The names are the same in the FindLook Design System. All text (headings, labels and paragraphs) fills each line to the end before breaking, with the normal line break; sometimes a single word ends up on the last line, and that is expected.",
              "Cada tamanho da escala é um token: text-caption-sm (10 px), text-caption (11 px), text-label (12), text-body-sm e text-button (14), text-body (16), text-body-lg e text-subtitle (18), text-h4 e text-subtitle-lg (20), text-h3 (24), text-h2 (32), text-h1 (40) e text-display-md, -lg e -xl (36, 48 e 64). Use só essas classes, nunca um tamanho digitado à mão. Um tamanho fora da escala vai para o passo mais perto: 13 px vira 14, 15 vira 16, 9 vira 10, 28 vira 32. O tamanho de 10 px só é usado em rótulos curtos em letras maiúsculas, com espaçamento maior entre as letras (por exemplo, o nome da etapa numa faixa compacta); nunca em texto com letras minúsculas nem em frases. Os nomes são os mesmos no FindLook Design System. Todo texto (títulos, rótulos e parágrafos) preenche cada linha até o fim antes de quebrar, com a quebra normal; às vezes uma palavra fica sozinha na última linha, e tudo bem.",
            )}
          </p>
          <div className="bg-card rounded-lg border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-xs)" }}>
            {typeScaleItems.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-baseline gap-6 px-6 py-4 ${i < typeScaleItems.length - 1 ? "border-b border-border/60" : ""}`}
              >
                <div className="w-24 shrink-0">
                  <span className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t(item.label, item.ptLabel)}</span>
                </div>
                <div className={`${item.size} ${item.weight} ${item.tracking} text-foreground leading-tight flex-1 min-w-0 [overflow-wrap:anywhere]`}
                  style={{ fontFamily: "var(--font-sans)" }}>
                  {t(item.sample, item.ptSample)}
                </div>
                <div className="shrink-0 hidden md:flex gap-3 text-caption text-muted-foreground font-mono">
                  <span>{item.size}</span>
                  <span>{PX_DO_TOKEN[item.size]}</span>
                  <span>{item.weight.replace("font-", "")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Space Grotesk — escala display ── */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="text-body-sm font-bold text-foreground uppercase tracking-[0.07em]">Space Grotesk — {t("Display Scale", "Escala display")}</h3>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="bg-card rounded-lg border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-xs)" }}>
            {displayScaleItems.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-baseline gap-6 px-6 py-4 ${i < displayScaleItems.length - 1 ? "border-b border-border/60" : ""}`}
              >
                <div className="w-24 shrink-0">
                  <span className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t(item.label, item.ptLabel)}</span>
                </div>
                <div
                  className="text-foreground leading-tight flex-1 min-w-0"
                  style={{ fontFamily: "var(--font-display)", fontWeight: item.weight, fontSize: item.size, letterSpacing: item.tracking, overflowWrap: "anywhere" }}>
                  {t(item.sample, item.ptSample)}
                </div>
                <div className="shrink-0 hidden md:flex gap-3 text-caption text-muted-foreground font-mono">
                  <span>{PX_DO_TOKEN[DISPLAY_TOKEN[item.size]] ? DISPLAY_TOKEN[item.size] : item.size}</span>
                  <span>{item.weight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Fraunces — editorial specimen ── */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="text-body-sm font-bold text-foreground uppercase tracking-[0.07em]">Fraunces — {t("Editorial Specimen", "Espécime editorial")}</h3>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Specimen cards */}
            <div className="bg-card rounded-lg border border-border p-6 space-y-5" style={{ boxShadow: "var(--shadow-xs)" }}>
              <span className="text-caption font-bold uppercase tracking-[0.10em] text-muted-foreground" style={{ fontFamily: "var(--font-sans)" }}>{t("Italic contrast", "Contraste itálico")}</span>
              <p className="text-foreground leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "2rem", letterSpacing: "-0.025em" }}>
                {t("Design what's", "Projete o que vem")}{" "}
                <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontWeight: 400 }}>{t("next.", "a seguir.")}</span>
              </p>
              <p className="text-label text-muted-foreground leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
                {t("Space Grotesk creates impact. Fraunces in italic adds emotion to the last word.", "A Space Grotesk cria impacto. A Fraunces em itálico dá emoção à última palavra.")}
              </p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 space-y-5" style={{ boxShadow: "var(--shadow-xs)" }}>
              <span className="text-caption font-bold uppercase tracking-[0.10em] text-muted-foreground" style={{ fontFamily: "var(--font-sans)" }}>{t("Editorial statement", "Declaração editorial")}</span>
              <div className="space-y-1">
                <p className="text-caption font-semibold uppercase tracking-[0.12em] text-primary-text" style={{ fontFamily: "var(--font-sans)" }}>{t("HUMAN EXPERIENCE", "EXPERIÊNCIA HUMANA")}</p>
                <p className="text-foreground leading-none" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.75rem", letterSpacing: "-0.02em" }}>{t("MAKE IT MEANINGFUL.", "DÊ SIGNIFICADO.")}</p>
                <p className="text-foreground" style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontWeight: 400, fontSize: "1.25rem" }}>{t("But make it human.", "Mas faça humano.")}</p>
                <p className="text-body-sm text-muted-foreground leading-relaxed pt-1" style={{ fontFamily: "var(--font-sans)" }}>
                  {t("We turn insights into products and experiences that connect people and businesses.", "Transformamos insights em produtos e experiências que conectam pessoas e negócios.")}
                </p>
              </div>
            </div>

            {/* Rules */}
            {/* Usage rules — 4 detailed cards */}
            <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-3">

              {/* ✓ Use as an accent */}
              <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-xs)" }}>
                <div className="px-4 pt-4 pb-3 border-b border-border" style={{ background: "var(--success-muted)" }}>
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full flex items-center justify-center shrink-0" style={{ background: "color-mix(in srgb, var(--success) 18%, transparent)" }}>
                      <Check style={{ height: 11, width: 11, color: "var(--success)" }} />
                    </div>
                    <p className="text-caption font-bold" style={{ color: "var(--success)" }}>{t("Use as an accent", "Use como acento")}</p>
                  </div>
                </div>
                <ul className="px-4 py-3 space-y-2">
                  {[t("Last word of a headline", "Última palavra de um título"), t("Quotes and manifestos", "Citações e manifestos"), t("Editorial statements", "Declarações editoriais"), t("Italic for contrast", "Itálico para contraste"), t("Special editorial headings", "Títulos editoriais especiais")].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full shrink-0 bg-success opacity-70" />
                      <span className="text-caption text-muted-foreground leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ✕ Evitar */}
              <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-xs)" }}>
                <div className="px-4 pt-4 pb-3 border-b border-border" style={{ background: "rgba(212,77,77,0.06)" }}>
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(212,77,77,0.15)" }}>
                      <X style={{ height: 11, width: 11, color: "#D44D4D" }} />
                    </div>
                    <p className="text-caption font-bold" style={{ color: "#D44D4D" }}>{t("Avoid", "Evitar")}</p>
                  </div>
                </div>
                <ul className="px-4 py-3 space-y-2">
                  {[t("Long interface text", "Textos longos de interface"), t("Buttons and functional labels", "Botões e rótulos funcionais"), t("Navigation and menus", "Navegação e menus"), t("Standard body text", "Texto de corpo padrão"), t("Functional components", "Componentes funcionais")].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: "#D44D4D", opacity: 0.6 }} />
                      <span className="text-caption text-muted-foreground leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Peso preferencial */}
              <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-xs)" }}>
                <div className="px-4 pt-4 pb-3 border-b border-border bg-muted/20">
                  <p className="text-caption font-bold text-foreground">{t("Preferred weight", "Peso preferencial")}</p>
                </div>
                <div className="px-4 py-3 space-y-3">
                  {[
                    { label: "Regular 400", specimen: "Aa", italic: false, allowed: true },
                    { label: "Italic 400", specimen: "Aa", italic: true,  allowed: true },
                    { label: "Bold 700",    specimen: "Aa", italic: false, allowed: false },
                    { label: "Extra 800",   specimen: "Aa", italic: false, allowed: false },
                  ].map(w => (
                    <div key={w.label} className="flex items-center gap-2">
                      <div className={`h-7 w-7 rounded-sm flex items-center justify-center shrink-0 ${w.allowed ? "bg-muted/50" : "bg-muted/20"}`}>
                        <span style={{
                          fontFamily: "var(--font-accent)",
                          fontStyle: w.italic ? "italic" : "normal",
                          fontWeight: w.label.includes("Bold") ? 700 : w.label.includes("Extra") ? 800 : 400,
                          fontSize: "0.9375rem",
                          color: w.allowed ? "var(--foreground)" : "var(--muted-foreground)",
                          opacity: w.allowed ? 1 : 0.4,
                        }}>{w.specimen}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-caption font-semibold leading-none ${w.allowed ? "text-foreground" : "text-muted-foreground line-through"}`}>{w.label}</p>
                        <p className="text-caption text-muted-foreground mt-1">{w.allowed ? t("recommended", "recomendado") : t("do not use", "não use")}</p>
                      </div>
                      <span className={`text-caption font-bold ${w.allowed ? "text-success-text" : "text-destructive/60"}`}>{w.allowed ? "✓" : "✕"}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended proportion */}
              <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-xs)" }}>
                <div className="px-4 pt-4 pb-3 border-b border-border bg-muted/20">
                  <p className="text-caption font-bold text-foreground">{t("Proportion in layout", "Proporção no layout")}</p>
                </div>
                <div className="px-4 py-3 space-y-3">
                  {/* Stacked bar */}
                  <div className="space-y-1">
                    <p className="text-caption font-semibold text-muted-foreground uppercase tracking-[0.07em]">{t("Ideal composition", "Composição ideal")}</p>
                    <div className="flex h-4 w-full rounded-full overflow-hidden gap-px">
                      <div className="h-full rounded-l-full" style={{ width: "70%", background: "var(--primary)" }} />
                      <div className="h-full" style={{ width: "20%", background: "#3b82f6" }} />
                      <div className="h-full rounded-r-full" style={{ width: "10%", background: "#f59e0b" }} />
                    </div>
                    <div className="flex items-center justify-between text-caption font-mono text-muted-foreground">
                      <span>70%</span><span>20%</span><span>10%</span>
                    </div>
                  </div>
                  {/* Legend */}
                  <div className="space-y-2">
                    {[
                      { color: "var(--primary)", label: "Plus Jakarta Sans", pct: "70%" },
                      { color: "#3b82f6",         label: "Space Grotesk",    pct: "20%" },
                      { color: "#f59e0b",          label: "Fraunces", pct: "10%" },
                    ].map(l => (
                      <div key={l.label} className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full shrink-0" style={{ background: l.color }} />
                        <span className="text-caption text-muted-foreground flex-1 leading-none">{l.label}</span>
                        <span className="text-caption font-bold text-foreground">{l.pct}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-caption text-muted-foreground/60 leading-relaxed border-t border-border pt-2">
                    {t("Fraunces appears at strategic moments — it should not dominate the interface.", "A Fraunces aparece em momentos estratégicos — ela não deve dominar a interface.")}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── SPACING ── */}
      <section id="spacing">
        <VejaEm secao="grid" ancora="grid-escala" rotuloBotao={t("See Grid and spacing", "Ver Grid e espaçamento")} titulo={t("Spacing now lives in Grid and spacing", "O espaçamento agora fica em Grid e espaçamento")} texto={t("The 4 px scale, the column grid, maximum widths and the rhythm between sections are on one page, with tokens and how to use them.", "A escala de 4 px, o grid de colunas, as larguras máximas e o ritmo entre seções ficam numa página só, com tokens e como usar.")} />
      </section>

      {/* ── RADIUS ── */}
      <section id="radius">
        <SectionHeader title={t("Border Radius", "Raio de borda")} description={t("Modern rounded corners. Larger radii for cards and dialogs; smaller for inline elements.", "Cantos arredondados modernos. Raios maiores para cards e diálogos; menores para elementos inline.")} />

        <div className="flex flex-wrap gap-6">
          {radiusScale.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-3">
              <div
                className={`w-20 h-20 border-2 border-primary/60 bg-primary/10 ${r.cls}`}
              />
              <div className="text-center">
                <div className="text-body-sm font-medium text-foreground">{r.name.split(" — ")[0] === "Full" ? t("Full", "Total") : r.name.split(" — ")[0]}</div>
                <div className="text-caption text-muted-foreground font-mono">{r.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SHADOWS ── */}
      <section id="shadows">
        <SectionHeader title={t("Shadow System", "Sistema de sombras")} description={t("Diffused floating shadows for light mode. Ambient depth shadows for dark mode.", "Sombras flutuantes difusas para o modo claro. Sombras de profundidade ambiente para o modo escuro.")} />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {shadowTokens.map((s) => (
            <div key={s.name} className="flex flex-col gap-3">
              <div
                className="h-20 bg-card rounded-md"
                style={{ boxShadow: s.css }}
              />
              <div>
                <div className="text-body-sm font-medium text-foreground">{t(s.label, s.pt)}</div>
                <div className="text-label text-muted-foreground font-mono">--{s.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tokens Reference ── */}
      <section id="colors-tokens" className="space-y-5">
        <SectionHeader title={t("Tokens", "Tokens")} description={t("All semantic CSS custom properties. Copy any token name and use it in var(--token-name).", "Todas as propriedades CSS semânticas. Copie o nome de qualquer token e use em var(--token-name).")} />
        <TokenTable groups={foundationTokenGroups} />
      </section>
    </div>
  );
}

function getFoundationTokenGroups(t: (en: string, pt: string) => string): TokenGroup[] {
  return [
  {
    group: t("Brand", "Marca"),
    tokens: [
      { name: "--primary",            description: t("Brand accent — crimson", "Acento da marca — carmim"),          light: "#D44D4D", dark: "#D44D4D", isColor: true },
      { name: "--primary-text",       description: t("Crimson for text and links only (6.2:1 on white)", "Carmim só para texto e links (6,2:1 no branco)"), light: "#B82828", dark: "#E88080", isColor: true },
      { name: "--primary-foreground", description: t("Text on primary", "Texto sobre primária"),                 light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
      { name: "--primary-muted",      description: t("Tinted primary background", "Fundo com tom da primária"),       light: "#FAE4E4", dark: "rgba(212,77,77,0.15)", isColor: true },
    ],
  },
  {
    group: t("Background & Surface", "Fundo e superfície"),
    tokens: [
      { name: "--background",      description: t("Page background", "Fundo da página"),           light: "#F6F7F9",              dark: "#0D1119",              isColor: true },
      { name: "--foreground",      description: t("Primary text", "Texto principal"),              light: "#131A27",              dark: "#E4E9F0",              isColor: true },
      { name: "--muted-foreground",description: t("Secondary / label text", "Texto secundário / rótulos"),    light: "#627288",              dark: "#8898B0",              isColor: true },
      { name: "--card",            description: t("Card surface", "Superfície do card"),              light: "#FFFFFF",              dark: "rgba(19,26,39,0.75)",  isColor: true },
      { name: "--card-foreground", description: t("Text on card", "Texto sobre o card"),              light: "#131A27",              dark: "#E4E9F0",              isColor: true },
      { name: "--popover",         description: t("Popover / tooltip surface", "Superfície de popover / tooltip"), light: "#FFFFFF",              dark: "rgba(19,26,39,0.95)",  isColor: true },
      { name: "--muted",           description: t("Subtle background", "Fundo sutil"),        light: "#E8EDF3",              dark: "rgba(40,48,67,0.60)", isColor: true },
      { name: "--accent",          description: t("Hover background", "Fundo de hover"),         light: "#E8EDF3",              dark: "rgba(40,48,67,0.60)", isColor: true },
      { name: "--row-hover",       description: t("Hover of a row or item inside a card (very light)", "Hover de linha ou item dentro do card (bem claro)"), light: "#F6F8FA", dark: "rgba(255,255,255,0.04)", isColor: true },
      { name: "--secondary",       description: t("Secondary button surface", "Superfície do botão secundário"), light: "#E4E9F0",              dark: "rgba(40,48,67,0.80)", isColor: true },
    ],
  },
  {
    group: t("Semantic Colors", "Cores semânticas"),
    tokens: [
      { name: "--success",         description: t("Positive / confirmed", "Positivo / confirmado"),     light: "#388459", dark: "#22C55E", isColor: true },
      { name: "--warning",         description: t("Caution / pending (yellowish orange)", "Atenção / pendente (laranja amarelado)"),        light: "#F0A020", dark: "#F5B040", isColor: true },
      { name: "--error",           description: t("Error / danger: the brand red, darker (crimson 500)", "Erro / perigo: o vermelho da marca, mais escuro (carmim 500)"),           light: "#B82828", dark: "#E88080", isColor: true },
      { name: "--info",            description: t("Informational", "Informativo"),            light: "#3D7CAA", dark: "#3B82F6", isColor: true },
      { name: "--success-text",    description: t("Success as text or icon on light backgrounds (alerts): 5.0:1", "Sucesso como texto ou ícone sobre fundo claro (alertas): 5,0:1"), light: "#327650", dark: "#22C55E", isColor: true },
      { name: "--info-text",       description: t("Info as text or icon on light backgrounds (alerts): 5.0:1", "Info como texto ou ícone sobre fundo claro (alertas): 5,0:1"),       light: "#366E97", dark: "#3B82F6", isColor: true },
      { name: "--warning-text",    description: t("Warning as text or icon on light backgrounds (alerts): 5.1:1", "Aviso como texto ou ícone sobre fundo claro (alertas): 5,1:1"),   light: "#935E0A", dark: "#F5B040", isColor: true },
      { name: "--error-text",      description: t("Error as text or icon on light backgrounds: 6.2:1 on white, 5.6:1 on the alert", "Erro como texto ou ícone sobre fundo claro: 6,2:1 no branco, 5,6:1 no alerta"),     light: "#B82828", dark: "#E88080", isColor: true },
      { name: "--destructive",     description: t("Destructive action", "Ação destrutiva"),       light: "#D44D4D", dark: "#D44D4D", isColor: true },
      { name: "--violet",          description: t("Accent purple", "Roxo de destaque"),            light: "#ba69dc", dark: "#eb6cff", isColor: true },
      { name: "--orange",          description: t("Accent orange", "Laranja de destaque"),            light: "#fa9852", dark: "#ff8833", isColor: true },
    ],
  },
  {
    group: t("Border & Ring", "Borda e anel"),
    tokens: [
      { name: "--border",       description: t("Default border", "Borda padrão"),          light: "rgba(19,26,39,0.09)",  dark: "rgba(255,255,255,0.07)", isColor: true },
      { name: "--border-strong",description: t("Emphasized border", "Borda enfatizada"),       light: "rgba(19,26,39,0.16)",  dark: "rgba(255,255,255,0.12)", isColor: true },
      { name: "--ring",         description: t("Focus ring / outline", "Anel de foco / contorno"),    light: "rgba(212,77,77,0.35)", dark: "rgba(212,77,77,0.40)",   isColor: true },
    ],
  },
  {
    group: t("Charts", "Gráficos"),
    tokens: [
      { name: "--chart-1", description: t("Tone 1 of the chart palette — highlight: the main data point", "Tom 1 da paleta de gráficos — destaque: o dado principal"), light: "#D44D4D", dark: "#D44D4D", isColor: true },
      { name: "--chart-2", description: t("Tone 2 of the chart palette — highlight", "Tom 2 da paleta de gráficos — destaque"), light: "#F0828B", dark: "#F0828B", isColor: true },
      { name: "--chart-3", description: t("Tone 3 of the chart palette — support and transition", "Tom 3 da paleta de gráficos — apoio e transição"), light: "#F2BDC2", dark: "#F2BDC2", isColor: true },
      { name: "--chart-4", description: t("Tone 4 of the chart palette — support and transition", "Tom 4 da paleta de gráficos — apoio e transição"), light: "#D99BA1", dark: "#D99BA1", isColor: true },
      { name: "--chart-5", description: t("Tone 5 of the chart palette — support and transition", "Tom 5 da paleta de gráficos — apoio e transição"), light: "#BFA0A3", dark: "#BFA0A3", isColor: true },
      { name: "--chart-6", description: t("Tone 6 of the chart palette — context", "Tom 6 da paleta de gráficos — contexto"), light: "#D4D7DC", dark: "#D4D7DC", isColor: true },
      { name: "--chart-7", description: t("Tone 7 of the chart palette — context; same as --chart-neutral", "Tom 7 da paleta de gráficos — contexto; igual a --chart-neutral"), light: "#EBEEF4", dark: "#EBEEF4", isColor: true },
      { name: "--chart-neutral", description: t("Other and information with no highlight (tone 7)", "Outros e informação sem destaque (tom 7)"), light: "#EBEEF4", dark: "#EBEEF4", isColor: true },
      { name: "--chart-grid", description: t("Chart grid lines", "Linhas de grade dos gráficos"), light: "#D6DCE6", dark: "#1C2333", isColor: true },
    ],
  },
  {
    group: t("Shape", "Forma"),
    tokens: [
      { name: "--radius",    description: t("Base border radius", "Raio de borda base"),    light: "0.75rem",                   dark: undefined },
      { name: "--radius-xs", description: t("Checkbox only (6 px)", "Só a caixa de marcar (6 px)"),   light: "calc(0.75rem - 6px)",        dark: undefined },
      { name: "--radius-sm", description: t("Small radius (card)", "Raio pequeno (card)"),   light: "calc(0.75rem - 4px)",        dark: undefined },
      { name: "--radius-md", description: t("Medium radius", "Raio médio"),         light: "0.75rem",                   dark: undefined },
      { name: "--radius-lg", description: t("Large radius (dialog)", "Raio grande (diálogo)"), light: "calc(0.75rem + 4px)",        dark: undefined },
      { name: "--radius-xl", description: t("XL radius (hero card)", "Raio XL (card hero)"), light: "calc(0.75rem + 12px)",       dark: undefined },
    ],
  },
  {
    group: t("Elevation", "Elevação"),
    tokens: [
      { name: "--shadow-xs", description: t("Surface lift (inputs)", "Elevação de superfície (inputs)"),  light: "0 1px 2px …",             dark: "0 1px 2px (darker)" },
      { name: "--shadow-sm", description: t("Cards, dropdowns", "Cards, dropdowns"),       light: "0 1px 3px …",             dark: "0 1px 3px (darker)" },
      { name: "--shadow",    description: t("Default elevation", "Elevação padrão"),      light: "0 2px 6px …",             dark: "0 2px 8px (darker)" },
      { name: "--shadow-md", description: t("Popover, modals", "Popover, modais"),       light: "0 4px 12px …",            dark: "0 4px 16px (darker)" },
      { name: "--shadow-lg", description: t("Large panel", "Painel grande"),           light: "0 8px 24px …",            dark: "0 8px 32px (darker)" },
      { name: "--shadow-xl", description: t("Full-page overlays", "Overlays de página inteira"),    light: "0 16px 48px …",           dark: "0 16px 64px (darker)" },
    ],
  },
  {
    group: t("Typography — Font Families", "Tipografia — Famílias de fonte"),
    tokens: [
      { name: "--font-sans",    description: t("PRIMARY — Plus Jakarta Sans (70%)", "PRIMÁRIA — Plus Jakarta Sans (70%)"),   light: "Plus Jakarta Sans" },
      { name: "--font-display", description: t("DISPLAY — Space Grotesk (20%)", "DISPLAY — Space Grotesk (20%)"),       light: "Space Grotesk" },
      { name: "--font-accent",  description: t("ACCENT — Fraunces (10%)", "ACENTO — Fraunces (10%)"),     light: "Fraunces" },
      { name: "--font-mono",    description: t("Code — JetBrains Mono", "Código — JetBrains Mono"),               light: "JetBrains Mono" },
    ],
  },
  {
    group: t("Typography — Weights", "Tipografia — Pesos"),
    tokens: [
      { name: "--font-weight-normal",   description: t("Regular — body text", "Regular — texto de corpo"),           light: "400" },
      { name: "--font-weight-medium",   description: t("Medium — subtitles, controls", "Medium — subtítulos, controles"),  light: "500" },
      { name: "--font-weight-semibold", description: t("SemiBold — headings, nav", "SemiBold — títulos, navegação"),      light: "600" },
      { name: "--font-weight-bold",     description: t("Bold — titles, impact", "Bold — títulos, impacto"),         light: "700" },
      { name: "800",                    description: t("ExtraBold — display (Jakarta)", "ExtraBold — display (Jakarta)"),  light: "800" },
    ],
  },
];
}
