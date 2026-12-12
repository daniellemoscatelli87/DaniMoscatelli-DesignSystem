"use client";

import * as React from "react";
import { cn } from "./utils";
import { Label } from "./label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { MensagemDeErro } from "./campo";

/**
 * CampoEstadoCidade (UF e cidade, em par)
 *
 * Dois Selects do DS sempre lado a lado: primeiro a UF (as 27 siglas, de AC a TO), depois a cidade daquela UF. Use no
 * lugar de dois <select> nativos.
 *
 * - A UF aparece pela sigla ("PR"), numa coluna estreita; a cidade fica com o resto da largura. Leitores de tela
 *   ouvem a sigla e o nome ("PR, Paraná"). Digitar a sigla com a lista aberta leva até ela.
 * - A cidade fica bloqueada até a UF ser escolhida, e o próprio campo diz isso ("Escolha a UF"); não há dica
 *   embaixo. Enquanto carrega, mostra "Carregando cidades…"; se falhar, diz o que fazer.
 * - As cidades vêm de `carregarCidades(uf)` (padrão: o arquivo /data/municipios/<UF>.json do site, uma lista de nomes
 *   do IBGE). O DS não guarda a lista de municípios.
 * - Trocar a UF limpa a cidade. Um erro só (embaixo do par) com ícone e texto; o campo que falta fica com a borda e o
 *   rótulo na cor de erro.
 * - Com `uf` e `cidade` vindos de fora (por exemplo, preenchidos pelo CEP), os dois já aparecem escolhidos.
 */

export const ESTADOS_DO_BRASIL: [string, string][] = [
  ["AC", "Acre"], ["AL", "Alagoas"], ["AP", "Amapá"], ["AM", "Amazonas"], ["BA", "Bahia"], ["CE", "Ceará"],
  ["DF", "Distrito Federal"], ["ES", "Espírito Santo"], ["GO", "Goiás"], ["MA", "Maranhão"], ["MT", "Mato Grosso"],
  ["MS", "Mato Grosso do Sul"], ["MG", "Minas Gerais"], ["PA", "Pará"], ["PB", "Paraíba"], ["PR", "Paraná"],
  ["PE", "Pernambuco"], ["PI", "Piauí"], ["RJ", "Rio de Janeiro"], ["RN", "Rio Grande do Norte"],
  ["RS", "Rio Grande do Sul"], ["RO", "Rondônia"], ["RR", "Roraima"], ["SC", "Santa Catarina"], ["SP", "São Paulo"],
  ["SE", "Sergipe"], ["TO", "Tocantins"],
];

const carregarPadrao = async (uf: string): Promise<string[]> => {
  const r = await fetch(`/data/municipios/${uf}.json`);
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
};

export type CampoEstadoCidadeProps = {
  uf: string;
  cidade: string;
  onChange: (uf: string, cidade: string) => void;
  carregarCidades?: (uf: string) => Promise<string[]>;
  erro?: React.ReactNode;
  obrigatorio?: boolean;
  desabilitado?: boolean;
  textos?: { estado?: string; cidade?: string; escolhaEstado?: string; selecione?: string; selecioneUf?: string; carregando?: string; falha?: string; selecioneCidade?: string };
  className?: string;
};

function CampoEstadoCidade({ uf, cidade, onChange, carregarCidades = carregarPadrao, erro, obrigatorio, desabilitado, textos, className }: CampoEstadoCidadeProps) {
  const tx = {
    estado: "UF", cidade: "Cidade", escolhaEstado: "Escolha a UF", selecione: "Selecione", selecioneUf: "Selecione",
    carregando: "Carregando cidades…", falha: "Não foi possível carregar as cidades. Escolha a UF de novo.", selecioneCidade: "Selecione a cidade",
    ...textos,
  };
  const id = React.useId();
  const [cidades, setCidades] = React.useState<string[] | null>(null);
  const [estado, setEstado] = React.useState<"vazio" | "carregando" | "ok" | "falha">(uf ? "carregando" : "vazio");
  React.useEffect(() => {
    if (!uf) { setCidades(null); setEstado("vazio"); return; }
    let vivo = true;
    setEstado("carregando");
    carregarCidades(uf).then(l => { if (vivo) { setCidades(l); setEstado("ok"); } }).catch(() => { if (vivo) setEstado("falha"); });
    return () => { vivo = false; };
  }, [uf, carregarCidades]);

  const vazioDaCidade = estado === "vazio" ? tx.escolhaEstado : estado === "carregando" ? tx.carregando : estado === "falha" ? tx.selecione : tx.selecioneCidade;
  const descritor = erro ? `${id}-erro` : undefined;
  const asterisco = obrigatorio && <span aria-hidden className="-ml-1 text-primary-text">*</span>;

  return (
    <div data-slot="campo-estado-cidade" className={cn("@container/uf min-w-0 space-y-2", className)}>
      <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-(--espaco-entre-colunas-de-campos)">
        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-uf`} className={cn("text-body-sm font-semibold", erro && !uf && "text-error-text")}>{tx.estado}{asterisco}</Label>
          <Select value={uf} onValueChange={v => onChange(v, "")} disabled={desabilitado}>
            <SelectTrigger id={`${id}-uf`} aria-invalid={erro && !uf ? true : undefined} aria-describedby={descritor} aria-required={obrigatorio || undefined} className="w-full bg-card">
              <SelectValue placeholder={tx.selecioneUf} />
            </SelectTrigger>
            <SelectContent>
              {ESTADOS_DO_BRASIL.map(([sigla, nome]) => <SelectItem key={sigla} value={sigla} textValue={sigla}>{sigla}<span className="sr-only">, {nome}</span></SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-cidade`} className={cn("text-body-sm font-semibold", erro && !cidade && "text-error-text")}>{tx.cidade}{asterisco}</Label>
          <Select value={cidade} onValueChange={v => onChange(uf, v)} disabled={desabilitado || !uf || estado !== "ok"}>
            <SelectTrigger id={`${id}-cidade`} aria-invalid={erro && !cidade ? true : undefined} aria-describedby={descritor} aria-required={obrigatorio || undefined} aria-busy={estado === "carregando" || undefined} className="w-full bg-card">
              <SelectValue placeholder={vazioDaCidade} />
            </SelectTrigger>
            <SelectContent>
              {cidades?.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      {estado === "falha" && !erro && <MensagemDeErro>{tx.falha}</MensagemDeErro>}
      {erro && <MensagemDeErro id={descritor}>{erro}</MensagemDeErro>}
    </div>
  );
}

export { CampoEstadoCidade };
