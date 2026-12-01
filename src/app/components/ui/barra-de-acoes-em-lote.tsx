"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "./utils";

/**
 * BarraDeAcoesEmLote (ações para os itens selecionados): a mesma barra e a mesma API do DS FindLook
 * (ui/painel-produtos.tsx), trazida para cá com a Tabela mestre. Aparece só quando há itens selecionados: a contagem
 * ("3 registros selecionados"), as ações (a destrutiva em vermelho) e o X que limpa a seleção. Fundo rosa claro
 * (--primary-muted) com borda suave, numa linha; no celular, a contagem e o X em cima e as ações numa linha própria.
 * A contagem é anunciada aos leitores de tela (aria-live) e a barra é uma região com nome.
 */

const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* ── Barra de ações em lote ──────────────────────────────────── */
/**
 * Textos configuráveis, para qualquer lista (lojas, peças, agendamentos): `itemNoSingular` e
 * `itemNoPlural` formam "1 loja selecionada" / "3 lojas selecionadas" (padrão: item/itens, no masculino; para
 * itens no feminino use `selecionadaNoFeminino`), ou `textoDaContagem` escreve a frase inteira. `rotuloDaRegiao` dá o
 * nome da barra para leitores de tela (padrão: "Ações para os <plural> selecionados"). `rotuloLimpar` muda o nome do X.
 */
type TextosDoLote = {
  itemNoSingular?: string;
  itemNoPlural?: string;
  selecionadaNoFeminino?: boolean;
  textoDaContagem?: (n: number) => string;
  rotuloDaRegiao?: string;
  rotuloLimpar?: string;
};

function BarraDeAcoesEmLote({ selecionados, onLimpar, acoes, className, itemNoSingular = "item", itemNoPlural = "itens", selecionadaNoFeminino = false, textoDaContagem, rotuloDaRegiao, rotuloLimpar = "Limpar seleção", children }: { selecionados: number; onLimpar: () => void; acoes?: { rotulo: string; icone: React.ReactNode; destrutiva?: boolean; onClick?: () => void }[]; className?: string; /** Ações próprias (botões do DS), no lugar de `acoes` ou depois delas. */ children?: React.ReactNode } & TextosDoLote) {
  if (!selecionados) return null;
  const sel = selecionadaNoFeminino ? "selecionada" : "selecionado";
  const contagem = textoDaContagem ? textoDaContagem(selecionados) : `${selecionados} ${selecionados === 1 ? `${itemNoSingular} ${sel}` : `${itemNoPlural} ${sel}s`}`;
  return (
    <div data-slot="acoes-em-lote" role="region" aria-label={rotuloDaRegiao ?? `Ações para os ${itemNoPlural} ${sel}s`} className={cn("flex flex-wrap items-center gap-2 rounded-md border border-primary/25 bg-[var(--primary-muted)] px-3 py-2", className)}>
      {/* No celular: a contagem e o X na primeira linha, as ações numa linha própria embaixo, alinhadas à esquerda. */}
      <p className="mr-auto text-body-sm font-semibold text-foreground" aria-live="polite">{contagem}</p>
      <button type="button" onClick={onLimpar} aria-label={rotuloLimpar} className={cn("order-2 flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-card hover:text-foreground toque:size-11 sm:order-3", foco)}>
        <X aria-hidden className="h-4 w-4" />
      </button>
      <div className="order-3 flex w-full flex-wrap items-center gap-2 sm:order-2 sm:w-auto">
        {(acoes ?? []).map(a => (
          <button key={a.rotulo} type="button" onClick={a.onClick} className={cn("inline-flex h-8 items-center gap-1 rounded-sm border bg-card px-3 text-body-sm font-medium transition-colors hover:bg-muted toque:h-11 [&>svg]:h-4 [&>svg]:w-4", a.destrutiva ? "border-error/40 text-error-text" : "border-border text-foreground", foco)}>
            {a.icone}{a.rotulo}
          </button>
        ))}
        {children}
      </div>
    </div>
  );
}

export { BarraDeAcoesEmLote };
export type { TextosDoLote };
