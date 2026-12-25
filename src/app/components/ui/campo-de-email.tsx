"use client";

import * as React from "react";
import { cn } from "./utils";
import { Campo, type CampoProps } from "./campo";

/**
 * CampoDeEmail (e-mail com sugestão de domínio)
 *
 * O Campo de e-mail com formato próprio e sugestões de domínio: enquanto a pessoa digita "ana@gm", aparecem botões
 * "ana@gmail.com", "ana@…" com os provedores mais usados (gmail.com, hotmail.com, outlook.com, yahoo.com.br e
 * icloud.com); um toque completa o e-mail. Serve, por exemplo, a uma gaveta de contato e a um cadastro, sem cópias da
 * sugestão em cada produto.
 *
 * - Formato: ao sair do campo, um e-mail sem "@", sem domínio ou com espaço ganha o erro "Confira o e-mail: ele precisa
 *   ter @ e o endereço do provedor, como ana@gmail.com." (só a borda do campo fica vermelha, com a mensagem embaixo).
 *   O erro some assim que o formato fica certo. Um `erro` passado de fora (por exemplo, campo obrigatório vazio)
 *   sempre vale mais. Para não conferir, `conferirFormato={false}`. emailValido(valor) faz a mesma conferência.
 * - Sugestões só com o campo em foco, no máximo 5, numa linha que quebra (nunca rola para o lado), alinhadas à borda
 *   do campo. Cada uma é um botão de 44 px de altura no celular (36 px no computador), contorno neutro e hover cinza.
 * - A lista é anunciada ("3 sugestões de e-mail") numa região aria-live; Tab passa pelas sugestões antes do próximo
 *   campo. Escolher uma devolve o foco ao campo.
 * - type="email", inputMode="email" e autoComplete="email" por padrão (teclado certo no celular).
 * Controlado: `valor` e `onValorChange`; o resto das props é do Campo (rotulo, ajuda, erro, obrigatorio…).
 * - Classes: `className`, `classeDoBloco` e `inteiro` vão para o bloco de fora (o que ocupa o lugar na grade
 *   ou na linha, como "w-full" ou "sm:col-span-2"); `classeDoCampo` vai para o campo de digitar.
 */

export const DOMINIOS_COMUNS = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com.br", "icloud.com"];

/** Confere o formato: algo antes do @, um @ só, um provedor com ponto (ana@gmail.com) e nenhum espaço. */
export function emailValido(valor: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(valor.trim());
}

/** As sugestões para o que já foi digitado (no máximo 5). */
export function sugestoesDeEmail(valor: string, dominios = DOMINIOS_COMUNS) {
  const v = valor.trim();
  const arroba = v.indexOf("@");
  const usuario = arroba < 0 ? v : v.slice(0, arroba);
  const dominio = arroba < 0 ? "" : v.slice(arroba + 1).toLowerCase();
  if (!usuario || /\s/.test(usuario)) return [];
  return dominios.filter(d => d.startsWith(dominio) && d !== dominio).slice(0, 5).map(d => `${usuario}@${d}`);
}

export type CampoDeEmailProps = Omit<CampoProps, "value" | "onChange" | "children" | "depois"> & {
  /** Classes do bloco de fora (lugar na grade ou na linha). */
  className?: string;
  /** Classes do campo de digitar (o className do Campo). */
  classeDoCampo?: string;
  valor: string;
  onValorChange: (valor: string) => void;
  dominios?: string[];
  /** Confere o formato ao sair do campo (padrão: sim). */
  conferirFormato?: boolean;
  textos?: { sugestoes?: string; sugestao?: string; formato?: string };
};

function CampoDeEmail({ valor, onValorChange, dominios, conferirFormato = true, textos, onFocus, onBlur, erro, placeholder = "nome@exemplo.com", className, classeDoBloco, classeDoCampo, inteiro, ...props }: CampoDeEmailProps) {
  const tx = { sugestoes: "sugestões de e-mail", sugestao: "sugestão de e-mail", formato: "Confira o e-mail: ele precisa ter @ e o endereço do provedor, como ana@gmail.com.", ...textos };
  const [emFoco, setEmFoco] = React.useState(false);
  const [saiu, setSaiu] = React.useState(false);
  const erroDeFormato = conferirFormato && saiu && valor.trim() !== "" && !emailValido(valor) ? tx.formato : undefined;
  const blocoRef = React.useRef<HTMLDivElement>(null);
  // O Input do DS não repassa ref (React 18): o campo é achado dentro do bloco.
  const focarCampo = () => blocoRef.current?.querySelector<HTMLInputElement>("input")?.focus();
  const opcoes = emFoco ? sugestoesDeEmail(valor, dominios) : [];

  return (
    <div
      ref={blocoRef}
      data-slot="campo-de-email"
      className={cn("min-w-0", inteiro && "col-span-full", classeDoBloco, className)}
      onFocus={() => setEmFoco(true)}
      onBlur={e => { if (!blocoRef.current?.contains(e.relatedTarget as Node)) { setEmFoco(false); setSaiu(true); } }}
    >
      <Campo
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={placeholder}
        value={valor}
        onChange={e => onValorChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        erro={erro || erroDeFormato}
        depois={
          <>
            {opcoes.length > 0 && (
              <div data-slot="sugestoes-de-email" className="flex flex-wrap gap-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1">
                {opcoes.map(o => (
                  <button
                    key={o}
                    type="button"
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => { onValorChange(o); setEmFoco(false); focarCampo(); }}
                    className={cn(
                      "inline-flex min-h-9 toque:min-h-11 max-w-full items-center rounded-full border border-input bg-card px-4 text-body-sm font-medium text-foreground transition-colors sm:px-3",
                      "hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    )}
                  >
                    <span className="truncate">{o}</span>
                  </button>
                ))}
              </div>
            )}
          </>
        }
        className={classeDoCampo}
        {...props}
      />
      {/* Fora do Campo: dentro dele, o espaço entre as partes contaria esta linha invisível e sobraria espaço embaixo. */}
      <span className="sr-only" aria-live="polite">{opcoes.length ? `${opcoes.length} ${opcoes.length === 1 ? tx.sugestao : tx.sugestoes}` : ""}</span>
    </div>
  );
}

export { CampoDeEmail };
