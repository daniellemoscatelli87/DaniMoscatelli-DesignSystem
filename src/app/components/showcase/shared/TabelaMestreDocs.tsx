import React from "react";
import { Trash2 as Trash, CircleCheck, CircleAlert, CircleX, Info, RefreshCw, CirclePause, Archive, Download, Mail, Printer, Plus, Tag, Check, Minus, MapPin, Phone, CalendarDays, MessageCircle, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { SubTitle, DoDont, Callout, DataTable } from "./Guidance";
import { CodeBlock } from "./SectionBlock";
import { TabelaMestre, CelulaCopiavel, type ColunaDaTabelaMestre, type TextosDaTabelaMestre } from "../../ui/tabela-mestre";
import { DetalhesDaLinha } from "../../ui/tabela-adaptavel";
import { BalaoDeAcoesEmLote } from "../../ui/balao-de-acoes-em-lote";
import { Progress } from "../../ui/progress";
import { ChipDeEstado } from "../../ui/chip-de-estado";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Alert, AlertTitle, AlertDescription } from "../../ui/alert";
import { Nota } from "../../ui/nota";
import { Switch } from "../../ui/switch";
import { Label } from "../../ui/label";
import { SegmentedControl } from "../../ui/segmented-control";
import { Campo } from "../../ui/campo";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { LinkVerTudo, Variacao } from "../../ui/painel-dados";

/*
 * Tabela mestre: a documentação (igual nos dois DS; no DS FindLook, o en de t() repete o português).
 * Dados todos fictícios e genéricos (pessoas e cidades de exemplo), sem regra de nenhum produto.
 */

type T = (en: string, pt: string) => string;
type Situacao = "ativo" | "pausado" | "arquivado";
export type RegistroDeExemplo = {
  id: string;
  nome: string;
  email: string;
  cidade: string;
  categoria: string;
  situacao: Situacao;
  valor: number;
  cadastro: string; // AAAA-MM-DD
  observacao: string;
  telefone: string;
  atualizado: string;
};

const NOMES = ["Ana", "Bruno", "Carla", "Daniel", "Elisa", "Fábio", "Gabriela", "Hugo", "Isabela", "João", "Karina", "Lucas", "Mariana", "Nelson", "Olívia", "Paulo"];
const SOBRENOMES = ["Ribeiro", "Costa", "Almeida", "Duarte", "Ferraz", "Gomes", "Lima", "Moreira", "Nunes", "Prado", "Queiroz", "Santos"];
const CIDADES = ["Curitiba", "São Paulo", "Porto Alegre", "Recife", "Belo Horizonte", "Florianópolis"];
const CATEGORIAS = ["Consultoria", "Educação", "Varejo", "Tecnologia", "Serviços"];
const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** 48 registros fictícios, sempre os mesmos (sem sorteio), para a demonstração. */
export function registrosDeExemplo(): RegistroDeExemplo[] {
  return Array.from({ length: 48 }, (_, i) => {
    const nome = i === 4 ? "Associação dos Amigos do Jardim das Flores" : `${NOMES[i % NOMES.length]} ${SOBRENOMES[(i * 5) % SOBRENOMES.length]}`;
    const email = i === 4 ? "contato.associacao.jardim.das.flores@exemplo.com" : `${semAcento(nome).replace(" ", ".")}@exemplo.com`;
    const situacao: Situacao = i % 5 === 3 ? "pausado" : i % 7 === 6 ? "arquivado" : "ativo";
    const mes = ((i * 7) % 11) + 1, dia = ((i * 13) % 27) + 1;
    return {
      id: `r${i + 1}`,
      nome,
      email,
      cidade: CIDADES[(i * 3) % CIDADES.length]!,
      categoria: CATEGORIAS[(i * 2) % CATEGORIAS.length]!,
      situacao,
      valor: (((i * 37) % 90) + 10) * 25,
      cadastro: `2026-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`,
      observacao: i % 3 === 0 ? "Pediu retorno por e-mail na próxima semana, depois das 14h, para combinar os próximos passos." : "Sem observações.",
      telefone: `(00) 9${String(1000 + i * 37).padStart(4, "0")}-${String(2000 + i * 53).slice(-4)}`,
      atualizado: `${String(((i * 5) % 27) + 1).padStart(2, "0")}/11/2026 às ${String(8 + (i % 10)).padStart(2, "0")}h${String((i * 7) % 60).padStart(2, "0")}`,
    };
  });
}

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const data = (iso: string) => iso.split("-").reverse().join("/");

function rotuloDaSituacao(s: Situacao, t: T) {
  return s === "ativo" ? t("Active", "Ativo") : s === "pausado" ? t("Paused", "Pausado") : t("Archived", "Arquivado");
}
function ChipDaSituacao({ s, t }: { s: Situacao; t: T }) {
  const tom = s === "ativo" ? "sucesso" : s === "pausado" ? "aviso" : "neutro";
  const icone = s === "ativo" ? <CircleCheck /> : s === "pausado" ? <CirclePause /> : <Archive />;
  return <ChipDeEstado tom={tom} icone={icone}>{rotuloDaSituacao(s, t)}</ChipDeEstado>;
}

function colunasDeExemplo(t: T): ColunaDaTabelaMestre<RegistroDeExemplo>[] {
  return [
    { id: "nome", titulo: t("Name", "Nome"), principal: true, celula: (r) => r.nome, largura: 150, ordenavel: true, valorParaOrdenar: (r) => r.nome },
    { id: "email", titulo: t("E-mail", "E-mail"), celula: (r) => <span className="font-normal text-muted-foreground"><CelulaCopiavel valor={r.email} rotulo={t("Copy e-mail", "Copiar e-mail")} copiado={t("E-mail copied", "E-mail copiado")} /></span>, valorParaOrdenar: (r) => r.email, truncar: false, prioridade: 3, largura: 180, larguraMaxima: 280 },
    { id: "cidade", titulo: t("City", "Cidade"), celula: (r) => r.cidade, truncar: true, prioridade: 5, largura: 128, larguraMaxima: 180, ordenavel: true, valorParaOrdenar: (r) => r.cidade },
    { id: "categoria", titulo: t("Category", "Categoria"), celula: (r) => <span className="ds-etiqueta-tema">{r.categoria}</span>, prioridade: 6, largura: 140, larguraMaxima: 170 },
    { id: "situacao", titulo: t("Status", "Situação"), celula: (r) => <ChipDaSituacao s={r.situacao} t={t} />, prioridade: 1, largura: 150, larguraMaxima: 170 },
    { id: "valor", titulo: t("Amount", "Valor"), celula: (r) => <span className="tabular-nums">{moeda(r.valor)}</span>, alinhar: "fim", prioridade: 2, largura: 120, larguraMaxima: 140, ordenavel: true, valorParaOrdenar: (r) => r.valor },
    { id: "cadastro", titulo: t("Added", "Cadastro"), celula: (r) => <span className="tabular-nums text-muted-foreground">{data(r.cadastro)}</span>, prioridade: 4, largura: 120, larguraMaxima: 130, ordenavel: true, valorParaOrdenar: (r) => r.cadastro },
  ];
}

/** As ordens do botão Ordenar do celular, com rótulos claros. */
function ordensDeExemplo(t: T) {
  return [
    { id: "nome-asc", rotulo: t("Name (A to Z)", "Nome (A a Z)"), ordem: { coluna: "nome", direcao: "asc" as const } },
    { id: "nome-desc", rotulo: t("Name (Z to A)", "Nome (Z a A)"), ordem: { coluna: "nome", direcao: "desc" as const } },
    { id: "valor-desc", rotulo: t("Amount (highest first)", "Valor (maior primeiro)"), ordem: { coluna: "valor", direcao: "desc" as const } },
    { id: "valor-asc", rotulo: t("Amount (lowest first)", "Valor (menor primeiro)"), ordem: { coluna: "valor", direcao: "asc" as const } },
    { id: "cadastro-desc", rotulo: t("Added (newest first)", "Cadastro (mais recente)"), ordem: { coluna: "cadastro", direcao: "desc" as const } },
    { id: "cadastro-asc", rotulo: t("Added (oldest first)", "Cadastro (mais antigo)"), ordem: { coluna: "cadastro", direcao: "asc" as const } },
  ];
}

function abasDeExemplo(t: T) {
  return [
    { valor: "todos", rotulo: t("All", "Todos") },
    { valor: "ativo", rotulo: t("Active", "Ativos"), filtro: (r: RegistroDeExemplo) => r.situacao === "ativo" },
    { valor: "pausado", rotulo: t("Paused", "Pausados"), filtro: (r: RegistroDeExemplo) => r.situacao === "pausado" },
    { valor: "arquivado", rotulo: t("Archived", "Arquivados"), filtro: (r: RegistroDeExemplo) => r.situacao === "arquivado" },
  ];
}

function filtrosDeExemplo(t: T) {
  return [
    { id: "cidade", rotulo: t("City", "Cidade"), opcoes: CIDADES.map((c) => ({ valor: c, rotulo: c })), valorDe: (r: RegistroDeExemplo) => r.cidade },
    { id: "categoria", rotulo: t("Category", "Categoria"), opcoes: CATEGORIAS.map((c) => ({ valor: c, rotulo: c })), valorDe: (r: RegistroDeExemplo) => r.categoria },
  ];
}

