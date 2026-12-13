"use client";

import * as React from "react";

import { cn } from "./utils";

/**
 * Textarea. Começa com 2 linhas (64 px) e cresce uma linha por vez enquanto a pessoa escreve, até 5 linhas (136 px);
 * daí em diante para de crescer e o texto rola por dentro. O crescimento é suave (token --duration-fast); com "menos
 * movimento", muda de altura sem animação. `rows` muda só o começo (por exemplo, rows={3} começa com 3 linhas); o
 * limite de 5 linhas vale sempre. Linhas de 24 px e 6 px de respiro em cima e embaixo.
 *
 * `contador` (com maxLength) mostra "120 de 500" embaixo, alinhado à borda esquerda do campo: cinza enquanto há folga,
 * no tom de aviso quando faltam 10% ou menos e no tom de erro no limite. Para leitores de tela, o aviso só fala quando
 * faltam 20 caracteres ou menos ("Restam 12 caracteres"), para não anunciar cada letra.
 */
type TextareaProps = React.ComponentProps<"textarea"> & { contador?: boolean };

// forwardRef: a ref chega ao <textarea> (Radix asChild, react-hook-form), como no Button e no Input.
/**
 * Ajusta a altura ao texto: mede a altura que o texto pede (no mínimo as linhas de `rows`), limita ao máximo do CSS
 * (5 linhas) e anima da altura de antes para a nova. Passando do máximo, liga a rolagem de dentro.
 */
function ajustarAltura(el: HTMLTextAreaElement, animar: boolean) {
  const cs = getComputedStyle(el);
  const bordas = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
  const antes = el.getBoundingClientRect().height;
  const transicao = el.style.transition;
  el.style.transition = "none";
  el.style.height = "auto";
  const pedida = el.scrollHeight + bordas;
  const maximo = parseFloat(cs.maxHeight);
  const alvo = Math.min(Math.max(pedida, parseFloat(cs.minHeight) || 0), Number.isFinite(maximo) ? maximo : Infinity);
  el.style.height = `${animar ? antes : alvo}px`;
  void el.offsetHeight;
  el.style.transition = transicao;
  el.style.height = `${alvo}px`;
  el.style.overflowY = pedida > alvo + 1 ? "auto" : "hidden";
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ className, contador = false, maxLength, onChange, "aria-describedby": descritos, ...props }, ref) {
  const inicial = String(props.value ?? props.defaultValue ?? "").length;
  const [quantos, setQuantos] = React.useState(inicial);
  const idContador = React.useId();
  const interno = React.useRef<HTMLTextAreaElement | null>(null);
  const juntarRefs = React.useCallback(
    (el: HTMLTextAreaElement | null) => {
      interno.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );
  React.useEffect(() => {
    if (props.value !== undefined) setQuantos(String(props.value).length);
  }, [props.value]);
  // Altura certa ao montar e quando o valor muda por fora (sem animar a primeira vez).
  const montado = React.useRef(false);
  React.useLayoutEffect(() => {
    if (!interno.current) return;
    ajustarAltura(interno.current, montado.current);
    montado.current = true;
  }, [props.value, props.rows]);
  // A largura mudou (tela girou, janela redimensionada): as quebras de linha mudam, a altura também.
  React.useEffect(() => {
    const el = interno.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    let largura = el.clientWidth;
    const obs = new ResizeObserver(() => {
      if (el.clientWidth === largura) return;
      largura = el.clientWidth;
      ajustarAltura(el, false);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const campo = (
    <textarea
      ref={juntarRefs}
      data-slot="textarea"
      maxLength={maxLength}
      onChange={(e) => { setQuantos(e.target.value.length); ajustarAltura(e.currentTarget, true); onChange?.(e); }}
      aria-describedby={contador && maxLength ? [descritos, idContador].filter(Boolean).join(" ") : descritos}
      className={cn(
        "resize-none border-input-borda placeholder:text-muted-foreground focus-visible:border-[var(--campo-borda-foco)] focus-visible:bg-[var(--campo-fundo-foco)] dark:focus-visible:bg-[var(--campo-fundo-foco)] aria-invalid:border-error aria-invalid:focus-visible:border-error dark:bg-input-fundo/30 flex min-h-16 max-h-34 w-full overflow-y-hidden rounded-md border-(length:--input-borda-largura) bg-input-background px-3 py-1.5 text-body leading-6 transition-[color,background-color,border-color,height] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:border-[var(--border-strong)]",
        className,
        // Depois do className: um text-* de fora não pode trocar a altura da linha (as 2 e as 5 linhas contam com 24 px).
        "leading-6",
      )}
      {...props}
    />
  );
  if (!contador || !maxLength) return campo;

  const restam = maxLength - quantos;
  const tom = restam <= 0 ? "text-error-text" : restam <= maxLength * 0.1 ? "text-warning-text" : "text-muted-foreground";
  return (
    <div data-slot="textarea-com-contador" className="grid gap-1">
      {campo}
      <p className={cn("m-0 text-label tabular-nums transition-colors", tom)}>
        <span aria-hidden>{quantos} de {maxLength}</span>
        <span id={idContador} className="sr-only">Até {maxLength} caracteres.</span>
        <span className="sr-only" aria-live="polite">{restam <= 20 ? (restam <= 0 ? "Limite de caracteres atingido." : `Restam ${restam} caracteres.`) : ""}</span>
      </p>
    </div>
  );
});

export { Textarea };
