import * as React from "react";
import { CircleCheck, Frame, Lightbulb, ListTree, Search, Sparkles } from "lucide-react";
import { cn } from "./utils";

/**
 * MiniIlustracao (pequena ilustração de uma ideia, para dentro de um cartão)
 *
 * Desenhos simples, feitos só com os tokens de cor do DS, que mostram uma ideia em vez de dizê-la. Nascem para o
 * CartaoFlutuante com ilustração (prop `ilustracao`), mas cabem em qualquer cartão de até 256 px de largura.
 *
 * - alvo: entre várias opções, uma escolhida, ligada a um alvo. Evoca escolher o problema certo e chegar ao valor.
 * - jornada: um mini mapa de serviço: a pessoa percorre etapas pelos canais; abaixo da linha pontilhada (o que ela não
 *   vê), a operação e os bastidores ligados a cada etapa. Evoca a visão do sistema inteiro.
 * - etapas: uma sequência de etapas (pesquisar, organizar, ter ideias, prototipar, validar) numa linha que vai do claro
 *   à cor da marca, com a última concluída e uma barra de avanço. `selo` põe um rótulo curto antes da barra (por
 *   exemplo, o que acelera o processo).
 * - É decorativa (aria-hidden): o texto em volta diz o que importa. Ocupa a largura do cartão.
 */

export type TipoDeMiniIlustracao = "alvo" | "jornada" | "etapas";

const ETAPAS = [Search, ListTree, Lightbulb, Frame, CircleCheck];

function Alvo() {
  return (
    <svg viewBox="0 0 200 84" className="h-auto w-full" fill="none" focusable="false">
      {[8, 34, 60].map((y, i) => (
        <g key={y}>
          <rect x="2" y={y} width="72" height="18" rx="5" className={i === 1 ? "fill-primary-suave stroke-primary" : "fill-background stroke-border"} strokeWidth={1.2} />
          <rect x="10" y={y + 7} width={i === 1 ? 40 : 32} height="4" rx="2" className={i === 1 ? "fill-primary" : "fill-muted"} />
        </g>
      ))}
      <path d="M76 43 H128" className="stroke-primary" strokeWidth={1.6} strokeDasharray="4 3" />
      <path d="M124 39 L130 43 L124 47" className="stroke-primary" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="43" r="26" className="stroke-border" strokeWidth={1.2} />
      <circle cx="160" cy="43" r="17" className="stroke-primary" strokeOpacity={0.45} strokeWidth={1.2} />
      <circle cx="160" cy="43" r="8" className="fill-primary" />
      <path d="M160 43 L182 21" className="stroke-foreground" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M176 19 L184 19 L184 27" className="stroke-foreground" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Jornada() {
  const colunas = [44, 86, 128, 170];
  return (
    <svg viewBox="0 0 190 96" className="h-auto w-full" fill="none" focusable="false">
      <circle cx="12" cy="14" r="9" className="fill-primary-suave" />
      <circle cx="12" cy="11.5" r="3" className="fill-primary" />
      <path d="M6.5 19 C7.5 15.5 16.5 15.5 17.5 19" className="stroke-primary" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M24 14 H170" className="stroke-border" strokeWidth={1.2} />
      {colunas.map((x, i) => <circle key={x} cx={x} cy="14" r="5" className={i === colunas.length - 1 ? "fill-primary" : "fill-background stroke-muted-foreground"} strokeOpacity={0.5} strokeWidth={1.2} />)}
      <path d="M2 34 H188" className="stroke-muted-foreground" strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 3" />
      {colunas.map(x => (
        <g key={x}>
          <path d={`M${x} 19 V44`} className="stroke-border" strokeWidth={1} />
          <rect x={x - 15} y="44" width="30" height="14" rx="4" className="fill-background stroke-border" strokeWidth={1.2} />
          <path d={`M${x} 58 V72`} className="stroke-border" strokeWidth={1} />
          <rect x={x - 15} y="72" width="30" height="14" rx="4" className="fill-muted" />
        </g>
      ))}
      <path d="M59 51 H71 M101 51 H113 M143 51 H155" className="stroke-primary" strokeOpacity={0.6} strokeWidth={1.2} />
    </svg>
  );
}

function Etapas({ selo }: { selo?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/20 to-primary" />
        {ETAPAS.map((Icone, i) => (
          <span key={i} className={cn("relative flex size-8 items-center justify-center rounded-full border bg-card [&>svg]:size-4", i === ETAPAS.length - 1 ? "border-primary text-primary" : "border-border text-muted-foreground")}>
            <Icone />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        {selo && <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary-suave px-2 py-1 text-label font-semibold leading-none text-primary-text [&>svg]:size-3"><Sparkles />{selo}</span>}
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full w-4/5 rounded-full bg-primary" /></span>
      </div>
    </div>
  );
}

function MiniIlustracao({ tipo, selo, className }: { tipo: TipoDeMiniIlustracao; selo?: string; className?: string }) {
  return (
    <div data-slot="mini-ilustracao" data-tipo={tipo} aria-hidden className={cn("w-full", className)}>
      {tipo === "alvo" ? <Alvo /> : tipo === "jornada" ? <Jornada /> : <Etapas selo={selo} />}
    </div>
  );
}

export { MiniIlustracao };