/** Textos da tabela no idioma da página (o componente já vem em português). */
function textosDaDemo(t: T): Partial<TextosDaTabelaMestre> {
  const n = (x: number) => x.toLocaleString("pt-BR");
  return {
    buscar: t("Search", "Buscar"),
    filtros: t("Filters", "Filtros"),
    filtrosAtivos: t("Applied filters", "Filtros aplicados"),
    colunas: t("Columns", "Colunas"),
    colunasQueAparecem: t("Columns shown", "Colunas que aparecem"),
    mostrarTodasAsColunas: t("Show all", "Mostrar todas"),
    limparFiltros: t("Clear filters", "Limpar filtros"),
    tirarFiltro: t("Remove filter", "Tirar o filtro"),
    porPagina: t("Per page", "Por página"),
    paginacao: t("Table pages", "Páginas da tabela"),
    pagina: t("Page", "Página"),
    acoesDe: t("Actions for", "Ações de"),
    editar: t("Edit", "Editar"),
    excluir: t("Delete", "Excluir"),
    salvar: t("Save changes", "Salvar alterações"),
    alteracoesSalvas: t("Changes saved.", "Alterações salvas."),
    desfazer: t("Undo", "Desfazer"),
    cancelar: t("Cancel", "Cancelar"),
    confirmarExclusao: (q, nome, _s, p) => (q === 1 ? t(`Delete "${nome}"?`, `Excluir "${nome}"?`) : t(`Delete ${n(q)} ${p}?`, `Excluir ${n(q)} ${p}?`)),
    explicacaoDaExclusao: t("Right after deleting, you can still undo it from the notice on screen.", "Logo depois de excluir, você ainda pode desfazer pelo aviso que aparece na tela."),
    excluidos: (q, nome, _s, p) => (q === 1 ? t(`"${nome}" was deleted.`, `"${nome}" foi excluído.`) : t(`${n(q)} ${p} deleted.`, `${n(q)} ${p} excluídos.`)),
    restaurados: (q, s, p) => (q === 1 ? t(`The ${s} is back in the table.`, `O ${s} voltou para a tabela.`) : t(`The ${n(q)} ${p} are back in the table.`, `Os ${n(q)} ${p} voltaram para a tabela.`)),
    contagem: (m, tot, f, s, p) => (f ? t(`${n(m)} of ${n(tot)} ${tot === 1 ? s : p}`, `${n(m)} de ${n(tot)} ${tot === 1 ? s : p}`) : `${n(tot)} ${tot === 1 ? s : p}`),
    intervalo: (i, f, tot) => (tot === 0 ? "0" : t(`${n(i)}–${n(f)} of ${n(tot)}`, `${n(i)}–${n(f)} de ${n(tot)}`)),
    selecionarTodosOs: (q, p) => t(`Select all ${n(q)} ${p}`, `Selecionar os ${n(q)} ${p}`),
    carregando: t("Loading records…", "Carregando os registros…"),
    semResultadoTitulo: t("No records found", "Nenhum registro encontrado"),
    semResultadoTexto: t("Try another word or remove a filter.", "Tente outra palavra na busca ou tire algum filtro."),
    vazioTitulo: t("No records yet", "Ainda não há registros"),
    vazioTexto: t("When there are, they show up here.", "Quando houver, eles aparecem aqui."),
    selecionarTodas: t("Select all on this page", "Selecionar todas desta página"),
    selecionar: t("Select", "Selecionar"),
    verDetalhes: t("Show details", "Ver detalhes"),
    esconderDetalhes: t("Hide details", "Esconder detalhes"),
    detalhes: t("Details", "Detalhes"),
    foraDaTela: t("Left out at this width:", "Nesta largura ficam de fora:"),
    limparSelecao: t("Clear selection", "Limpar seleção"),
    acoesEmLote: t("Actions for the selected", "Ações para os selecionados"),
    linhasDe: t("Rows of", "Linhas de"),
    ordenar: t("Sort", "Ordenar"),
    ordenarPor: t("Sort by", "Ordenar por"),
    carregandoMais: t("loading more…", "carregando mais…"),
    crescente: t("ascending", "crescente"),
    decrescente: t("descending", "decrescente"),
  };
}

/** Ícone de cada informação nos detalhes (o mesmo ícone sempre para a mesma informação). */
const ICONES: Record<string, React.ReactNode> = { cidade: <MapPin />, categoria: <Tag />, cadastro: <CalendarDays />, email: <Mail />, valor: <Wallet />, situacao: <CircleCheck /> };

/** Detalhes da linha aberta: só o que não está na linha (as colunas que ficaram de fora e informações a mais). */
function Detalhes({ r, t, ocultas }: { r: RegistroDeExemplo; t: T; ocultas: ColunaDaTabelaMestre<RegistroDeExemplo>[] }) {
  return (
    <DetalhesDaLinha
      variante="blocos"
      itens={[
        ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(r), icone: ICONES[c.id] })),
        { rotulo: t("Phone", "Telefone"), valor: <span className="tabular-nums">{r.telefone}</span>, icone: <Phone /> },
        { rotulo: t("Updated", "Atualizado em"), valor: <span className="tabular-nums">{r.atualizado}</span>, icone: <CalendarDays /> },
        { rotulo: t("Note", "Observação"), valor: r.observacao, icone: <MessageCircle /> },
      ]}
    />
  );
}

function FormularioDeEdicao({ rascunho, mudar, erros, t }: { rascunho: RegistroDeExemplo; mudar: (p: Partial<RegistroDeExemplo>) => void; erros: Record<string, string>; t: T }) {
  return (
    <>
      <Campo rotulo={t("Name", "Nome")} obrigatorio value={rascunho.nome} onChange={(e) => mudar({ nome: e.target.value })} erro={erros.nome} />
      <Campo rotulo={t("E-mail", "E-mail")} type="email" value={rascunho.email} onChange={(e) => mudar({ email: e.target.value })} erro={erros.email} />
      <Campo rotulo={t("City", "Cidade")}>
        {(p) => (
          <Select value={rascunho.cidade} onValueChange={(v) => mudar({ cidade: v })}>
            <SelectTrigger {...p}><SelectValue /></SelectTrigger>
            <SelectContent>{CIDADES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        )}
      </Campo>
      <Campo rotulo={t("Status", "Situação")}>
        {(p) => (
          <Select value={rascunho.situacao} onValueChange={(v) => mudar({ situacao: v as Situacao })}>
            <SelectTrigger {...p}><SelectValue /></SelectTrigger>
            <SelectContent>{(["ativo", "pausado", "arquivado"] as Situacao[]).map((s) => <SelectItem key={s} value={s}>{rotuloDaSituacao(s, t)}</SelectItem>)}</SelectContent>
          </Select>
        )}
      </Campo>
    </>
  );
}

/** Os registros da demonstração, com excluir, desfazer e editar de verdade (só na memória da página). */
function useRegistros() {
  const [registros, setRegistros] = React.useState(registrosDeExemplo);
  const excluir = (alvo: RegistroDeExemplo[]) => setRegistros((rs) => rs.filter((r) => !alvo.some((a) => a.id === r.id)));
  const desfazer = (alvo: RegistroDeExemplo[]) => setRegistros((rs) => {
    const ordem = registrosDeExemplo().map((r) => r.id);
    return [...rs, ...alvo].sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id));
  });
  const salvar = (r: RegistroDeExemplo) => new Promise<void>((ok) => window.setTimeout(() => { setRegistros((rs) => rs.map((x) => (x.id === r.id ? r : x))); ok(); }, 600));
  const arquivar = (alvo: RegistroDeExemplo[]) => setRegistros((rs) => rs.map((r) => (alvo.some((a) => a.id === r.id) ? { ...r, situacao: "arquivado" } : r)));
  const mudarSituacao = (alvo: RegistroDeExemplo[], s: Situacao) => setRegistros((rs) => rs.map((r) => (alvo.some((a) => a.id === r.id) ? { ...r, situacao: s } : r)));
  return { registros, excluir, desfazer, salvar, arquivar, mudarSituacao };
}

type Recursos = {
  titulo: boolean; abas: boolean; busca: boolean; filtros: boolean; colunas: boolean; selecao: boolean;
  editarExcluir: boolean; somenteLeitura: boolean; porPagina: boolean; paginacao: boolean; compacta: boolean; filtrosPainel: boolean;
};

function Interruptor({ id, rotulo, ligado, onChange }: { id: string; rotulo: string; ligado: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3">
      <Label htmlFor={id} className="font-normal text-foreground">{rotulo}</Label>
      <Switch id={id} checked={ligado} onCheckedChange={onChange} />
    </div>
  );
}

/** Uma escolha da demonstração: o título em cima e o Controle segmentado na largura toda. */
function Escolha({ id, titulo, valor, onChange, opcoes }: { id: string; titulo: string; valor: string; onChange: (v: string) => void; opcoes: { value: string; label: string }[] }) {
  return (
    <div className="space-y-2">
      <p className="m-0 text-body-sm font-semibold text-foreground" id={id}>{titulo}</p>
      <SegmentedControl aria-labelledby={id} value={valor} onValueChange={onChange} fullWidth options={opcoes} />
    </div>
  );
}

const abrirPagina = (t: T) => (x: RegistroDeExemplo) => toast(t(`Here the item page of "${x.nome}" would open.`, `Aqui abriria a página de "${x.nome}".`));

