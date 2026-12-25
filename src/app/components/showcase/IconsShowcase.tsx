import React, { useState } from "react";
import * as LucideIcons from "lucide-react";
import { categoriasLucide, versaoLucide } from "../ui/lucide-catalogo";
import * as IconesPreservados from "../ui/icones-preservados";
import { nomesIconesPreservados } from "../ui/icones-preservados";
import * as IconesComplementares from "../ui/icones-complementares";
import { nomesIconesComplementares } from "../ui/icones-complementares";
import { useI18n } from "../../i18n";
import { Dica } from "../ui/tooltip";
import { TokenTable, type TokenGroup } from "./shared/TokenTable";
import { SectionHeader } from "./shared/SectionHeader";
import { IconeIlustrado } from "../ui/icone-ilustrado";

const {
  Zap, Bell, Settings, Search, Check, Plus, Download, Filter,
  MoreHorizontal, AlertCircle, CheckCircle, Clock, Package, Mail, CalendarCheck,
} = LucideIcons;

/* ─────────────────────────────────────────────
   All icon categories
───────────────────────────────────────────── */
type IconEntry = { icon: React.ElementType; label: string };
type IconCategory = { name: string; pt: string; icons: IconEntry[] };

/* Biblioteca completa da Lucide (categorias oficiais) + ícones que o DS mantém fora da Lucide atual */
const iconesLucide = (LucideIcons as unknown as { icons: Record<string, React.ElementType> }).icons;
const iconCategories: IconCategory[] = [
  ...categoriasLucide.map(c => ({ name: c.en, pt: c.pt, icons: c.icones.map(n => ({ icon: iconesLucide[n], label: n })) })),
  {
    name: "Brands (kept in the DS)",
    pt: "Marcas (mantidas no DS)",
    icons: nomesIconesPreservados.map(n => ({ icon: IconesPreservados[n] as React.ElementType, label: n })),
  },
  {
    name: "Signs (drawn in the DS)",
    pt: "Sinais (desenhados no DS)",
    icons: nomesIconesComplementares.map(n => ({ icon: IconesComplementares[n] as React.ElementType, label: n })),
  },
];

/* Filter out any entries where the icon resolved to undefined/null */
const safeCategories = iconCategories.map(cat => ({
  ...cat,
  icons: cat.icons.filter(({ icon }) => icon != null),
}));

const totalIcons = safeCategories.reduce((acc, c) => acc + c.icons.length, 0);

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */
const sizes = [
  { label: "XS",   px: 12 },
  { label: "SM",   px: 16 },
  { label: "MD",   px: 20 },
  { label: "LG",   px: 24 },
  { label: "XL",   px: 32 },
  { label: "2XL",  px: 40 },
];

const colorLabelPt: Record<string, string> = {
  Foreground: "Foreground", Muted: "Muted", Primary: "Primária", Success: "Sucesso", Warning: "Alerta", Info: "Info",
};

const colorVariants = [
  { label: "Foreground",  cls: "text-foreground" },
  { label: "Muted",       cls: "text-muted-foreground" },
  { label: "Primary",     cls: "text-primary-text" },
  { label: "Success",     cls: "text-success-text" },
  { label: "Warning",     cls: "text-warning-text" },
  { label: "Info",        cls: "text-info-text" },
];


function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h3 className="text-body-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">{title}</h3>
      {children}
    </div>
  );
}

function ShowcaseCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`bg-card rounded-lg border border-border p-6 ${className}`}
      style={{ boxShadow: "var(--shadow)" }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main export
───────────────────────────────────────────── */
export function IconsShowcase() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (label: string) => {
    navigator.clipboard.writeText(label).catch(() => {});
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  const filtered = search.trim()
    ? safeCategories
        .map(cat => ({
          ...cat,
          icons: cat.icons.filter(ic =>
            ic.label.toLowerCase().includes(search.toLowerCase())
          ),
        }))
        .filter(cat => cat.icons.length > 0)
    : safeCategories;

  const filteredTotal = filtered.reduce((acc, c) => acc + c.icons.length, 0);

  const localizedTokenGroups: TokenGroup[] = iconsTokenGroups.map(g => ({
    ...g,
    group: t(g.group, groupPt[g.group] ?? g.group),
    tokens: g.tokens.map(tk => ({ ...tk, description: t(tk.description, descPt[tk.name] ?? tk.description) })),
  }));

  return (
    <div className="space-y-16">

      {/* ── USAGE GUIDE ── */}
      <section id="icon-sizes">
        <SectionHeader
          title={t("Icons", "Ícones")}
          description={t("Outline Lucide React icons only. Never use filled, skeuomorphic, or heavy-stroke icons.", "Apenas ícones outline do Lucide React. Nunca use ícones preenchidos, esqueuomórficos ou de traço grosso.")}
        />

        <SubSection title={t("Sizes", "Tamanhos")}>
          <ShowcaseCard>
            <div className="flex flex-wrap items-end gap-8">
              {sizes.map(s => (
                <div key={s.label} className="flex flex-col items-center gap-3">
                  <Zap
                    style={{ width: s.px, height: s.px }}
                    className="text-foreground"
                    strokeWidth={1.75}
                  />
                  <div className="text-center">
                    <div className="text-body-sm font-semibold text-foreground">{s.label}</div>
                    <div className="text-caption text-muted-foreground font-mono">{s.px}px</div>
                  </div>
                </div>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Colors", "Cores")}>
          <ShowcaseCard>
            <div className="flex flex-wrap gap-8">
              {colorVariants.map(v => (
                <div key={v.label} className="flex flex-col items-center gap-2">
                  <Bell className={`w-5 h-5 ${v.cls}`} strokeWidth={1.75} />
                  <span className="text-label text-muted-foreground">{t(v.label, colorLabelPt[v.label] ?? v.label)}</span>
                </div>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Stroke weight", "Espessura do traço")}>
          <ShowcaseCard>
            <div className="flex flex-wrap gap-8">
              {[
                { label: "1.25",           sw: 1.25 },
                { label: "1.5",            sw: 1.5  },
                { label: "1.75 (default)",  sw: 1.75 },
                { label: "2.0",            sw: 2    },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center gap-2">
                  <Settings className="w-6 h-6 text-foreground" strokeWidth={s.sw} />
                  <span
                    className={`text-label ${
                      s.sw === 1.75
                        ? "font-semibold text-primary-text"
                        : "text-muted-foreground"
                    }`}
                  >
                    {s.sw === 1.75 ? t("1.75 (default)", "1.75 (padrão)") : s.label}
                  </span>
                </div>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("In context", "Em contexto")}>
          <ShowcaseCard>
            <div className="flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-primary-foreground text-body font-semibold hover:opacity-90 transition-opacity">
                <Plus className="w-4 h-4" strokeWidth={2} /> {t("New", "Novo")}
              </button>
              <button className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border bg-card text-foreground text-body font-semibold hover:bg-accent transition-colors">
                <Download className="w-4 h-4" strokeWidth={1.75} /> {t("Export", "Exportar")}
              </button>
              <button className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border bg-card text-foreground text-body font-semibold hover:bg-accent transition-colors">
                <Filter className="w-4 h-4" strokeWidth={1.75} /> {t("Filter", "Filtrar")}
              </button>
              {([Search, Settings, Bell, MoreHorizontal] as React.ElementType[]).map((Icon, i) => (
                <button
                  key={i}
                  className="h-10 w-10 rounded-md border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </button>
              ))}
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-sm text-body-sm font-medium bg-success/10 text-success-text border border-success/20">
                <CheckCircle className="w-3.5 h-3.5" strokeWidth={2} /> {t("Active", "Ativo")}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-sm text-body-sm font-medium bg-primary/10 text-primary-text border border-primary/20">
                <AlertCircle className="w-3.5 h-3.5" strokeWidth={2} /> {t("Alert", "Alerta")}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-sm text-body-sm font-medium bg-warning/10 text-warning-text border border-warning/20">
                <Clock className="w-3.5 h-3.5" strokeWidth={2} /> {t("Pending", "Pendente")}
              </span>
            </div>
          </ShowcaseCard>
        </SubSection>
      </section>

      {/* ── ÍCONE ILUSTRADO ── */}
      <section id="icone-ilustrado">
        <SectionHeader
          title={t("Illustrated icon", "Ícone ilustrado")}
          description={t(
            "An icon of the DS family drawn at illustration size: the icon in the brand text colour over a soft blob in the light highlight colour, with an optional badge in the corner (a check, for example) and three optional sparkle strokes. It gives a face to a window or to a details block (an order delivered, a sign-up approved) without drawing an illustration by hand. Component: IconeIlustrado (ui/icone-ilustrado.tsx).",
            "Um ícone da família do DS em tamanho de ilustração: o ícone na cor de texto da marca sobre uma mancha suave na cor de destaque clara, com um selo opcional no canto (um check, por exemplo) e três traços de brilho opcionais. Dá rosto a uma janela ou a um bloco de detalhes (um pedido entregue, um cadastro aprovado) sem desenhar uma ilustração à mão. Componente: IconeIlustrado (ui/icone-ilustrado.tsx).",
          )}
        />
        <SubSection title={t("Variations", "Variações")}>
          <ShowcaseCard>
            <div className="flex flex-wrap items-end gap-8">
              {[
                { el: <IconeIlustrado icone={<Package />} selo={<Check />} />, rotulo: t("md, with badge (default)", "md, com selo (padrão)") },
                { el: <IconeIlustrado icone={<Mail />} />, rotulo: t("md, no badge", "md, sem selo") },
                { el: <IconeIlustrado icone={<CalendarCheck />} brilhos={false} />, rotulo: t("md, no sparkles", "md, sem brilhos") },
                { el: <IconeIlustrado tamanho="sm" icone={<Package />} selo={<Check />} />, rotulo: t("sm, with badge", "sm, com selo") },
              ].map((v) => (
                <div key={v.rotulo} className="flex flex-col items-center gap-3">
                  {v.el}
                  <span className="text-label text-muted-foreground">{v.rotulo}</span>
                </div>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>
        <SubSection title={t("How to use", "Como usar")}>
          <ShowcaseCard>
            <ul className="m-0 list-disc space-y-2 pl-5 text-body-sm leading-relaxed text-muted-foreground">
              <li>{t("Beside the title of a window (SobreposicaoCabecalho ilustracao, together with the item state) or at the top of a block; never in place of a button.", "Ao lado do título de uma janela (SobreposicaoCabecalho ilustracao, junto com o estado do item) ou no topo de um bloco; nunca no lugar de um botão.")}</li>
              <li>{t("The badge repeats what the text already says (the item state); it is never the only way to know the state.", "O selo repete o que o texto já diz (o estado do item); nunca é a única forma de saber o estado.")}</li>
              <li>{t("Decorative: hidden from screen readers; the title beside it says what it shows.", "Decorativo: escondido dos leitores de tela; o título ao lado diz o que ele mostra.")}</li>
              <li>{t("Enters with a slight growth and the badge right after (--duration-slow, --ease-back); with reduced motion, it appears still.", "Entra com um leve crescimento e o selo logo depois (--duration-slow, --ease-back); com \"menos movimento\", aparece parado.")}</li>
              <li>{t("Sizes: md (128 × 88 px) and sm (96 × 64 px). Tokens: --primary-muted (blob), --primary-text (icon and sparkles), --primary and --primary-foreground (badge), with a ring in the card colour.", "Tamanhos: md (128 × 88 px) e sm (96 × 64 px). Tokens: --primary-muted (mancha), --primary-text (ícone e brilhos), --primary e --primary-foreground (selo), com um anel na cor do card.")}</li>
            </ul>
          </ShowcaseCard>
        </SubSection>
      </section>

      {/* ── LIBRARY ── */}
      <section id="icon-library">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-h3 font-semibold tracking-[-0.02em] text-foreground mb-1">
              {t("Library", "Biblioteca")}
            </h2>
            <p className="text-body text-muted-foreground">
              {search ? t(`${filteredTotal} of ${totalIcons}`, `${filteredTotal} de ${totalIcons}`) : totalIcons} {t("icons in", "ícones em")}{" "}
              {safeCategories.length} {t(`categories · Lucide ${versaoLucide} complete, plus brand icons kept in the DS and signs drawn in the DS · Click to copy the name`, `categorias · Lucide ${versaoLucide} completa, mais os ícones de marca mantidos no DS e os sinais desenhados no DS · Clique para copiar o nome`)}
            </p>
          </div>
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t("Search icon...", "Buscar ícone...")}
              aria-label={t("Search icon", "Buscar ícone")}
              className="w-full bg-card border-(length:--input-borda-largura) border-input-borda text-foreground placeholder:text-muted-foreground rounded-md pl-9 pr-3 py-2 text-body-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring focus:border-primary/60 transition-all"
            />
          </div>
        </div>

        <div className="space-y-8">
          {filtered.map(cat => (
            <div key={cat.name}>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-body-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {t(cat.name, cat.pt)}
                </h3>
                <span className="text-caption text-muted-foreground/50 font-mono">
                  {cat.icons.length}
                </span>
              </div>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-1">
                {cat.icons.map(({ icon: Icon, label }) => (
                  // O nome fica numa linha só, cortado com reticências; o nome inteiro aparece na dica (Dica do DS) ao passar o
                  // mouse e no foco do teclado, e continua inteiro no texto do botão para leitores de tela.
                  <Dica key={`${cat.name}-${label}`} texto={label} abrirNoToque={false}>
                  <button
                    onClick={() => handleCopy(label)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-md border transition-all duration-150 cursor-pointer
                      ${copied === label
                        ? "border-primary/40 bg-primary/5 text-primary-text"
                        : "border-transparent hover:border-border hover:bg-accent text-muted-foreground hover:text-foreground"
                      }`}
                  >
                    {copied === label
                      ? <Check className="w-5 h-5 text-primary-text" strokeWidth={2} />
                      : <Icon className="w-5 h-5" strokeWidth={1.75} />
                    }
                    <span className="block w-full truncate text-caption font-medium text-center leading-tight">
                      {copied === label ? t("Copied!", "Copiado!") : label}
                    </span>
                  </button>
                  </Dica>
                ))}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-3">
              <Search className="w-8 h-8 opacity-30" />
              <p className="text-body-sm">
                {t("No icon found for", "Nenhum ícone encontrado para")}{" "}
                <strong className="text-foreground">"{search}"</strong>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Tokens ── */}
      <section id="icons-tokens" className="space-y-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">Tokens</h2>
          <p className="text-body-sm text-muted-foreground mt-1">{t("CSS custom properties for icon color, sizing, and context.", "Propriedades CSS customizadas para cor, tamanho e contexto dos ícones.")}</p>
        </div>
        <TokenTable groups={localizedTokenGroups} />
      </section>
    </div>
  );
}

const iconsTokenGroups: TokenGroup[] = [
  {
    group: "Icon Colors",
    tokens: [
      { name: "--foreground",       description: "Default / emphasis icon",    light: "#131A27", dark: "#E4E9F0", isColor: true },
      { name: "--muted-foreground", description: "Secondary / subdued icon",   light: "#627288", dark: "#8898B0", isColor: true },
      { name: "--foreground-subtle",description: "Decorative / disabled icon", light: "#8898B0", dark: "#627288", isColor: true },
      { name: "--primary",          description: "Accent / active icon",       light: "#D44D4D", dark: "#D44D4D", isColor: true },
      { name: "--success",          description: "Confirmation / done icon",   light: "#388459", dark: "#22C55E", isColor: true },
      { name: "--warning",          description: "Caution / alert icon",       light: "#F0A020", dark: "#F5B040", isColor: true },
      { name: "--error",            description: "Error / danger icon",        light: "#B82828", dark: "#E88080", isColor: true },
      { name: "--info",             description: "Informational icon",         light: "#3D7CAA", dark: "#3B82F6", isColor: true },
      { name: "--violet",           description: "Purple accent icon",         light: "#ba69dc", dark: "#eb6cff", isColor: true },
      { name: "--orange",           description: "Orange accent icon",         light: "#fa9852", dark: "#ff8833", isColor: true },
    ],
  },
  {
    group: "Icon Containers",
    tokens: [
      { name: "--base-do-icone",    description: "Informative icon base",      light: "#EBEFF4",              dark: "rgba(40,48,67,0.60)", isColor: true },
      { name: "--base-do-icone-desabilitado", description: "Disabled icon base", light: "#EAEEF3",         dark: "#232B3D", isColor: true },
      { name: "--primary-muted",    description: "Primary icon container bg",  light: "#FAE4E4", dark: "rgba(212,77,77,0.15)", isColor: true },
      { name: "--success-muted",    description: "Success icon container bg",  light: "rgba(79,181,123,0.10)",dark: "rgba(34,197,94,0.12)", isColor: true },
      { name: "--warning-muted",    description: "Warning icon container bg",  light: "rgba(240,160,32,0.14)",dark: "rgba(245,176,64,0.14)", isColor: true },
      { name: "--info-muted",       description: "Info icon container bg",     light: "rgba(68,138,188,0.10)",dark: "rgba(59,130,246,0.12)", isColor: true },
    ],
  },
  {
    group: "Sizing (Tailwind shortcuts)",
    tokens: [
      { name: "h-3 w-3",  description: "Extra small  (12px) — inline hint" },
      { name: "h-4 w-4",  description: "Small        (16px) — nav, labels" },
      { name: "h-5 w-5",  description: "Default      (20px) — body, buttons" },
      { name: "h-6 w-6",  description: "Medium       (24px) — section headers" },
      { name: "h-8 w-8",  description: "Large        (32px) — feature icons" },
      { name: "h-10 w-10",description: "Extra large  (40px) — hero / splash" },
    ],
  },
];

const groupPt: Record<string, string> = {
  "Icon Colors": "Cores de Ícone",
  "Icon Containers": "Containers de Ícone",
  "Sizing (Tailwind shortcuts)": "Tamanhos (atalhos do Tailwind)",
};

const descPt: Record<string, string> = {
  "--foreground": "Ícone padrão / de ênfase",
  "--muted-foreground": "Ícone secundário / discreto",
  "--foreground-subtle": "Ícone decorativo / desabilitado",
  "--primary": "Ícone de destaque / ativo",
  "--success": "Ícone de confirmação / concluído",
  "--warning": "Ícone de cautela / alerta",
  "--error": "Ícone de erro / perigo",
  "--info": "Ícone informativo",
  "--violet": "Ícone de destaque roxo",
  "--orange": "Ícone de destaque laranja",
  "--base-do-icone": "Base do ícone que só informa (metade do --muted e metade do grafite-50)",
  "--base-do-icone-desabilitado": "Base do ícone desabilitado",
  "--primary-muted": "Fundo do container de ícone primário",
  "--success-muted": "Fundo do container de ícone de sucesso",
  "--warning-muted": "Fundo do container de ícone de alerta",
  "--info-muted": "Fundo do container de ícone de info",
  "h-3 w-3": "Extra pequeno  (12px) — dica inline",
  "h-4 w-4": "Pequeno        (16px) — nav, rótulos",
  "h-5 w-5": "Padrão         (20px) — corpo, botões",
  "h-6 w-6": "Médio          (24px) — cabeçalhos de seção",
  "h-8 w-8": "Grande         (32px) — ícones de destaque",
  "h-10 w-10": "Extra grande   (40px) — hero / splash",
};
