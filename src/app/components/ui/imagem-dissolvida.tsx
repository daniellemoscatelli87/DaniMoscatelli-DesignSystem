import * as React from "react";
import { cn } from "./utils";

/**
 * ImagemDissolvida (foto que some aos poucos no fundo)
 *
 * Uma imagem cuja borda vai ficando transparente até sumir no fundo da seção, sem corte reto. Use numa foto recortada
 * (fundo transparente) apoiada na base de um hero ou de uma seção: os pés de uma mesa, a base de uma cadeira ou o
 * tronco de uma pessoa se dissolvem no painel, e a foto parece parte dele.
 *
 * - borda: qual lado se dissolve. "base" (padrão), "topo", "esquerda" ou "direita".
 * - intensidade: quanto da imagem entra no degradê. "leve" (os últimos 15%), "media" (padrão, os últimos 30%) ou
 *   "forte" (a metade).
 * - Funciona sobre qualquer fundo, porque a imagem fica transparente (não pinta uma cor por cima).
 * - Recebe as props de uma img (src, alt, width, height, loading…). O texto alternativo continua obrigatório quando a
 *   imagem informa algo; use alt vazio quando ela é só decoração.
 */

const MASCARAS = {
  base: { leve: "mask-b-from-85% mask-b-to-100%", media: "mask-b-from-70% mask-b-to-100%", forte: "mask-b-from-50% mask-b-to-100%" },
  topo: { leve: "mask-t-from-85% mask-t-to-100%", media: "mask-t-from-70% mask-t-to-100%", forte: "mask-t-from-50% mask-t-to-100%" },
  esquerda: { leve: "mask-l-from-85% mask-l-to-100%", media: "mask-l-from-70% mask-l-to-100%", forte: "mask-l-from-50% mask-l-to-100%" },
  direita: { leve: "mask-r-from-85% mask-r-to-100%", media: "mask-r-from-70% mask-r-to-100%", forte: "mask-r-from-50% mask-r-to-100%" },
} as const;

export type ImagemDissolvidaProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  borda?: keyof typeof MASCARAS;
  intensidade?: "leve" | "media" | "forte";
};

function ImagemDissolvida({ borda = "base", intensidade = "media", className, alt, ...props }: ImagemDissolvidaProps) {
  return <img data-slot="imagem-dissolvida" data-borda={borda} alt={alt} className={cn("block h-auto w-full", MASCARAS[borda][intensidade], className)} {...props} />;
}

export { ImagemDissolvida };