function DemoInterativa() {
  const { t } = useI18n();
  const { registros, excluir, desfazer, salvar, arquivar, mudarSituacao } = useRegistros();
  const [r, setR] = React.useState<Recursos>({
    titulo: true, abas: true, busca: true, filtros: true, colunas: true, selecao: true,
    editarExcluir: true, somenteLeitura: false, porPagina: true, paginacao: true, compacta: false, filtrosPainel: false,
  });
  const [estado, setEstado] = React.useState("dados");
  const [largura, setLargura] = React.useState("toda");
  const [toque, setToque] = React.useState("expandir");
  const liga = (k: keyof Recursos) => (v: boolean) => setR((x) => ({ ...x, [k]: v }));
  const itens: [keyof Recursos, string][] = [
    ["titulo", t("Title and main action", "Título e ação principal")],
    ["abas", t("Tabs (search and filters inside)", "Abas (busca e filtros dentro)")],
    ["busca", t("Search", "Busca")],
    ["filtros", t("Filters", "Filtros")],
    ["filtrosPainel", t("Filters in the side panel", "Filtros no painel lateral")],
    ["colunas", t("Choose columns", "Escolher colunas")],
    ["selecao", t("Selection and bulk actions", "Seleção e ações em lote")],
    ["editarExcluir", t("Edit and delete on the row", "Editar e excluir na linha")],
    ["somenteLeitura", t("Read-only, buttons in the footer", "Somente leitura, botões no rodapé")],
    ["porPagina", t("Per page", "Por página")],
    ["paginacao", t("Pagination", "Paginação")],
    ["compacta", t("Compact density", "Densidade compacta")],
  ];
  const linhas = estado === "vazio" ? [] : registros;
  return (
    <div className="space-y-6">
      <ShowcaseCard rotulo={t("Turn each part on and off", "Ligue e desligue cada parte")}>
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" data-demo-controles>
          {itens.map(([k, rotulo]) => <Interruptor key={k} id={`tm-${k}`} rotulo={rotulo} ligado={r[k]} onChange={liga(k)} />)}
        </div>
        <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
          <Escolha id="tm-toque" titulo={t("Tapping the row", "Ao tocar na linha")} valor={toque} onChange={setToque}
            opcoes={[{ value: "expandir", label: t("Opens details", "Abre os detalhes") }, { value: "abrir", label: t("Goes to the page", "Vai para a página") }]} />
          <Escolha id="tm-estado" titulo={t("State", "Estado")} valor={estado} onChange={setEstado}
            opcoes={[{ value: "dados", label: t("Data", "Dados") }, { value: "carregando", label: t("Loading", "Carregando") }, { value: "vazio", label: t("Empty", "Vazio") }]} />
          <Escolha id="tm-largura" titulo={t("Table width", "Largura da tabela")} valor={largura} onChange={setLargura}
            opcoes={[{ value: "390", label: t("Phone", "Celular") }, { value: "768", label: "Tablet" }, { value: "toda", label: t("Full", "Toda") }]} />
        </div>
      </ShowcaseCard>

      <div className="mx-auto w-full transition-[max-width] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none" style={{ maxWidth: largura === "toda" ? "100%" : Number(largura) }} data-demo-tabela>
        <TabelaMestre<RegistroDeExemplo>
          key={`${r.somenteLeitura}-${r.paginacao}-${toque}`}
          linhas={linhas}
          colunas={colunasDeExemplo(t)}
          ordemInicial={{ coluna: "nome", direcao: "asc" }}
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.nome}
          item={{ singular: t("record", "registro"), plural: t("records", "registros") }}
          titulo={r.titulo ? t("Records", "Registros") : undefined}
          descricao={r.titulo ? t("Fictional data for the demo. Every action here is simulated.", "Dados fictícios para a demonstração. Toda ação aqui é simulada.") : undefined}
          acaoDoCabecalho={r.titulo && !r.somenteLeitura ? <Button size="sm"><Plus aria-hidden /> {t("New record", "Novo registro")}</Button> : undefined}
          legenda={t("Records (fictional data)", "Registros (dados fictícios)")}
          abas={r.abas ? abasDeExemplo(t) : undefined}
          buscarEm={r.busca ? (x) => `${x.nome} ${x.email} ${x.cidade}` : undefined}
          textoDaBusca={t("Name, e-mail or city", "Nome, e-mail ou cidade")}
          filtros={r.filtros ? filtrosDeExemplo(t) : undefined}
          filtrosEm={r.filtrosPainel ? "painel" : "menu"}
          aviso={(aba) => (aba === "arquivado" ? <Nota borda tipo="observacao">{t("Archived records stay out of the other tabs. To bring one back, select it and use Change status.", "Registros arquivados ficam fora das outras abas. Para trazer um de volta, selecione e use Mudar situação.")}</Nota> : null)}
          escolherColunas={r.colunas}
          selecionavel={r.selecao}
          acoesEmLote={[
            { rotulo: t("Send e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined },
            { rotulo: t("Archive", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: arquivar },
            { rotulo: t("Change status", "Mudar situação"), icone: <RefreshCw aria-hidden />, tituloDasOpcoes: t("Move to", "Mover para"), opcoes: (["ativo", "pausado", "arquivado"] as Situacao[]).map((s) => ({ valor: s, rotulo: rotuloDaSituacao(s, t) })), onEscolher: (alvo, v) => mudarSituacao(alvo, v as Situacao) },
          ]}
          edicao={r.editarExcluir ? {
            descricao: t("Changes show up in the table as soon as you save.", "As mudanças aparecem na tabela assim que você salva."),
            formulario: ({ rascunho, mudar, erros }) => <FormularioDeEdicao rascunho={rascunho} mudar={mudar} erros={erros} t={t} />,
            validar: (x) => {
              const e: Record<string, string> = {};
              if (!x.nome.trim()) e.nome = t("Enter the name.", "Escreva o nome.");
              if (!/^\S+@\S+\.\S+$/.test(x.email)) e.email = t("Enter an e-mail like name@example.com.", "Escreva um e-mail como nome@exemplo.com.");
              return e;
            },
            onSalvar: salvar,
          } : undefined}
          exclusao={r.editarExcluir ? { onExcluir: excluir, onDesfazer: desfazer } : undefined}
          expandir={toque === "expandir" ? (x, { ocultas }) => <Detalhes r={x} t={t} ocultas={ocultas} /> : undefined}
          abrirLinha={toque === "abrir" ? abrirPagina(t) : undefined}
          somenteLeitura={r.somenteLeitura}
          rodape={r.somenteLeitura
            ? <><Button variant="outline"><Printer aria-hidden /> {t("Print", "Imprimir")}</Button><Button><Download aria-hidden /> {t("Download spreadsheet", "Baixar planilha")}</Button></>
            : !r.paginacao ? <LinkVerTudo onClick={() => undefined}>{t("See all records", "Ver todos os registros")}</LinkVerTudo> : undefined}
          paginar={r.paginacao}
          porPagina={r.paginacao ? 10 : 5}
          opcoesPorPagina={r.porPagina ? [10, 25, 50] : []}
          carregando={estado === "carregando"}
          vazio={{ acao: !r.somenteLeitura ? <Button variant="outline"><Plus aria-hidden /> {t("New record", "Novo registro")}</Button> : undefined }}
          densidade={r.compacta ? "compacta" : "confortavel"}
          textos={textosDaDemo(t)}
          opcoesDeOrdem={ordensDeExemplo(t)}
        />
      </div>
    </div>
  );
}

/** O balão das ações em lote, sozinho: branco, sombra difusa, ações em links com divisórias. */
function BalaoSozinho() {
  const { t } = useI18n();
  return (
    <div className="rounded-xl border border-border bg-card px-4 pb-10 pt-6 sm:px-8" data-balao-sozinho>
      <BalaoDeAcoesEmLote
        selecionados={2}
        onLimpar={() => undefined}
        itemNoSingular={t("record", "registro")}
        itemNoPlural={t("records", "registros")}
        rotuloLimpar={t("Clear selection", "Limpar seleção")}
        rotuloDaRegiao={t("Example: bulk actions balloon", "Exemplo: balão das ações em lote")}
        acoes={[
          { rotulo: t("Send e-mail", "Enviar e-mail"), icone: <Mail aria-hidden /> },
          { rotulo: t("Archive", "Arquivar"), icone: <Archive aria-hidden /> },
          { rotulo: t("Delete", "Excluir"), icone: <Trash aria-hidden />, destrutiva: true },
        ]}
      />
    </div>
  );
}

/* ── Dados dos modelos ── */
type Resumo = { id: string; categoria: string; registros: number; valor: number; participacao: number; variacao: number };
function resumoPorCategoria(dados: RegistroDeExemplo[]): Resumo[] {
  const total = dados.reduce((a, r) => a + r.valor, 0);
  return CATEGORIAS.map((c, i) => {
    const doGrupo = dados.filter((r) => r.categoria === c);
    const valor = doGrupo.reduce((a, r) => a + r.valor, 0);
    return { id: c, categoria: c, registros: doGrupo.length, valor, participacao: total ? (valor / total) * 100 : 0, variacao: [12.4, -3.1, 6.8, 0.9, -8.2][i]! };
  });
}
type Recurso = { id: string; recurso: string; inclui: [boolean, boolean, boolean] };
function recursosDeExemplo(t: T): Recurso[] {
  return [
    [t("Public profile", "Perfil público"), true, true, true],
    [t("Unlimited records", "Registros sem limite"), true, true, true],
    [t("Spreadsheet import", "Importar planilha"), false, true, true],
    [t("Monthly reports", "Relatórios do mês"), false, true, true],
    [t("Shared access for a team", "Acesso para a equipe"), false, false, true],
  ].map(([recurso, a, b, c], i) => ({ id: `rc${i}`, recurso: recurso as string, inclui: [a, b, c] as [boolean, boolean, boolean] }));
}

function Inclui({ sim, t }: { sim: boolean; t: T }) {
  return sim
    ? <span className="inline-flex"><Check aria-hidden className="size-4 text-primary-text" strokeWidth={2.5} /><span className="sr-only">{t("Included", "Incluído")}</span></span>
    : <span className="inline-flex"><Minus aria-hidden className="size-4 text-muted-foreground" /><span className="sr-only">{t("Not included", "Não incluído")}</span></span>;
}

/** Os modelos que partem da tabela mestre: a mesma peça, com partes ligadas ou desligadas. */
function Derivadas() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t);
  const so = (...ids: string[]) => cols.filter((c) => ids.includes(c.id));
  const comuns = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("record", "registro"), plural: t("records", "registros") }, textos: textosDaDemo(t), nivel: 4 as const };
  const lista = useRegistros();
  const resumo = resumoPorCategoria(dados);
  const [novos, setNovos] = React.useState(0);
  const comNovos = React.useMemo(() => [...dados.slice(0, 4), ...Array.from({ length: novos }, (_, i) => ({ ...dados[10 + i]!, id: `novo${i}`, nome: t(`New record ${i + 1}`, `Registro novo ${i + 1}`) }))], [dados, novos, t]);
  const opcoes = [t("Essential", "Essencial"), t("Professional", "Profissional"), t("Team", "Equipe")];
  return (
    <div className="space-y-10">
      <div className="space-y-3" data-modelo="admin">
        <SubTitle>{t("1. Admin list: tabs, search, filters, bulk actions; tapping the row goes to the item page", "1. Lista administrativa: abas, busca, filtros, ações em lote; tocar na linha leva à página do item")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={lista.registros}
          colunas={so("nome", "email", "cidade", "situacao", "cadastro")}
          titulo={t("People", "Pessoas")}
          acaoDoCabecalho={<Button size="sm"><Plus aria-hidden /> {t("New", "Novo")}</Button>}
          abas={abasDeExemplo(t)}
          buscarEm={(x) => `${x.nome} ${x.cidade}`}
          textoDaBusca={t("Name or city", "Nome ou cidade")}
          filtros={filtrosDeExemplo(t).slice(0, 1)}
          selecionavel
          acoesEmLote={[{ rotulo: t("Archive", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: lista.arquivar }]}
          exclusao={{ onExcluir: lista.excluir, onDesfazer: lista.desfazer }}
          abrirLinha={abrirPagina(t)}
          porPagina={5}
          opcoesPorPagina={[5, 10, 25]}
        />
      </div>

      <div className="space-y-3" data-modelo="dados">
        <SubTitle>{t("2. Data view: numbers, share bar, trend and a total row", "2. Visualização de dados: números, barra de participação, tendência e linha de total")}</SubTitle>
        <TabelaMestre<Resumo>
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.categoria}
          item={{ singular: t("category", "categoria"), plural: t("categories", "categorias") }}
          textos={textosDaDemo(t)}
          nivel={4}
          linhas={resumo}
          titulo={t("Amount by category", "Valor por categoria")}
          mostrarTotal={false}
          descricao={t("Fictional data. The trend compares with the previous month.", "Dados fictícios. A tendência compara com o mês anterior.")}
          somenteLeitura
          paginar={false}
          porPagina={10}
          ordemInicial={{ coluna: "valor", direcao: "desc" }}
          colunas={[
            { id: "categoria", titulo: t("Category", "Categoria"), principal: true, celula: (x) => x.categoria, largura: 150, ordenavel: true },
            { id: "registros", titulo: t("Records", "Registros"), celula: (x) => <span className="tabular-nums">{x.registros}</span>, valorParaOrdenar: (x) => x.registros, alinhar: "fim", prioridade: 3, largura: 110, larguraMaxima: 130, ordenavel: true },
            { id: "participacao", titulo: t("Share", "Participação"), truncar: false, prioridade: 2, largura: 180, larguraMaxima: 260, valorParaOrdenar: (x) => x.participacao, ordenavel: true,
              celula: (x) => (
                <span className="flex items-center gap-3">
                  <Progress value={x.participacao} aria-label={t(`Share of ${x.categoria}`, `Participação de ${x.categoria}`)} className="h-2 flex-1" />
                  <span className="w-12 shrink-0 text-right tabular-nums text-foreground">{x.participacao.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span>
                </span>
              ) },
            { id: "valor", titulo: t("Amount", "Valor"), celula: (x) => <span className="tabular-nums">{moeda(x.valor)}</span>, valorParaOrdenar: (x) => x.valor, alinhar: "fim", prioridade: 1, largura: 130, larguraMaxima: 160, ordenavel: true },
            { id: "variacao", titulo: t("Trend", "Tendência"), celula: (x) => <Variacao valor={x.variacao} />, valorParaOrdenar: (x) => x.variacao, truncar: false, alinhar: "fim", prioridade: 4, largura: 120, larguraMaxima: 140, ordenavel: true },
          ]}
          linhaDeTotal={{
            rotulo: t("Total", "Total"),
            celulas: {
              registros: resumo.reduce((a, x) => a + x.registros, 0),
              participacao: <span className="block text-right tabular-nums">100%</span>,
              valor: moeda(resumo.reduce((a, x) => a + x.valor, 0)),
            },
          }}
        />
      </div>

      <div className="space-y-3" data-modelo="comparacao">
        <SubTitle>{t("3. Comparison: highlighted column and a button in the last row", "3. Comparação: coluna em destaque e botão na última linha")}</SubTitle>
        <TabelaMestre<Recurso>
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.recurso}
          item={{ singular: t("feature", "recurso"), plural: t("features", "recursos") }}
          textos={textosDaDemo(t)}
          nivel={4}
          linhas={recursosDeExemplo(t)}
          titulo={t("Compare the options", "Compare as opções")}
          descricao={t("Fictional options for the example.", "Opções fictícias para o exemplo.")}
          somenteLeitura
          mostrarTotal={false}
          paginar={false}
          porPagina={10}
          colunas={[
            { id: "recurso", titulo: t("Feature", "Recurso"), principal: true, celula: (x) => <span className="font-normal">{x.recurso}</span>, largura: 200 },
            ...opcoes.map((o, i) => ({ id: `o${i}`, titulo: o, celula: (x: Recurso) => <Inclui sim={x.inclui[i]!} t={t} />, truncar: false, alinhar: "centro" as const, destaque: i === 1, prioridade: 1, largura: 120, larguraMaxima: 180 })),
          ]}
          linhaDeTotal={{
            rotulo: "",
            celulas: Object.fromEntries(opcoes.map((o, i) => [`o${i}`, <span key={o} className="flex justify-center"><Button size="sm" variant={i === 1 ? "default" : "outline"} aria-label={t(`Choose ${o}`, `Escolher ${o}`)}>{t("Choose", "Escolher")}</Button></span>])),
          }}
        />
      </div>

      <div className="space-y-3" data-modelo="mais">
        <SubTitle>{t("4. Button in the last row: Show more", "4. Botão na última linha: Mostrar mais")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados}
          colunas={so("nome", "cidade", "situacao")}
          titulo={t("Activity", "Atividade")}
          paginar="mais"
          porPagina={5}
          somenteLeitura
        />
      </div>

      <div className="space-y-3" data-modelo="adicionar">
        <SubTitle>{t("5. Button in the last row: Add", "5. Botão na última linha: Adicionar")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={comNovos}
          colunas={so("nome", "email", "situacao")}
          titulo={t("Team", "Equipe")}
          paginar={false}
          porPagina={20}
          exclusao={{ onExcluir: () => undefined }}
          ultimaLinha={<Button type="button" variant="ghost" size="sm" onClick={() => setNovos((n) => n + 1)}><Plus aria-hidden /> {t("Add record", "Adicionar registro")}</Button>}
        />
      </div>

      <div className="space-y-3" data-modelo="relatorio">
        <SubTitle>{t("6. Read-only report with footer buttons", "6. Relatório somente leitura, com botões no rodapé")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados.slice(0, 6)}
          colunas={so("nome", "categoria", "valor")}
          titulo={t("Summary for the month", "Resumo do mês")}
          descricao={t("Highest amounts first.", "Maiores valores primeiro.")}
          ordemInicial={{ coluna: "valor", direcao: "desc" }}
          somenteLeitura
          paginar={false}
          porPagina={6}
          rodape={<><Button variant="outline"><Printer aria-hidden /> {t("Print", "Imprimir")}</Button><Button><Download aria-hidden /> {t("Download", "Baixar")}</Button></>}
        />
      </div>

      <div className="space-y-3" data-modelo="previa">
        <SubTitle>{t("7. Preview in a panel: first rows and See all", "7. Prévia no painel: primeiras linhas e Ver todos")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados}
          colunas={so("nome", "situacao")}
          titulo={t("Latest records", "Últimos registros")}
          paginar={false}
          porPagina={4}
          somenteLeitura
          rodape={<LinkVerTudo onClick={() => undefined}>{t("See all", "Ver todos")}</LinkVerTudo>}
        />
      </div>

      <div className="space-y-3" data-modelo="acordeao">
        <SubTitle>{t("8. Rows that open (tapping the row opens the details)", "8. Linhas que abrem (tocar na linha abre os detalhes)")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados.slice(0, 12)}
          colunas={so("nome", "situacao")}
          titulo={t("Requests", "Solicitações")}
          expandir={(x, { ocultas }) => <Detalhes r={x} t={t} ocultas={ocultas} />}
          somenteLeitura
          porPagina={4}
          opcoesPorPagina={[]}
          densidade="compacta"
        />
      </div>

      <div className="space-y-3" data-modelo="simples">
        <SubTitle>{t("9. Simple list: search and pages", "9. Lista simples: busca e páginas")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados}
          colunas={so("nome", "cidade")}
          titulo={t("Contacts", "Contatos")}
          buscarEm={(x) => `${x.nome} ${x.cidade}`}
          textoDaBusca={t("Name or city", "Nome ou cidade")}
          porPagina={5}
          opcoesPorPagina={[]}
        />
      </div>
    </div>
  );
}

/* ── Listas longas: os dois modelos do balão das ações (e o carregamento infinito) ── */
function ListasLongas() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t);
  const so = (...ids: string[]) => cols.filter((c) => ids.includes(c.id));
  const comuns = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("record", "registro"), plural: t("records", "registros") }, textos: textosDaDemo(t), nivel: 4 as const };
  return (
    <div className="space-y-12" data-listas-longas>
      <div className="space-y-4" data-modelo="lista-longa-a">
        <SubTitle>{t("A. The page scrolls and the balloon follows", "A. A página rola e o balão acompanha")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("Select a few rows and scroll the page: the balloon stays at the top of the screen while the table is in view.", "Selecione algumas linhas e role a página: o balão fica no alto da tela enquanto a tabela está à vista.")}</p>
        <TabelaMestre<RegistroDeExemplo> {...comuns} linhas={dados} colunas={so("nome", "email", "situacao", "valor")} titulo={t("Long list", "Lista longa")} selecionavel
          acoesEmLote={[{ rotulo: t("Send e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined }, { rotulo: t("Archive", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: () => undefined }]}
          exclusao={{ onExcluir: () => undefined }} porPagina={25} opcoesPorPagina={[]} balaoDasAcoes="acompanha" distanciaDoTopo={136} />
      </div>

      <div className="space-y-4" data-modelo="lista-longa-b">
        <SubTitle>{t("B. The table scrolls on its own, with the column titles fixed", "B. A tabela rola sozinha, com os títulos das colunas fixos")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("The rows scroll inside the table (limited height); the balloon and the column titles stay still above them.", "As linhas rolam dentro da tabela (altura limitada); o balão e os títulos das colunas ficam parados acima delas.")}</p>
        <TabelaMestre<RegistroDeExemplo> {...comuns} linhas={dados} colunas={so("nome", "email", "situacao", "valor")} titulo={t("Table with its own scroll", "Tabela com rolagem própria")} selecionavel
          acoesEmLote={[{ rotulo: t("Send e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined }, { rotulo: t("Archive", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: () => undefined }]}
          exclusao={{ onExcluir: () => undefined }} paginar={false} porPagina={48} alturaMaxima={420} />
      </div>
      <div className="space-y-4" data-modelo="lista-longa-c">
        <SubTitle>{t("C. Infinite loading (model B with rows that keep coming)", "C. Carregamento infinito (o modelo B com linhas que continuam chegando)")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("When the last row comes into view, the next ones come in by themselves; the column titles stay fixed at the top of the table.", "Quando a última linha aparece, as próximas entram sozinhas; os títulos das colunas ficam fixos no alto da tabela.")}</p>
        <TabelaMestre<RegistroDeExemplo> {...comuns} linhas={dados} colunas={so("nome", "email", "situacao", "valor")} titulo={t("Infinite loading", "Carregamento infinito")} selecionavel
          acoesEmLote={[{ rotulo: t("Archive", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: () => undefined }]}
          paginar="infinito" porPagina={10} alturaMaxima={420} />
      </div>
    </div>
  );
}

/* ── Ligar e desligar cada parte (todas as tabelas usam a mestre: só deixam de ter certas partes) ── */
function LigarEDesligar() {
  const { t } = useI18n();
  const linha = (parte: string, liga: string, desliga: string) => [parte, <code key="l" className="text-body-sm">{liga}</code>, <code key="d" className="text-body-sm">{desliga}</code>];
  return (
    <div className="space-y-6" data-ligar-desligar>
      <Nota tipo="observacao" rotulo={t("Optional parts", "Partes opcionais")}>{t("Every part of the master table is optional. A table may or may not have a title, tabs, search, filters, checkboxes, rows that open, row actions, pages or footer buttons: it turns on only what it needs, and everything else follows the same design.", "Toda parte da tabela mestre é opcional. Uma tabela pode ou não ter título, abas, busca, filtros, caixas de seleção, linhas que abrem, ações na linha, páginas ou botões no rodapé: ela liga só o que precisa, e o resto segue o mesmo desenho.")}</Nota>
      <DataTable
        head={[t("Part", "Parte"), t("To turn on", "Para ligar"), t("To turn off", "Para desligar")]}
        rows={[
          linha(t("Title and description", "Título e descrição"), 'titulo="…" descricao="…"', t("leave out", "não passar")),
          linha(t("Button at the top right", "Botão no canto superior direito"), "acaoDoCabecalho={<Button …/>}", t("leave out", "não passar")),
          linha(t("Tabs", "Abas"), "abas={[…]}", t("leave out", "não passar")),
          linha(t("Search", "Busca"), "buscarEm={…}", t("leave out", "não passar")),
          linha(t("Filters", "Filtros"), "filtros={[…]}", t("leave out", "não passar")),
          linha(t("Columns menu", "Menu Colunas"), "escolherColunas", t("leave out (off by default)", "não passar (desligado por padrão)")),
          linha(t("Total of records", "Total de registros"), t("on by default", "ligado por padrão"), "mostrarTotal={false}"),
          linha(t("Checkboxes and bulk actions", "Caixas de seleção e ações em lote"), "selecionavel acoesEmLote={[…]}", t("leave out", "não passar")),
          linha(t("Edit and delete on the row", "Editar e excluir na linha"), "edicao={…} exclusao={…}", t("leave out, or somenteLeitura", "não passar, ou somenteLeitura")),
          linha(t("Row that opens / goes to a page", "Linha que abre / leva a uma página"), "expandir={…} | abrirLinha={…}", t("leave out", "não passar")),
          linha(t("Pages and per page", "Páginas e por página"), t("on by default", "ligado por padrão"), 'paginar={false} | paginar="mais" | paginar="infinito" | opcoesPorPagina={[]}'),
          linha(t("Rows scrolling inside the table", "Linhas rolando dentro da tabela"), "alturaMaxima={420}", t("leave out", "não passar")),
          linha(t("Balloon following the page scroll", "Balão acompanhando a rolagem da página"), 'balaoDasAcoes="acompanha"', t("leave out", "não passar")),
          linha(t("Total row / button in the last row", "Linha de total / botão na última linha"), "linhaDeTotal={…} ultimaLinha={…}", t("leave out", "não passar")),
          linha(t("Footer buttons", "Botões no rodapé"), "rodape={…}", t("leave out", "não passar")),
          linha(t("Sort on phones", "Ordenar no celular"), t("columns with ordenavel (or opcoesDeOrdem)", "colunas com ordenavel (ou opcoesDeOrdem)"), t("no column with ordenavel", "nenhuma coluna com ordenavel")),
          linha(t("Filters in the side panel", "Filtros no painel lateral"), 'filtrosEm="painel"', t("leave out (menu)", "não passar (menu)")),
          linha(t("Notice inside the table", "Aviso dentro da tabela"), "aviso={…} | aviso={(aba) => …}", t("leave out", "não passar")),
          linha(t("Bulk action with options", "Ação em lote com opções"), "acoesEmLote={[{ opcoes, onEscolher }]}", t("onAcionar (one tap)", "onAcionar (um toque)")),
          linha(t("Current row", "Linha atual"), "linhaAtual={chave}", t("leave out", "não passar")),
          linha(t("Pieces of information in view on phones", "Informações à vista no celular"), t("1 by default (only the main one)", "1 por padrão (só a principal)"), "camposNoCelular={2}"),
        ]}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 space-y-2">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("Read-only, no checkbox, no button", "Só leitura, sem caixa e sem botão")}</p>
          <CodeBlock>{`<TabelaMestre titulo="Resumo" linhas={…} colunas={…}
  somenteLeitura paginar={false} />`}</CodeBlock>
        </div>
        <div className="min-w-0 space-y-2">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("With pages", "Com paginação")}</p>
          <CodeBlock>{`<TabelaMestre titulo="Contatos" linhas={…} colunas={…}
  buscarEm={…} porPagina={10} opcoesPorPagina={[10, 25, 50]} />`}</CodeBlock>
        </div>
        <div className="min-w-0 space-y-2">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("With its own scroll", "Com rolagem própria")}</p>
          <CodeBlock>{`<TabelaMestre titulo="Registros" linhas={…} colunas={…}
  selecionavel acoesEmLote={[…]}
  alturaMaxima={420} paginar="infinito" porPagina={20} />`}</CodeBlock>
        </div>
      </div>
      <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("Every table uses the master table and only leaves out what it does not need. When a table needs a part the master table does not have, the part is created in the master table first.", "Toda tabela usa a tabela mestre e só deixa de ter o que não precisa. Quando uma tabela precisar de uma parte que a mestre não tem, a parte é criada primeiro na tabela mestre.")}</p>
    </div>
  );
}

/* ── Cenários em estudo (para decisão; não são o padrão) ── */
/** Responsividade: como a tabela fica no celular (cada registro em sanfona e o botão Ordenar). */
function Responsividade() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t).filter((c) => ["nome", "situacao", "valor"].includes(c.id));
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_390px]" data-responsividade>
      <ul className="m-0 list-none space-y-2 p-0 text-body-sm text-muted-foreground">
        <li>• {t("On phones, each row becomes a record in an accordion: the first line shows the arrow on the left, the main piece of information (the name) and the three-dot menu on the right.", "No celular, cada linha vira um registro em sanfona: a primeira linha mostra a seta à esquerda, o dado principal (o nome) e o menu de três pontinhos à direita.")}</li>
        <li>• {t("Tapping the arrow (or the row) opens the whole record right below, with the other pieces of information as label and value, on the same ruler, with no card around it; the arrow turns. Tapping again closes it.", "Tocar na seta (ou na linha) abre o registro completo logo abaixo, com as outras informações em rótulo e valor, na mesma régua, sem card em volta; a seta gira. Tocar de novo fecha.")}</li>
        <li>• {t("Column widths follow the content, on computers and phones: no column keeps blank space while another cuts its text. Column titles never wrap.", "A largura das colunas segue o conteúdo, no computador e no celular: nenhuma coluna fica com espaço em branco sobrando enquanto outra corta o texto. O título da coluna nunca quebra de linha.")}</li>
        <li>• {t("The arrow is the same as on computers and sits in the same place, to the left of the name: in the brand color, pointing down, turning when the record opens.", "A seta é a mesma do computador e fica no mesmo lugar, à esquerda do nome: na cor da marca, aponta para baixo e gira quando o registro abre.")}</li>
        <li>• {t("On computers, the opened row stays as it is: the details in a card with the brand bar, right below the row.", "No computador, a linha aberta continua como está: os detalhes num card com a barra da marca, logo abaixo da linha.")}</li>
        <li>• {t("The tabs slide sideways like a carousel when they do not fit: they never wrap, the faded edge shows there are more and the chosen tab is always in view.", "As abas deslizam para o lado como um carrossel quando não cabem: nunca quebram de linha, o canto esmaecido mostra que há mais e a aba escolhida fica sempre à vista.")}</li>
        <li>• {t("Filters, Columns and Sort are DS link buttons, separated by thin vertical dividers, on computers and phones.", "Filtros, Colunas e Ordenar são botões link do DS, separados por divisórias verticais finas, no computador e no celular.")}</li>
        <li>• {t("The vertical three dots of each record are always on the first line of the record, in the right corner (on phones, on the name line, on the right). They open the actions window of the DS (the same as the three dots of the page header), with the record name as the title: centred on the computer and tablet, a sheet rising from the foot of the screen on the phone.", "Os 3 pontinhos na vertical de cada registro ficam sempre na primeira linha do registro, no canto direito (no celular, na linha do nome, à direita). Eles abrem a janela de ações do DS (a mesma dos três pontinhos do cabeçalho da página), com o nome do registro no título: centralizada no computador e no tablet, folha que sobe do pé da tela no celular.")}</li>
        <li>• {t("Sort opens the options sheet from the bottom of the screen, with the current order marked; choosing sorts and closes it.", "Ordenar abre a folha de opções que sobe da base da tela, com a ordem atual marcada; escolher ordena e fecha.")}</li>
        <li>• {t("The card with a side bar with the bar on top on phones applies to standalone cards (such as notices), not to the table.", "O card com barra lateral, com a barra no topo no celular, vale para os cards soltos (como os avisos), não para a tabela.")}</li>
        <li>• {t("Movement: the accordion opens and closes with the DS height animation; with reduced motion, it appears without sliding.", "Movimento: a sanfona abre e fecha com a animação de altura do DS; com menos movimento, aparece sem deslizar.")}</li>
      </ul>
      <div className="mx-auto w-full max-w-[390px]" data-demo-celular-sanfona>
        <Rotulo>{t("Phone: tap a record to open it", "Celular: toque num registro para abrir")}</Rotulo>
        <TabelaMestre<RegistroDeExemplo>
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.nome}
          item={{ singular: t("record", "registro"), plural: t("records", "registros") }}
          textos={textosDaDemo(t)}
          nivel={4}
          linhas={dados}
          colunas={cols}
          titulo={t("Records on the phone", "Registros no celular")}
          opcoesDeOrdem={ordensDeExemplo(t).filter((o) => o.ordem.coluna !== "cadastro")}
          ordemInicial={{ coluna: "nome", direcao: "asc" }}
          paginar={false}
          porPagina={3}
          expandir={(x, { ocultas }) => (
            <DetalhesDaLinha
              variante="blocos"
              itens={[
                ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(x) })),
                { rotulo: t("E-mail", "E-mail"), valor: <CelulaCopiavel valor={x.email} rotulo={t("Copy e-mail", "Copiar e-mail")} copiado={t("E-mail copied", "E-mail copiado")} />, icone: <Mail /> },
                { rotulo: t("City", "Cidade"), valor: x.cidade, icone: <MapPin /> },
                { rotulo: t("Category", "Categoria"), valor: <span className="ds-etiqueta-tema">{x.categoria}</span>, icone: <Tag /> },
                { rotulo: t("Added", "Cadastro"), valor: <span className="tabular-nums">{data(x.cadastro)}</span>, icone: <CalendarDays /> },
              ]}
            />
          )}
          rodape={<LinkVerTudo onClick={() => undefined}>{t("See all", "Ver todos")}</LinkVerTudo>}
        />
      </div>
    </div>
  );
}

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="m-0 mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/** Avisos dentro da tabela: entre as abas e a busca, com respiro em cima e embaixo. Quatro cenários comuns. */
function AvisosNaTabela() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t).filter((c) => ["nome", "situacao", "valor"].includes(c.id));
  const base = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("record", "registro"), plural: t("records", "registros") }, textos: textosDaDemo(t), nivel: 4 as const, linhas: dados, colunas: cols, paginar: false as const, porPagina: 3, buscarEm: (x: RegistroDeExemplo) => x.nome, textoDaBusca: t("Name", "Nome") };
  const cenarios: { id: string; rotulo: string; titulo: string; aviso: React.ReactNode }[] = [
    { id: "explica", rotulo: t("Explains the tab", "Explica a aba"), titulo: t("Archived records", "Registros arquivados"), aviso: (
      <Nota borda tipo="observacao">{t("Archived records stay out of the other tabs. To bring one back, open its menu and choose Restore.", "Registros arquivados ficam fora das outras abas. Para trazer um de volta, abra o menu dele e escolha Restaurar.")}</Nota>
    ) },
    { id: "andamento", rotulo: t("Something in progress", "Algo em andamento"), titulo: t("Imported records", "Registros importados"), aviso: (
      <Alert variant="warning"><CircleAlert aria-hidden /><AlertTitle>{t("Import in progress: 120 of 480 records", "Importação em andamento: 120 de 480 registros")}</AlertTitle><AlertDescription>{t("The list fills in by itself; you can keep working.", "A lista se completa sozinha; você pode continuar trabalhando.")}</AlertDescription></Alert>
    ) },
    { id: "feito", rotulo: t("Something done", "Algo concluído"), titulo: t("November spreadsheet", "Planilha de novembro"), aviso: (
      <Alert variant="success"><CircleCheck aria-hidden /><AlertTitle>{t("Spreadsheet imported: 48 new records", "Planilha importada: 48 registros novos")}</AlertTitle><AlertDescription>{t("They are marked as New for 7 days.", "Eles ficam marcados como Novo por 7 dias.")}</AlertDescription></Alert>
    ) },
    { id: "erro", rotulo: t("Something went wrong", "Algo deu errado"), titulo: t("Today's records", "Registros de hoje"), aviso: (
      <Alert variant="error"><CircleX aria-hidden /><AlertTitle>{t("Could not update the list", "Não deu para atualizar a lista")}</AlertTitle><AlertDescription>{t("Check your connection; the records shown are from 10:42.", "Confira sua conexão; os registros mostrados são das 10h42.")}</AlertDescription></Alert>
    ) },
  ];
  return (
    <div className="grid gap-8" data-avisos-na-tabela>
      {cenarios.map((c) => (
        <div key={c.id} className="min-w-0" data-aviso={c.id}>
          <Rotulo>{c.rotulo}</Rotulo>
          <TabelaMestre<RegistroDeExemplo> {...base} titulo={c.titulo} abas={abasDeExemplo(t)} abaInicial={c.id === "explica" ? "arquivado" : undefined} aviso={c.aviso} />
        </div>
      ))}
    </div>
  );
}

