import { ArrowRight } from "lucide-react";
import { rotuloVersao } from "../../versao";
import { useI18n, type Bi } from "../../i18n";
import { PageHeader, useGo, type Navigate, type Target } from "./GetStartedShowcase";
import { Timeline } from "../ui/timeline";
import { Button } from "../ui/button";
import { Prosa } from "../ui/prosa";


type PrincipleItem = {
  n: string;
  title: Bi;
  statement: Bi;
  practice: Bi[];
  linkLabel: Bi;
  target: Target;
};

const principles: PrincipleItem[] = [
  {
    n: "01",
    title: { en: "One name, everywhere", pt: "Um nome, em todo lugar" },
    statement: { en: "Every visual decision has a name, and that name is the same in Figma and in code.", pt: "Toda decisão visual tem um nome, e esse nome é o mesmo no Figma e no código." },
    practice: [
      { en: "Primary in Figma = --primary in CSS = bg-primary in Tailwind", pt: "Primary no Figma = --primary no CSS = bg-primary no Tailwind" },
      { en: "Names describe intent (Primary, Background, Muted), never appearance (BrandRed, LightBackground)", pt: "Os nomes descrevem a intenção (Primary, Background, Muted), nunca a aparência (BrandRed, LightBackground)" },
    ],
    linkLabel: { en: "Design Tokens › Design ↔ Dev Mapping", pt: "Design Tokens › Mapeamento Design ↔ Dev" },
    target: { page: "tokens", anchor: "tokens-bridge" },
  },
  {
    n: "02",
    title: { en: "Intent over values", pt: "Intenção acima de valores" },
    statement: { en: "Components use decisions, never raw values.", pt: "Componentes usam decisões, nunca valores brutos." },
    practice: [
      { en: "Components reference semantic tokens, never primitives or hex", pt: "Componentes referenciam tokens semânticos, nunca primitivos ou hex" },
      { en: "If a token doesn't exist, create it first — never approximate", pt: "Se o token não existe, crie-o primeiro — nunca aproxime" },
    ],
    linkLabel: { en: "Design Tokens › The three layers", pt: "Design Tokens › As três camadas" },
    target: { page: "tokens", anchor: "tokens-hierarchy" },
  },
  {
    n: "03",
    title: { en: "Change once, update everywhere", pt: "Mude uma vez, atualize em todo lugar" },
    statement: { en: "The system is built to evolve without rework.", pt: "O sistema foi feito para evoluir sem retrabalho." },
    practice: [
      { en: "A rebrand means changing a single token", pt: "Um rebrand significa mudar um único token" },
      { en: "No find-and-replace, nothing forgotten", pt: "Sem buscar e substituir, sem nada esquecido" },
    ],
    linkLabel: { en: "Design Tokens › What are tokens", pt: "Design Tokens › O que são tokens" },
    target: { page: "tokens", anchor: "tokens-intro" },
  },
  {
    n: "04",
    title: { en: "Every theme by default", pt: "Todos os temas por padrão" },
    statement: { en: "Light and dark are not versions of a screen — they are the same screen with different values.", pt: "Claro e escuro não são versões de uma tela — são a mesma tela com valores diferentes." },
    practice: [
      { en: "Every component must work in light and dark mode automatically", pt: "Todo componente deve funcionar automaticamente nos modos claro e escuro" },
      { en: "New themes are new sets of values for the same token names", pt: "Novos temas são novos conjuntos de valores para os mesmos nomes de token" },
    ],
    linkLabel: { en: "Light Mode", pt: "Modo claro" },
    target: { page: "colors", anchor: "colors-tokens" },
  },
  {
    n: "05",
    title: { en: "Brand with consistency", pt: "Marca com consistência" },
    statement: { en: "The identity is applied the same way at every touchpoint.", pt: "A identidade é aplicada do mesmo jeito em todos os pontos de contato." },
    practice: [
      { en: "Use only the institutional palette", pt: "Use apenas a paleta institucional" },
      { en: "Never distort, recolor or alter brand elements — always respect the clear space", pt: "Nunca distorça, recolora ou altere elementos da marca — respeite sempre a área de respiro" },
    ],
    linkLabel: { en: "Brand Identity", pt: "Identidade de Marca" },
    target: { page: "brand", anchor: "brand-rules" },
  },
  {
    n: "06",
    title: { en: "Adapt to the space", pt: "Adapte-se ao espaço" },
    statement: { en: "Elements adapt to the context, always in the most complete form the space allows.", pt: "Os elementos se adaptam ao contexto, sempre na forma mais completa que o espaço permite." },
    practice: [
      { en: "Desktop gets the full horizontal logo, mobile gets the standalone symbol", pt: "O desktop usa o logo horizontal completo; o mobile usa só o símbolo" },
      { en: "Respect minimum sizes — never use the symbol below 16 px in digital", pt: "Respeite os tamanhos mínimos — nunca use o símbolo abaixo de 16 px no digital" },
    ],
    linkLabel: { en: "Brand Identity", pt: "Identidade de Marca" },
    target: { page: "brand", anchor: "brand-responsive" },
  },
  {
    n: "07",
    title: { en: "AI accelerates, people decide", pt: "A IA acelera, as pessoas decidem" },
    statement: { en: "AI speeds up the work, but the system's rules still apply.", pt: "A IA acelera o trabalho, mas as regras do sistema continuam valendo." },
    practice: [
      { en: "Give AI the allowed tokens as context", pt: "Passe à IA os tokens permitidos como contexto" },
      { en: "Always review generated code and replace literal colors with tokens", pt: "Sempre revise o código gerado e troque cores literais por tokens" },
    ],
    linkLabel: { en: "Design Tokens › AI and tokens", pt: "Design Tokens › IA e tokens" },
    target: { page: "tokens", anchor: "tokens-ia" },
  },
];

