"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";

import { cn } from "./utils";

/**
 * Caixa de seleção. O desenho tem 20 px, QUADRADO, com cantos de 6 px (--radius-xs: com 8 px parecia
 * redonda e se confundia com o rádio); no toque (celular ou tela de dedo) a área clicável cresce para
 * 44 × 44 px em volta dele, com margem negativa, sem mudar o tamanho do desenho nem o espaço que ele ocupa.
 * Em foco, a própria borda fica grafite (também marcada) e a caixa vazia ganha o fundo cinza claro, sem anel por fora;
 * com erro, a borda fica na cor do erro.
 */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group relative inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-xs outline-none disabled:cursor-not-allowed disabled:opacity-50 toque:-m-3 toque:size-11",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        data-slot="checkbox-caixa"
        className="flex size-5 shrink-0 items-center justify-center rounded-xs border-(length:--input-borda-largura) border-input-borda bg-input-background group-disabled:group-data-[state=unchecked]:border-[var(--border-strong)] text-primary-foreground shadow-xs transition-[color,background-color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none dark:bg-input-fundo/30 group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-data-[state=indeterminate]:border-primary group-data-[state=indeterminate]:bg-primary group-focus-visible:border-[var(--campo-borda-foco)] group-focus-visible:group-data-[state=checked]:border-[var(--campo-borda-foco)] group-focus-visible:group-data-[state=indeterminate]:border-[var(--campo-borda-foco)] group-focus-visible:group-data-[state=unchecked]:bg-[var(--campo-fundo-foco)] dark:group-focus-visible:group-data-[state=unchecked]:bg-[var(--campo-fundo-foco)] dark:group-data-[state=checked]:bg-primary dark:group-data-[state=indeterminate]:bg-primary group-aria-invalid:border-error group-aria-invalid:group-focus-visible:border-error group-aria-invalid:group-focus-visible:group-data-[state=unchecked]:border-error"
      >
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          className="flex items-center justify-center text-current transition-none"
        >
          <CheckIcon className="size-3.5 group-data-[state=indeterminate]:hidden" strokeWidth={3} />
          <MinusIcon className="hidden size-3.5 group-data-[state=indeterminate]:block" strokeWidth={3} />
        </CheckboxPrimitive.Indicator>
      </span>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