type Membro = { id: string; nome: string; papel: string; email: string; acesso: string };
/** Linha atual: a linha que é "a sua" ou "a de agora" fica destacada, sem caixa marcada. Exemplo: a equipe, com você. */
function LinhaAtual() {
  const { t } = useI18n();
  const voce = "m2";
  const membros: Membro[] = [
    { id: "m1", nome: "Ana Ferraz", papel: t("Admin", "Administradora"), email: "ana.ferraz@exemplo.com", acesso: "02/12/2026" },
    { id: "m2", nome: "Bruno Gomes", papel: t("Editor", "Editor"), email: "bruno.gomes@exemplo.com", acesso: "02/12/2026" },
    { id: "m3", nome: "Carla Almeida", papel: t("Viewer", "Leitora"), email: "carla.almeida@exemplo.com", acesso: "28/11/2026" },
    { id: "m4", nome: "Diego Souza", papel: t("Editor", "Editor"), email: "diego.souza@exemplo.com", acesso: "25/11/2026" },
  ];
  const colunas: ColunaDaTabelaMestre<Membro>[] = [
    { id: "nome", titulo: t("Name", "Nome"), principal: true, largura: 180, truncar: false, celula: (m) => (
      // A etiqueta "Você" fica na mesma linha do nome (nunca entre duas informações que andam juntas).
      <span className="inline-flex min-w-0 max-w-full items-center gap-2"><span className="truncate">{m.nome}</span>{m.id === voce && <Badge variant="secondary" className="shrink-0">{t("You", "Você")}</Badge>}</span>
    ) },
    { id: "papel", titulo: t("Role", "Papel"), celula: (m) => m.papel, prioridade: 1, largura: 130 },
    { id: "email", titulo: t("E-mail", "E-mail"), celula: (m) => <span className="text-muted-foreground">{m.email}</span>, prioridade: 2, largura: 180 },
    { id: "acesso", titulo: t("Last access", "Último acesso"), celula: (m) => <span className="tabular-nums text-muted-foreground">{m.acesso}</span>, prioridade: 3, largura: 130 },
  ];
  return (
    <div className="grid items-start gap-8" data-linha-atual>
      <div className="min-w-0 space-y-3">
        <p className="max-w-3xl text-body-sm text-muted-foreground">{t(
          "When one row of the list is \"yours\" or \"the current one\" (you in the team list, the plan the account uses today, this month's invoice), it gets the light pink of the selected row, without a ticked box, and the cell says it in words (\"You\"). It is not a selection: nothing happens when the person taps elsewhere.",
          "Quando uma linha da lista é \"a sua\" ou \"a de agora\" (você na lista da equipe, o plano que a conta usa hoje, a fatura deste mês), ela fica no rosa claro do selecionado, sem caixa marcada, e a célula diz isso em palavras (\"Você\"). Não é uma seleção: nada muda quando a pessoa toca em outra linha.",
        )}</p>
        <TabelaMestre<Membro> chave={(m) => m.id} rotuloDaLinha={(m) => m.nome} item={{ singular: t("person", "pessoa"), plural: t("people", "pessoas"), feminino: true }} textos={textosDaDemo(t)} nivel={4}
          titulo={t("Project team", "Equipe do projeto")} linhas={membros} colunas={colunas} linhaAtual={voce} paginar={false} porPagina={4} />
      </div>
      <div className="mx-auto w-full max-w-[390px]">
        <Rotulo>{t("Phone", "Celular")}</Rotulo>
        <TabelaMestre<Membro> chave={(m) => m.id} rotuloDaLinha={(m) => m.nome} item={{ singular: t("person", "pessoa"), plural: t("people", "pessoas"), feminino: true }} textos={textosDaDemo(t)} nivel={4}
          titulo={t("Project team on the phone", "Equipe do projeto no celular")} linhas={membros} colunas={colunas} linhaAtual={voce} paginar={false} porPagina={4} />
      </div>
    </div>
  );
}

