"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "./utils";
import { IconeComBase } from "./painel-dados";

/**
 * CartaoFlutuante (selo de contexto sobre uma foto do hero)
 *
 * Os cartõezinhos que flutuam sobre a foto de um hero ("Design & UX · Protótipo em validação",
 * "Pesquisa · Entrevistas com usuários"), em sites e landing pages. Ícone na base,
 * título e uma linha de estado com o ponto colorido.
 *
 * - Fundo do card a 90% com desfoque, borda e sombra média (está sobre uma foto, não sobre o cinza da página).
 * - Flutua devagar para cima e para baixo (`flutuar`, 4 px, 5 s), com `atraso` para os cartões não andarem juntos;
 *   parado com "menos movimento". Entra subindo quando a página abre.
 * - É ilustração: fica com aria-hidden por padrão (`decorativo`). Posicione com className (absolute, top/left…).
 * - Ponto do estado: marca, sucesso, info ou aviso; o texto do estado diz o que é (nunca só a cor).
 * - Com ilustração (`ilustracao`, por exemplo uma MiniIlustracao): o cartão fica com 256 px de largura, o ícone menor
 *   (32 px) e o título na primeira linha, e a ilustração embaixo, na largura toda. Use quando a ideia de cada cartão
 *   precisa ser vista, não só lida; no máximo três por foto.
 * - vidro: "padrao" (fundo do card a 90%, desfoque médio) ou "transparente" (fundo a 70%, desfoque maior, cor mais viva
 *   do que está atrás e borda clara): o vidro aparece mais. Use "transparente" só com o cartão por cima da foto; sobre
 *   o fundo liso da página os dois ficam iguais.
 */

const VIDRO = {
  padrao: "border-border bg-card/90 backdrop-blur-md",
  transparente: "border-card/75 bg-card/70 backdrop-blur-lg backdrop-saturate-150",
} as const;

const PONTO = { marca: "bg-primary", sucesso: "bg-success", info: "bg-info", aviso: "bg-warning" } as const;

export type CartaoFlutuanteProps = {
  icone: React.ReactNode;
  titulo: string;
  estado?: string;
  tom?: keyof typeof PONTO;
  flutuar?: boolean;
  /** Segundos de atraso da entrada e da flutuação. */
  atraso?: number;
  decorativo?: boolean;
  /** Quanto o vidro deixa ver o que está atrás. */
  vidro?: keyof typeof VIDRO;
  /** Ilustração embaixo do título (por exemplo, <MiniIlustracao tipo="alvo" />). */
  ilustracao?: React.ReactNode;
  className?: string;
};

function CartaoFlutuante({ icone, titulo, estado, tom = "marca", flutuar = true, atraso = 0, decorativo = true, vidro = "padrao", ilustracao, className }: CartaoFlutuanteProps) {
  const reduzir = useReducedMotion();
  return (
    <motion.div
      data-slot="cartao-flutuante"
      aria-hidden={decorativo || undefined}
      initial={reduzir ? false : { opacity: 0, y: 16 }}
      animate={reduzir || !flutuar ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -4, 0] }}
      transition={reduzir || !flutuar
        ? { duration: 0.4, delay: atraso }
        : { opacity: { duration: 0.4, delay: atraso }, y: { duration: 5, delay: atraso, repeat: Infinity, ease: "easeInOut" } }}
      className={cn(
        "flex rounded-lg border shadow-md",
        VIDRO[vidro],
        ilustracao ? "w-64 flex-col gap-3 p-3" : "w-max max-w-64 items-center gap-3 py-2 pl-2 pr-4",
        className,
      )}
    >
      {ilustracao ? (
        <>
          <span className="flex min-w-0 items-center gap-3">
            <IconeComBase tom="informativo" tamanho="sm">{icone}</IconeComBase>
            <Texto titulo={titulo} estado={estado} tom={tom} reduzir={!!reduzir} />
          </span>
          {ilustracao}
        </>
      ) : (
        <>
          <IconeComBase tom="informativo" tamanho="md">{icone}</IconeComBase>
          <Texto titulo={titulo} estado={estado} tom={tom} reduzir={!!reduzir} />
        </>
      )}
    </motion.div>
  );
}

function Texto({ titulo, estado, tom, reduzir }: { titulo: string; estado?: string; tom: keyof typeof PONTO; reduzir: boolean }) {
  return (
      <span className="min-w-0">
        <strong className="block truncate text-body-sm font-bold text-foreground">{titulo}</strong>
        {estado && (
          <span className="flex items-center gap-2 text-label text-muted-foreground">
            <span className={cn("size-2 shrink-0 rounded-full", PONTO[tom], !reduzir && "animate-pulse")} />
            <span className="truncate">{estado}</span>
          </span>
        )}
      </span>
  );
}

export { CartaoFlutuante };