const anchorId = (p: PrincipleItem) => `principle-${p.n}`;

/* Princípios de design: só peças do DS. O topo é o PageHeader (EtiquetaComMarcador + Heading); os princípios ficam
   na Timeline do DS (número no marcador, título, frase, "Na prática" com a lista e o botão de link "Saiba mais"). */
export function PrinciplesShowcase({ onNavigate }: { onNavigate: Navigate }) {
  const go = useGo(onNavigate);
  const { t, bi } = useI18n();

  const etapas = principles.map((p) => ({
    icone: <span className="text-body-sm font-semibold tabular-nums">{p.n}</span>,
    titulo: <span id={anchorId(p)} className="scroll-mt-32">{bi(p.title)}</span>,
    descricao: (
      <>
        <span className="block text-foreground">{bi(p.statement)}</span>
        <Prosa tamanho="sm" className="mt-4">
          <p><strong>{t("In practice", "Na prática")}</strong></p>
          <ul>
            {p.practice.map((item) => <li key={item.en}>{bi(item)}</li>)}
          </ul>
        </Prosa>
        <Button variant="link" className="mt-3 px-0 has-[>svg]:px-0" onClick={() => go(p.target)}>
          {t("Learn more", "Saiba mais")}
          <span className="sr-only"> {t("about", "sobre")} {bi(p.linkLabel)}</span>
          <ArrowRight aria-hidden />
        </Button>
      </>
    ),
  }));

  return (
    <div className="space-y-10 min-w-0">
      <PageHeader
        eyebrow={t("Start", "Início")}
        title={t("Design **principles**", "Princípios de **design**")}
        description={t("The decisions behind every screen, token and component in this system.", "As decisões por trás de cada tela, token e componente deste sistema.")}
      />
      <section aria-label={t("Principles", "Princípios")}>
        <Timeline etapas={etapas} nivel={2} />
      </section>
      <p className="text-label text-muted-foreground">{rotuloVersao(t)}</p>
    </div>
  );
}