type Parceiro = { id: string; nome: string; area: string; senioridade: string; experiencia: string; disponibilidade: string };
type Ocorrencia = { id: string; titulo: string; explicacao: string; criterio: string; resultado: "positivo" | "negativo"; data: string };
/** Duas informações numa célula: com a tabela mestre, cada informação vira uma coluna ou vai para os detalhes. */
function DuasInformacoes() {
  const { t } = useI18n();
  const parceiros: Parceiro[] = [
    { id: "p1", nome: "Diego Souza", area: t("Research", "Pesquisa"), senioridade: t("Senior", "Sênior"), experiencia: t("6 to 10 years", "6 a 10 anos"), disponibilidade: t("Immediate, 10 to 20 h/week", "Imediata, 10 a 20 h/semana") },
    { id: "p2", nome: "Elisa Prado", area: t("UX writing", "Redação de UX"), senioridade: t("Mid-level", "Pleno"), experiencia: t("3 to 5 years", "3 a 5 anos"), disponibilidade: t("Part-time", "Parcial") },
    { id: "p3", nome: "Fábio Lima", area: t("Service design", "Design de serviços"), senioridade: t("Specialist", "Especialista"), experiencia: t("Over 20 years", "Mais de 20 anos"), disponibilidade: "—" },
  ];
  const colsP: ColunaDaTabelaMestre<Parceiro>[] = [
    { id: "nome", titulo: t("Partner", "Parceiro"), principal: true, largura: 150, celula: (x) => x.nome },
    { id: "area", titulo: t("Area", "Área"), celula: (x) => x.area, prioridade: 1, largura: 130 },
    { id: "senioridade", titulo: t("Seniority", "Senioridade"), celula: (x) => x.senioridade, prioridade: 2, largura: 120 },
    { id: "experiencia", titulo: t("Experience", "Experiência"), celula: (x) => <span className="text-muted-foreground">{x.experiencia}</span>, prioridade: 3, largura: 130 },
    { id: "disponibilidade", titulo: t("Availability", "Disponibilidade"), celula: (x) => x.disponibilidade, prioridade: 4, largura: 150 },
  ];
  const ocorrencias: Ocorrencia[] = [
    { id: "o1", titulo: t("Request answered on time", "Chamado respondido no prazo"), explicacao: t("Answer sent in 1.5 h.", "Resposta enviada em 1,5 h."), criterio: t("Support", "Atendimento"), resultado: "positivo", data: "30/11/2026" },
    { id: "o2", titulo: t("Document sent back", "Documento devolvido"), explicacao: t("The file was unreadable; a new copy was requested.", "O arquivo estava ilegível; foi pedida uma nova cópia."), criterio: t("Review", "Conferência"), resultado: "negativo", data: "30/11/2026" },
    { id: "o3", titulo: t("Request closed without an answer", "Chamado encerrado sem resposta"), explicacao: t("The request was not answered within 24 hours.", "O chamado não foi respondido em 24 horas."), criterio: t("Support", "Atendimento"), resultado: "negativo", data: "29/11/2026" },
  ];
  const colsO: ColunaDaTabelaMestre<Ocorrencia>[] = [
    { id: "titulo", titulo: t("Occurrence", "Ocorrência"), principal: true, largura: 200, celula: (x) => x.titulo },
    { id: "criterio", titulo: t("Criterion", "Critério"), celula: (x) => x.criterio, prioridade: 2, largura: 140 },
    { id: "resultado", titulo: t("Result", "Resultado"), celula: (x) => <ChipDeEstado tom={x.resultado === "positivo" ? "sucesso" : "erro"}>{x.resultado === "positivo" ? t("Positive", "Positivo") : t("Negative", "Negativo")}</ChipDeEstado>, prioridade: 1, largura: 120 },
    { id: "data", titulo: t("Date", "Data"), celula: (x) => <span className="tabular-nums text-muted-foreground">{x.data}</span>, prioridade: 3, largura: 110 },
  ];
  const comuns = { textos: textosDaDemo(t), nivel: 4 as const, paginar: false as const, porPagina: 3 };
  return (
    <div className="space-y-8" data-duas-informacoes>
      <p className="max-w-3xl text-body-sm text-muted-foreground">{t(
        "Each cell has one line. When a cell would carry two pieces of information (\"Senior\" and \"6 to 10 years\"; the occurrence and its explanation), each one becomes its own column, or the supporting one goes to Show details. On phones, the record shows only the main piece of information and the rest opens in the record's accordion.",
        "Cada célula tem uma linha só. Quando uma célula levaria duas informações (\"Sênior\" e \"6 a 10 anos\"; a ocorrência e a explicação dela), cada uma vira uma coluna, ou a de apoio vai para Ver detalhes. No celular, o registro mostra só o dado principal e o resto abre na sanfona do registro.",
      )}</p>
      <div className="grid items-start gap-8">
        <div className="min-w-0" data-caso="parceiros">
          <Rotulo>{t("Partners: seniority and experience in two columns", "Parceiros: senioridade e experiência em duas colunas")}</Rotulo>
          <TabelaMestre<Parceiro> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.nome} item={{ singular: t("partner", "parceiro"), plural: t("partners", "parceiros") }} titulo={t("Partners", "Parceiros")} linhas={parceiros} colunas={colsP} />
        </div>
        <div className="mx-auto w-full max-w-[390px]" data-caso="parceiros-celular">
          <Rotulo>{t("Phone", "Celular")}</Rotulo>
          <TabelaMestre<Parceiro> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.nome} item={{ singular: t("partner", "parceiro"), plural: t("partners", "parceiros") }} titulo={t("Partners on the phone", "Parceiros no celular")} linhas={parceiros} colunas={colsP} />
        </div>
      </div>
      <div className="grid items-start gap-8">
        <div className="min-w-0" data-caso="ocorrencias">
          <Rotulo>{t("Occurrences: the explanation in Show details", "Ocorrências: a explicação em Ver detalhes")}</Rotulo>
          <TabelaMestre<Ocorrencia> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.titulo} item={{ singular: t("occurrence", "ocorrência"), plural: t("occurrences", "ocorrências"), feminino: true }} titulo={t("Occurrences", "Ocorrências")} linhas={ocorrencias} colunas={colsO}
            expandir={(x, { ocultas }) => <DetalhesDaLinha variante="blocos" itens={[{ rotulo: t("What happened", "O que aconteceu"), valor: x.explicacao }, ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(x) }))]} />} />
        </div>
        <div className="mx-auto w-full max-w-[390px]" data-caso="ocorrencias-celular">
          <Rotulo>{t("Phone", "Celular")}</Rotulo>
          <TabelaMestre<Ocorrencia> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.titulo} item={{ singular: t("occurrence", "ocorrência"), plural: t("occurrences", "ocorrências"), feminino: true }} titulo={t("Occurrences on the phone", "Ocorrências no celular")} linhas={ocorrencias} colunas={colsO}
            expandir={(x, { ocultas }) => <DetalhesDaLinha variante="blocos" itens={[{ rotulo: t("What happened", "O que aconteceu"), valor: x.explicacao }, ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(x) }))]} />} />
        </div>
      </div>
    </div>
  );
}

