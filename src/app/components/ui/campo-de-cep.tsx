"use client";

import * as React from "react";
import { Check, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "./utils";
import { Campo, type CampoProps } from "./campo";
import { Input } from "./input";
import { Button } from "./button";

/**
 * CampoDeCep (CEP que preenche o endereço)
 *
 * O campo de CEP de um formulário com endereço: a pessoa digita os 8 números e o endereço, o bairro, a cidade e a UF
 * se preenchem sozinhos. Ao lado do campo, o link "Não sei meu CEP" abre a busca de CEP dos Correios em nova aba.
 *
 * - Máscara 00000-000 enquanto a pessoa digita; teclado numérico no celular. O valor é o CEP com a máscara.
 * - Com os 8 números, busca uma vez (cancela a busca anterior, se a pessoa mudar o CEP) e chama `onEndereco` com o
 *   resultado. Quem preenche os outros campos é o formulário: o CampoDeCep só entrega o endereço.
 * - Quem busca é o produto: `buscar(cep, sinal)` devolve o endereço ou null. O DS não chama nenhum serviço sozinho.
 *   Para uma busca pronta, use `buscaNoViaCep()` (o serviço ViaCEP, gratuito e sem chave).
 * - Estados, sempre com texto (nunca só a cor ou o ícone):
 *   procurando: girando dentro do campo e "Procurando o endereço…";
 *   encontrado: check dentro do campo e um aviso temporário de sucesso (o Toaster do DS: no computador, no topo da
 *   tela; no celular, embaixo), "Endereço preenchido · Confira número e complemento.", que some sozinho; nada fica
 *   escrito embaixo do campo. O aviso é lido pelos leitores de tela. Monte o <Toaster /> uma vez na raiz do app. Com
 *   `avisoTemporario={false}`, o aviso não aparece e o texto é só anunciado para leitores de tela;
 *   não encontrado e falha: erro embaixo, dizendo o que fazer (conferir os números ou preencher à mão);
 *   incompleto: ao sair do campo com menos de 8 números, erro com o exemplo do formato.
 *   Os estados são anunciados para leitores de tela (aria-live).
 * - "Não sei meu CEP": Button variante link, com o ícone de link externo e "(abre em nova aba)" para leitores de
 *   tela. Fica ao lado do campo, no celular e no computador, centralizado na altura da caixa do campo. O campo tem
 *   152 px (cabe o CEP inteiro); campo, espaço e link pedem uma linha de 304 px, o que um celular de 360 px com margens
 *   de 16 px já tem. Só numa linha mais estreita o link desce para baixo do campo.
 * - Os campos que o CEP preenche continuam editáveis: a pessoa corrige o que precisar.
 */

export type EnderecoDoCep = { cep: string; logradouro: string; bairro: string; cidade: string; uf: string };

export const ENDERECO_BUSCA_CEP_CORREIOS = "https://buscacepinter.correios.com.br/app/endereco/index.php";

/** CEP com a máscara 00000-000. */
export function mascaraCep(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

/** Confere se o CEP tem os 8 números. */
export function cepCompleto(valor: string) {
  return valor.replace(/\D/g, "").length === 8;
}

/** Busca pronta no ViaCEP (https://viacep.com.br): devolve o endereço, ou null quando o CEP não existe. */
export function buscaNoViaCep() {
  return async (cep: string, sinal: AbortSignal): Promise<EnderecoDoCep | null> => {
    const r = await fetch(`https://viacep.com.br/ws/${cep.replace(/\D/g, "")}/json/`, { signal: sinal });
    if (!r.ok) throw new Error(String(r.status));
    const d = await r.json();
    if (d.erro) return null;
    return { cep: d.cep ?? mascaraCep(cep), logradouro: d.logradouro ?? "", bairro: d.bairro ?? "", cidade: d.localidade ?? "", uf: d.uf ?? "" };
  };
}

export type CampoDeCepProps = Omit<CampoProps, "children" | "value" | "onChange" | "defaultValue" | "rotulo"> & {
  rotulo?: React.ReactNode;
  valor: string;
  onValorChange: (valor: string) => void;
  /** Busca o endereço do CEP (8 números, sem a máscara). Use o sinal para cancelar o pedido. */
  buscar: (cep: string, sinal: AbortSignal) => Promise<EnderecoDoCep | null>;
  /** Chamado com o endereço encontrado: o formulário preenche endereço, bairro, cidade e UF. */
  onEndereco?: (endereco: EnderecoDoCep) => void;
  /** Endereço do link "Não sei meu CEP" (padrão: a busca de CEP dos Correios). */
  linkDaBusca?: string;
  /** Aviso temporário de sucesso quando o endereço é preenchido (padrão: sim). Precisa do <Toaster /> na raiz do app. */
  avisoTemporario?: boolean;
  textos?: {
    naoSei?: string; novaAba?: string; procurando?: string; encontrado?: string; confira?: string;
    naoEncontrado?: string; falha?: string; incompleto?: string;
  };
};

type Situacao = "parado" | "procurando" | "encontrado" | "nao-encontrado" | "falha";

function CampoDeCep({
  rotulo = "CEP", valor, onValorChange, buscar, onEndereco, linkDaBusca = ENDERECO_BUSCA_CEP_CORREIOS, avisoTemporario = true, textos,
  erro, ajuda, placeholder = "00000-000", onBlur, className, ...props
}: CampoDeCepProps) {
  const tx = {
    naoSei: "Não sei meu CEP", novaAba: "(abre em nova aba)", procurando: "Procurando o endereço…",
    encontrado: "Endereço preenchido", confira: "Confira número e complemento.",
    naoEncontrado: "Não encontramos esse CEP. Confira os números ou preencha o endereço à mão.",
    falha: "Não foi possível buscar o CEP agora. Preencha o endereço à mão ou tente de novo.",
    incompleto: "O CEP tem 8 números, como 80000-000.",
    ...textos,
  };
  const [situacao, setSituacao] = React.useState<Situacao>("parado");
  const [saiu, setSaiu] = React.useState(false);
  const buscadoRef = React.useRef("");
  const buscarRef = React.useRef(buscar);
  const onEnderecoRef = React.useRef(onEndereco);
  const avisoRef = React.useRef({ avisoTemporario, encontrado: tx.encontrado, confira: tx.confira });
  buscarRef.current = buscar;
  onEnderecoRef.current = onEndereco;
  avisoRef.current = { avisoTemporario, encontrado: tx.encontrado, confira: tx.confira };

  const digitos = valor.replace(/\D/g, "");
  React.useEffect(() => {
    if (digitos.length !== 8) { buscadoRef.current = ""; setSituacao("parado"); return; }
    if (buscadoRef.current === digitos) return;
    buscadoRef.current = digitos;
    const controle = new AbortController();
    setSituacao("procurando");
    buscarRef.current(digitos, controle.signal)
      .then(e => {
        if (controle.signal.aborted) return;
        if (!e) { setSituacao("nao-encontrado"); return; }
        setSituacao("encontrado");
        onEnderecoRef.current?.(e);
        const aviso = avisoRef.current;
        if (aviso.avisoTemporario) toast.success(aviso.encontrado, { description: aviso.confira });
      })
      .catch(() => { if (!controle.signal.aborted) setSituacao("falha"); });
    return () => controle.abort();
  }, [digitos]);

  const incompleto = saiu && digitos.length > 0 && digitos.length < 8;
  const erroDoCep = situacao === "nao-encontrado" ? tx.naoEncontrado : situacao === "falha" ? tx.falha : incompleto ? tx.incompleto : undefined;
  const ajudaDoCep = situacao === "procurando" ? tx.procurando : ajuda;
  // Com o aviso temporário, é ele que fala "Endereço preenchido" (a região do Toaster é lida pelos leitores de tela).
  const anuncio = situacao === "procurando" ? tx.procurando : situacao === "encontrado" && !avisoTemporario ? `${tx.encontrado}. ${tx.confira}` : "";
  // O espaço do ícone fica sempre no campo (vazio quando não há o que mostrar): assim o campo não é recriado ao
  // começar a busca e o foco continua nele.
  const sufixo = (
    <span aria-hidden className="flex size-4 items-center justify-center">
      {situacao === "procurando" && <Loader2 className="size-4 animate-spin motion-reduce:animate-none" />}
      {situacao === "encontrado" && <Check className="size-4 text-success-text motion-safe:animate-in motion-safe:zoom-in-50" />}
    </span>
  );

  return (
    <Campo rotulo={rotulo} erro={erro || erroDoCep} ajuda={ajudaDoCep} {...props}>
      {p => (
        <div data-slot="campo-de-cep" className="flex flex-wrap items-center gap-x-4 gap-y-0.5">
          {/* Quando não cabe ao lado, o link desce e fica colado ao campo (2 px), para ler como parte dele. A altura do
              link acompanha o texto; a área de toque continua para baixo, sem cobrir o campo. */}
          <Input
            {...p}
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder={placeholder}
            value={valor}
            onChange={e => onValorChange(mascaraCep(e.target.value))}
            onBlur={e => { setSaiu(true); onBlur?.(e); }}
            sufixo={sufixo}
            className={cn("h-10 w-38 shrink-0 bg-card toque:h-11", className)}
          />
          <Button variant="link" asChild className="relative h-auto px-0 toque:h-auto max-sm:h-auto pointer-coarse:h-auto has-[>svg]:px-0 after:absolute after:inset-x-0 after:top-0 after:-bottom-3 after:content-['']">
            <a href={linkDaBusca} target="_blank" rel="noopener noreferrer">
              {tx.naoSei}
              <ExternalLink aria-hidden />
              <span className="sr-only"> {tx.novaAba}</span>
            </a>
          </Button>
          <span className="sr-only" aria-live="polite">{anuncio}</span>
        </div>
      )}
    </Campo>
  );
}

export { CampoDeCep };
