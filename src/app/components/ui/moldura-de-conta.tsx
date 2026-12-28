import * as React from "react";
import { cn, semViuvasNos } from "./utils";
import { Logo } from "./logo";
import { EtiquetaComMarcador } from "./etiqueta";
import { GradienteAnimado } from "./gradiente-animado";

/**
 * MolduraDeConta (telas de acesso)
 *
 * A moldura das telas de conta: entrar, criar ou definir senha, esqueci a senha, link expirado, sem acesso. Página
 * inteira no fundo da página: o logo oficial (link para o início): no celular, dentro do card, centralizado no alto; do 768 px em diante, centralizado no topo, fora do card; e um
 * card estreito com a etiqueta opcional ("Área restrita"), o título, uma frase de apoio, o formulário (children) e
 * um rodapé opcional (links como "Ainda não tem conta? Criar conta").
 *
 * fundo="gradiente": o GradienteAnimado (escala de cinza) atrás do card, e o card fica sem borda.
 * Alinhamento: logo, etiqueta, título e frase centralizados; campos, botões e alertas do formulário alinhados à
 * esquerda, na largura toda do card. O rodapé fica embaixo do formulário, separado por um divisor, centralizado.
 * Dentro do formulário: "Esqueci minha senha" logo abaixo do campo de senha (Button variant="link" com ícone), e o
 * botão principal no fim, na largura toda, com ícone; o alerta de erro vem abaixo do botão.
 * `lateral`: a coluna da marca à esquerda do formulário, do 768 px em diante (no celular ela some); com ela, o logo
 * sai do topo e vai para dentro da coluna, no alto, alinhado à esquerda com o texto (no celular fica dentro do card, no alto); `comoLink`: o
 * link do produto no logo. Mesma API da MolduraDeConta do DS FindLook.
 * Acessibilidade: <main> com o título em <h1>; o link do logo tem nome ("Ir para a página inicial"); mensagens de
 * erro e sucesso vão num Alert dentro do formulário (aria-live no produto).
 */

export type MolduraDeContaProps = Omit<React.ComponentProps<"main">, "title"> & {
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  /** Etiqueta acima do título, por exemplo "Área restrita". */
  selo?: React.ReactNode;
  /** Logo próprio (padrão: o Logo horizontal do DS). */
  logo?: React.ReactNode;
  inicioHref?: string;
  rotuloInicio?: string;
  /** Links depois do formulário ("Voltar para entrar", "Precisa de ajuda?"). */
  rodape?: React.ReactNode;
  /** Ocupa a altura da tela (padrão) ou só o conteúdo (demonstrações). */
  telaCheia?: boolean;
  /** Coluna da marca ao lado do formulário (768 px ou mais; no celular ela some). Mesma prop do DS FindLook. */
  lateral?: React.ReactNode;
  /** O link do produto no logo, no lugar do <a> (por exemplo, o Link do Next.js). */
  comoLink?: React.ElementType;
  /** Fundo da página: "liso" (padrão) ou "gradiente" (o GradienteAnimado atrás do card; o card fica sem borda). */
  fundo?: "liso" | "gradiente";
};

function MolduraDeConta({
  titulo,
  descricao,
  selo,
  logo,
  inicioHref = "/",
  rotuloInicio = "Ir para a página inicial",
  rodape,
  telaCheia = true,
  lateral,
  comoLink,
  fundo = "liso",
  children,
  className,
  ...props
}: MolduraDeContaProps) {
  const Link = comoLink ?? "a";
  return (
    <main
      data-slot="moldura-de-conta"
      className={cn("flex w-full flex-col items-center justify-center px-4 py-12", fundo === "gradiente" ? "relative isolate overflow-hidden" : "bg-background", telaCheia && "min-h-svh", className)}
      {...props}
    >
      {fundo === "gradiente" && <GradienteAnimado />}
      {!lateral && (
        <Link href={inicioHref} aria-label={rotuloInicio} className="mb-8 hidden min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:inline-flex">
          {logo ?? <Logo variante="horizontal" superficie="auto" className="h-14" />}
        </Link>
      )}
      <div className={cn(
        "w-full overflow-hidden rounded-xl bg-card text-card-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-[var(--duration-slow)]",
        fundo === "gradiente" ? "border-0" : "border border-border",
        lateral ? "max-w-4xl md:grid md:grid-cols-[0.9fr_1.1fr]" : "max-w-md",
      )}>
        {lateral && (
          <div data-slot="moldura-de-conta-lateral" className={cn("hidden bg-primary-muted p-8 md:flex md:flex-col", fundo !== "gradiente" && "border-r border-border")}>
            <Link href={inicioHref} aria-label={rotuloInicio} className="inline-flex min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 self-start">
              {logo ?? <Logo variante="horizontal" superficie="auto" className="h-14" />}
            </Link>
            <div className="flex flex-1 flex-col justify-center py-8">{lateral}</div>
          </div>
        )}
        <div className="p-6 sm:p-8">
          <div data-slot="moldura-de-conta-topo" className="text-center">
            <Link href={inicioHref} aria-label={rotuloInicio} className="mb-6 inline-flex min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden">
              {logo ?? <Logo variante="horizontal" superficie="auto" className="h-14" />}
            </Link>
            {selo && (
              <div className="mb-6 flex justify-center">
                {typeof selo === "string" ? <EtiquetaComMarcador>{selo}</EtiquetaComMarcador> : selo}
              </div>
            )}
            <h1 className="m-0 text-h2 font-bold leading-tight tracking-[-0.02em] text-foreground">{semViuvasNos(titulo)}</h1>
            {descricao && <p className="m-0 mt-2 text-body-sm leading-relaxed text-muted-foreground sm:text-body">{semViuvasNos(descricao)}</p>}
          </div>
          <div className="mt-8">{children}</div>
          {rodape && (
            <div data-slot="moldura-de-conta-rodape" className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border pt-4 text-center text-body-sm">
              {rodape}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export { MolduraDeConta };