export function SecaoTabelaMestre() {
  const { t } = useI18n();
  return (
    <SectionBlock
      id="tabela-mestre"
      titulo={t("Master table", "Tabela mestre")}
      quando={t(
        "The table every other table comes from, in a clean design: no extra divider lines, a rounded grey bar for the column titles, the brand colour only where something is active or actionable. One card with title, underlined tabs (search and filters inside the tab), the total before and after filters, selection with a balloon of bulk actions, edit and delete from the row, rows that open or rows that go to the item page, read-only mode with footer buttons, per page, pagination, a total row and a button in the last row. One line per cell: long text ends in an ellipsis with a tooltip. Turn each part on and off below.",
        "A tabela de onde partem todas as outras, num desenho limpo: sem linhas divisórias sobrando, uma barra cinza arredondada para os títulos das colunas, a cor da marca só onde algo está ativo ou pode ser tocado. Um card com título, abas sublinhadas (a busca e os filtros ficam dentro da aba), o total antes e depois dos filtros, seleção com o balão das ações em lote, editar e excluir pela linha, linhas que abrem ou linhas que levam à página do item, modo somente leitura com botões no rodapé, por página, paginação, linha de total e botão na última linha. Uma linha só por célula: o texto longo termina em reticências, com dica. Ligue e desligue cada parte abaixo.",
      )}
      arquivo="ui/tabela-mestre.tsx · ui/tabela-adaptavel.tsx · ui/balao-de-acoes-em-lote.tsx · ui/card-com-barra-lateral.tsx"
      nomes={["TabelaMestre", "CelulaCopiavel", "TabelaAdaptavel", "DetalhesDaLinha", "BalaoDeAcoesEmLote", "CardComBarraLateral"]}
      api={`<TabelaMestre
  linhas={registros} chave={r => r.id} rotuloDaLinha={r => r.nome}
  item={{ singular: "registro", plural: "registros" }}
  titulo="Registros" acaoDoCabecalho={<Button size="sm">Novo registro</Button>}
  colunas={[
    { id: "nome", titulo: "Nome", celula: r => r.nome, principal: true, ordenavel: true },
    { id: "email", titulo: "E-mail", celula: r => <CelulaCopiavel valor={r.email} rotulo="Copiar e-mail" />, truncar: false, prioridade: 4, largura: 190 },
    { id: "situacao", titulo: "Situação", celula: r => <ChipDeEstado …/>, prioridade: 1, largura: 136 },
  ]}
  abas={[{ valor: "todos", rotulo: "Todos" }, { valor: "ativo", rotulo: "Ativos", filtro: r => r.ativo }]}
  buscarEm={r => r.nome + " " + r.email}
  filtros={[{ id: "cidade", rotulo: "Cidade", opcoes, valorDe: r => r.cidade }]}
  escolherColunas selecionavel
  acoesEmLote={[{ rotulo: "Arquivar", icone: <Archive />, onAcionar: arquivar }]}
  edicao={{ formulario: ({ rascunho, mudar, erros }) => …, validar, onSalvar }}
  exclusao={{ onExcluir: excluir, onDesfazer: desfazer }}
  /* Tocar na linha: UM dos dois */
  expandir={(r, { ocultas }) => <DetalhesDaLinha variante="blocos" itens={[...ocultas.map(c => ({ rotulo: c.titulo, valor: c.celula(r) })), …]} />}
  // abrirLinha={r => navegar("/registros/" + r.id)}
  porPagina={10} opcoesPorPagina={[10, 25, 50]}   // ou paginar="mais"
  linhaDeTotal={{ rotulo: "Total", celulas: { valor: "R$ 48.000,00" } }}
  ultimaLinha={<Button variant="ghost" size="sm">Adicionar registro</Button>}
/>`}
      faca={[
        t("Put search and filters inside the tab they belong to; in the table, tabs are underlined", "Ponha a busca e os filtros dentro da aba a que pertencem; na tabela, as abas são sublinhadas"),
        t("Always show the total, and the total after filters when there are filters", "Mostre sempre o total e, com filtros, o total depois deles"),
        t("Keep every cell on one line: long text ends in an ellipsis and the tooltip shows it whole", "Deixe cada célula numa linha só: o texto longo termina em reticências e a dica mostra ele inteiro"),
        t("Choose one thing for tapping the row: open the details or go to the item page", "Escolha uma coisa para o toque na linha: abrir os detalhes ou ir para a página do item"),
        t("In the opened details, show only what is not in the row yet", "Nos detalhes abertos, mostre só o que ainda não está na linha"),
        t("On phones, sort with the Sort button: it opens the options sheet from the bottom, with the current order marked", "No celular, ordene pelo botão Ordenar: ele abre a folha de opções que sobe da base, com a ordem atual marcada"),
      ]}
      naoFaca={[
        t("Don't put search or filters above the tabs, outside the tab", "Não ponha a busca ou os filtros acima das abas, fora da aba"),
        t("Don't wrap a cell onto two lines when the columns are tight", "Não quebre uma célula em duas linhas quando as colunas estão apertadas"),
        t("Don't make the row open details and also go to another page", "Não faça a linha abrir detalhes e também levar para outra página"),
        t("Don't repeat in the details what the row already shows", "Não repita nos detalhes o que a linha já mostra"),
        t("Don't use more than one filled button in the same area", "Não use mais de um botão cheio na mesma área"),
      ]}
    >
      <DemoInterativa />
      <div className="space-y-4">
        <SubTitle>{t("Responsiveness: on phones", "Responsividade: no celular")}</SubTitle>
        <Responsividade />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Bulk actions: the balloon", "Ações em lote: o balão")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">
          {t(
            "When rows are selected, a white balloon floats above the table, with a diffuse shadow and no border; its arrow points to the select-all box. The count is in the brand colour, the actions are underlined text links with icons, separated by thin dividers, and the X clears the selection. The DS Tooltip (thin border, short shadow, made for short texts) does not fit this balloon, so it has its own design.",
            "Quando há linhas selecionadas, um balão branco flutua acima da tabela, com sombra difusa e sem borda; a seta aponta para a caixa de selecionar todas. A contagem fica na cor da marca, as ações são links de texto sublinhados com ícone, separados por divisórias finas, e o X limpa a seleção. O Tooltip do DS (borda fina, sombra curta, feito para textos curtos) não serve para este balão, por isso ele tem desenho próprio.",
          )}
        </p>
        <BalaoSozinho />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Every other table comes from the master table", "Da tabela mestre partem todas as outras")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">
          {t(
            "The same component, with parts turned on or off. Each model below is the master table with a different set of parts; no table is drawn by hand.",
            "O mesmo componente, com partes ligadas ou desligadas. Cada modelo abaixo é a tabela mestre com um conjunto diferente de partes; nenhuma tabela é desenhada à mão.",
          )}
        </p>
        <Derivadas />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Turning each part on and off", "Ligar e desligar cada parte")}</SubTitle>
        <LigarEDesligar />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Long lists: two models for the bulk actions balloon", "Listas longas: dois modelos para o balão das ações")}</SubTitle>
        <ListasLongas />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Notices inside the table", "Avisos dentro da tabela")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("The notice goes between the tabs and the search, with room above and below, so it touches neither. It can change with the tab. When the text only explains the tab (what it shows and how to use it), use the Note with borda: it is not an event. When it tells something that happens (an import in progress, done or with an error), use the DS Alert: a short bold title with what is happening and a description with what the person can do.", "O aviso fica entre as abas e a busca, com respiro em cima e embaixo, para não colar em nenhum dos dois. Ele pode mudar com a aba. Quando o texto só explica a aba (o que ela mostra e como usar), use a Nota com borda: não é um acontecimento. Quando conta algo que acontece (uma importação em andamento, concluída ou com erro), use o Alert do DS: um título curto, em negrito, com o que está acontecendo, e a descrição com o que a pessoa pode fazer.")}</p>
        <AvisosNaTabela />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Current row", "Linha atual")}</SubTitle>
        <LinhaAtual />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Two pieces of information in one cell", "Duas informações numa célula")}</SubTitle>
        <DuasInformacoes />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Callout title={t("Tapping the row", "Tocar na linha")}>
          {t(
            "Tapping a row does one of two things, never both: it opens the details right below (expandir), or it goes to the item page (abrirLinha), with an arrow at the end of the row for the keyboard. The checkbox, the copy button and the menu keep their own action.",
            "Tocar numa linha faz uma de duas coisas, nunca as duas: abre os detalhes logo abaixo (expandir) ou leva à página do item (abrirLinha), com uma seta no fim da linha para o teclado. A caixa de seleção, o botão de copiar e o menu continuam com a ação deles.",
          )}
        </Callout>
        <Callout title={t("Columns and one line per cell", "Colunas e uma linha por célula")}>
          {t(
            "Each column starts at its minimum width and gets a share of the spare room up to its maximum. Every cell stays on one line: what does not fit ends in an ellipsis and the full text shows in a tooltip. When the columns do not fit, the less important ones leave first and a note says which; on narrow widths, each row becomes a block with label and value.",
            "Cada coluna começa na largura mínima e recebe uma parte do espaço que sobra até a largura máxima. Toda célula fica numa linha só: o que não cabe termina em reticências e o texto inteiro aparece numa dica. Quando as colunas não cabem, as menos importantes saem primeiro e um aviso diz quais; em larguras estreitas, cada linha vira um bloco com rótulo e valor.",
          )}
        </Callout>
        <Callout title={t("Tabs in the table", "Abas na tabela")}>
          {t(
            "Exception to the tabs rule: in the master table the tabs are underlined, even inside the card (AbasDaPagina). Their line closes the top of the table and reads better above the columns than a pill rail. When they do not fit (on phones), they slide sideways like a carousel, with a faded edge and the chosen tab always in view; they never wrap.",
            "Exceção da regra das abas: na tabela mestre, as abas são sublinhadas, mesmo dentro do card (AbasDaPagina). A linha delas fecha o topo da tabela e fica mais harmoniosa sobre as colunas do que o trilho em pílula. Quando não cabem (no celular), deslizam para o lado como um carrossel, com o canto esmaecido e a aba escolhida sempre à vista; nunca quebram de linha.",
          )}
        </Callout>
        <Callout title={t("Accessibility", "Acessibilidade")}>
          {t(
            "Real table with caption and column headers; sortable headers say the order (aria-sort). The totals are announced as they change. Every checkbox, arrow, copy button and menu has the row name. Delete confirms in a dialog that traps focus, then focus returns to the total. Edit opens a side panel that traps focus and closes with Esc. 44 px touch targets; reduced motion turns off the opening and sliding animations.",
            "Tabela de verdade, com legenda e títulos de coluna; os títulos que ordenam dizem a ordem (aria-sort). Os totais são anunciados quando mudam. Cada caixa, seta, botão de copiar e menu tem o nome da linha. Excluir confirma numa janela que prende o foco; depois, o foco volta para o total. Editar abre um painel lateral que prende o foco e fecha com Esc. Alvos de toque de 44 px; com menos movimento, as animações de abrir e deslizar ficam desligadas.",
          )}
        </Callout>
      </div>
      <p className="m-0 flex items-center gap-2 text-body-sm text-muted-foreground"><Tag aria-hidden className="size-4 shrink-0" />{t("States: loading (skeleton), no records, no results (with Clear filters), selected row, open row.", "Estados: carregando (esqueleto), sem registros, sem resultado (com Limpar filtros), linha selecionada, linha aberta.")}</p>
    </SectionBlock>
  );
}
