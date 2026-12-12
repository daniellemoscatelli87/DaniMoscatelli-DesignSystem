import React, { useRef, useState } from "react";
import {
  AppWindow, BarChart3, Bell, ClipboardList, Eye, FileText, Inbox, Lock, Maximize2, PanelBottom, PanelRight, PencilLine,
  RefreshCw, Settings2, SlidersHorizontal, Smartphone, X,
} from "lucide-react";
import { useI18n } from "../../i18n";
import { SectionHeader } from "./shared/SectionHeader";
import { DataTable, Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas,
} from "./shared/DocDeComponente";
import {
  Sobreposicao, SobreposicaoGatilho, SobreposicaoFechar, SobreposicaoConteudo, SobreposicaoCabecalho, SobreposicaoRecolhivel,
  SobreposicaoCorpo, SobreposicaoAcoes, SobreposicaoRodape, type ModeloDeSobreposicao,
} from "../ui/sobreposicao";
import { Button } from "../ui/button";
import { Campo, GradeDeCampos } from "../ui/campo";
import { Switch } from "../ui/switch";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { EstadoVazio, EstadoFinal } from "../ui/estado-vazio";
import { ChipDeEstado } from "../ui/chip-de-estado";
import { ChipFiltravel } from "../ui/chip-filtravel";
import { Progress } from "../ui/progress";
import { BarraDeNumeros } from "../ui/barra-de-numeros";
import { GradeDeCards } from "../ui/grade-de-cards";
import { Card, CardContent } from "../ui/card";
import { IconeComBase } from "../ui/painel-dados";
import { EtiquetaComMarcador } from "../ui/etiqueta";
import {
  MolduraDoCadastro, ProgressoDoCadastro, AvisoDeObrigatorios, EtapaDoCadastro, BarraDaEtapa, LinhaDeDado,
} from "../ui/cadastro-em-etapas";

/*
 * Página Componentes › Janelas › Sobreposições: os quatro modelos estruturais de janela (grande, tela cheia, painel
 * lateral e folha inferior), com as 12 partes das páginas de componente. Os exemplos mostram a composição; os nomes e
 * os dados são fictícios.
 */

/* ── Botão que abre uma demonstração ──────────────────────────────── */
function Abrir({ children, icone }: { children: React.ReactNode; icone?: React.ReactNode }) {
  return (
    <SobreposicaoGatilho asChild>
      <Button variant="secondary">{icone}{children}</Button>
    </SobreposicaoGatilho>
  );
}

/* ── 1. Os modelos lado a lado (mesmo conteúdo, só a forma muda) ───── */
function DemoDoModelo({ modelo, rotulo, icone }: { modelo: ModeloDeSobreposicao; rotulo: string; icone: React.ReactNode }) {
  const { t } = useI18n();
  const textos: Record<ModeloDeSobreposicao, string> = {
    grande: t("Centred, 840 px wide, with the page still visible around it.", "No centro, com 840 px de largura e a página ainda visível em volta."),
    "extra-grande": t("Centred, 1200 px wide and up to almost the full height, for wide content.", "No centro, com 1200 px de largura e até quase a altura toda, para conteúdo largo."),
    "tela-cheia": t("Takes the whole screen; the page disappears until the task ends.", "Ocupa a tela inteira; a página some até a tarefa terminar."),
    lateral: t("Slides in from the side; the page stays visible beside it.", "Entra pela lateral; a página continua visível ao lado."),
    inferior: t("Rises from the bottom; drag the handle down to close.", "Sobe da parte de baixo; arraste a alça para baixo para fechar."),
  };
  return (
    <Sobreposicao>
      <Abrir icone={icone}>{rotulo}</Abrir>
      <SobreposicaoConteudo modelo={modelo} rotuloFechar={t("Close", "Fechar")}>
        <SobreposicaoCabecalho etiqueta={t("Example", "Exemplo")} titulo={rotulo} descricao={textos[modelo]} />
        <SobreposicaoCorpo>
          <div className="space-y-4 pb-4 text-body leading-relaxed text-muted-foreground">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <p key={n}>
                {t(
                  "The body is the only area that scrolls. The header and the action bar stay fixed, and the content passes under their gradients.",
                  "O corpo é a única área que rola. O cabeçalho e a barra de ações ficam fixos, e o conteúdo passa por baixo dos degradês deles.",
                )}
              </p>
            ))}
          </div>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button>{t("Got it", "Entendi")}</Button></SobreposicaoFechar>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 2. Cadastro em etapas: janela grande no computador, painel lateral no celular ── */
type CampoDaEtapa = { id: string; rotulo: [string, string]; obrigatorio?: boolean; tipo?: string; ajuda?: [string, string] };
const ETAPAS_DO_CADASTRO: { titulo: [string, string]; campos: CampoDaEtapa[] }[] = [
  { titulo: ["Contact details", "Dados de contato"], campos: [
    { id: "nome", rotulo: ["What is your full name?", "Qual é o seu nome completo?"], obrigatorio: true },
    { id: "email", rotulo: ["What is your work e-mail?", "Qual é o seu e-mail profissional?"], obrigatorio: true, tipo: "email" },
    { id: "telefone", rotulo: ["What is your phone or WhatsApp number?", "Qual é o seu telefone ou WhatsApp para contato?"], obrigatorio: true, tipo: "tel", ajuda: ["Include the area code.", "Informe o número com DDD."] },
  ] },
  { titulo: ["Where you work", "Onde você atua"], campos: [
    { id: "cidade", rotulo: ["Which city and state do you live in?", "Em qual cidade e estado você mora?"], obrigatorio: true },
    { id: "empresa", rotulo: ["What is your company called?", "Qual é o nome da sua empresa?"] },
  ] },
  { titulo: ["Experience", "Experiência"], campos: [{ id: "anos", rotulo: ["How many years of experience do you have?", "Quantos anos de experiência você tem?"], obrigatorio: true }] },
  { titulo: ["Areas", "Áreas"], campos: [{ id: "areas", rotulo: ["Which areas do you work in?", "Em quais áreas você atua?"], obrigatorio: true }] },
  { titulo: ["Availability", "Disponibilidade"], campos: [{ id: "horas", rotulo: ["How many hours a week are you available?", "Quantas horas por semana você tem disponíveis?"], obrigatorio: true }] },
  { titulo: ["Education", "Formação"], campos: [{ id: "formacao", rotulo: ["What is your highest education?", "Qual é a sua maior formação?"] }] },
  { titulo: ["Portfolio", "Portfólio"], campos: [{ id: "portfolio", rotulo: ["Link to your portfolio", "Link do seu portfólio"], tipo: "url" }] },
  { titulo: ["References", "Referências"], campos: [{ id: "referencia", rotulo: ["Who can give a reference about your work?", "Quem pode dar uma referência do seu trabalho?"] }] },
  { titulo: ["Review", "Revisão"], campos: [] },
];

function CadastroEmJanela() {
  const { t } = useI18n();
  const [aberto, setAberto] = useState(false);
  const [atual, setAtual] = useState(0);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const corpo = useRef<HTMLDivElement>(null);
  const etapas = ETAPAS_DO_CADASTRO.map((e) => ({ titulo: t(...e.titulo) }));
  const etapa = ETAPAS_DO_CADASTRO[atual];
  const preenchido = Object.values(valores).some((v) => v.trim());
  const irPara = (i: number) => { setAtual(i); setErros({}); corpo.current?.scrollTo({ top: 0 }); };
  const reiniciar = () => { setAtual(0); setValores({}); setErros({}); setEnviado(false); };

  const continuar = (e: React.FormEvent) => {
    e.preventDefault();
    const novos: Record<string, string> = {};
    etapa.campos.forEach((c) => { if (c.obrigatorio && !valores[c.id]?.trim()) novos[c.id] = t("Fill in this field to continue.", "Preencha este campo para continuar."); });
    setErros(novos);
    if (Object.keys(novos).length) {
      document.getElementById(`cad-${Object.keys(novos)[0]}`)?.focus();
      return;
    }
    if (atual < ETAPAS_DO_CADASTRO.length - 1) { irPara(atual + 1); return; }
    setEnviando(true);
    setTimeout(() => { setEnviando(false); setEnviado(true); }, 1200);
  };

  return (
    <Sobreposicao
      open={aberto}
      onOpenChange={(v) => { setAberto(v); if (!v) setTimeout(reiniciar, 300); }}
      confirmarAoFechar={preenchido && !enviado}
      bloquearFechamento={enviando}
    >
      <Abrir icone={<ClipboardList aria-hidden />}>{t("Open the sign-up", "Abrir o cadastro")}</Abrir>
      <SobreposicaoConteudo modelo="grande" alturaFixa modeloNoCelular="lateral" rotuloFechar={t("Close sign-up", "Fechar cadastro")}>
        <SobreposicaoCabecalho etiqueta={t("Partners", "Parceiros")} titulo={t("Become a partner", "Quero ser parceiro")} compactarAoRolar={!enviado}>
          {!enviado && (
            <>
              <ProgressoDoCadastro etapas={etapas} atual={atual} rotulo={t("Sign-up steps", "Etapas do cadastro")} />
              {etapa.campos.some((c) => c.obrigatorio) && (
                <SobreposicaoRecolhivel>
                  <AvisoDeObrigatorios className="pt-2">{t("Field(s) marked with (*) are required.", "Campo(s) marcado(s) com (*) são obrigatório(s).")}</AvisoDeObrigatorios>
                </SobreposicaoRecolhivel>
              )}
            </>
          )}
        </SobreposicaoCabecalho>
        <SobreposicaoCorpo ref={corpo} className="px-0 sm:px-0">
          {enviado ? (
            <div className="px-4 py-8 sm:px-8">
              <EstadoFinal
                titulo={t("Sign-up sent", "Cadastro enviado")}
                descricao={t("We will reply by e-mail within 5 working days.", "Vamos responder por e-mail em até 5 dias úteis.")}
                acoes={<SobreposicaoFechar asChild><Button>{t("Close", "Fechar")}</Button></SobreposicaoFechar>}
                comemorar
              />
            </div>
          ) : (
            <MolduraDoCadastro dentroDeJanela etapas={etapas} atual={atual} onIrPara={irPara} rotulo={t("Sign-up steps", "Etapas do cadastro")}>
              <EtapaDoCadastro
                key={atual}
                titulo={t(...etapa.titulo)}
                onSubmit={continuar}
                barra={
                  <BarraDaEtapa
                    onVoltar={atual > 0 ? () => irPara(atual - 1) : undefined}
                    rotuloVoltar={t("Back", "Voltar")}
                    rotuloContinuar={atual === ETAPAS_DO_CADASTRO.length - 1 ? t("Send sign-up", "Enviar cadastro") : t("Continue", "Continuar")}
                    carregando={enviando}
                    textoCarregando={t("Sending…", "Enviando…")}
                  />
                }
              >
                {etapa.campos.length ? (
                  <GradeDeCampos>
                    {etapa.campos.map((c) => (
                      <Campo
                        key={c.id}
                        id={`cad-${c.id}`}
                        inteiro
                        rotulo={t(...c.rotulo)}
                        obrigatorio={c.obrigatorio}
                        type={c.tipo ?? "text"}
                        ajuda={c.ajuda ? t(...c.ajuda) : undefined}
                        erro={erros[c.id]}
                        value={valores[c.id] ?? ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValores((v) => ({ ...v, [c.id]: e.target.value }))}
                      />
                    ))}
                  </GradeDeCampos>
                ) : (
                  <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {ETAPAS_DO_CADASTRO.flatMap((e) => e.campos).map((c) => (
                      <LinhaDeDado key={c.id} rotulo={t(...c.rotulo)} valor={valores[c.id]?.trim() || undefined} vazio={t("Not informed", "Não informado")} />
                    ))}
                  </dl>
                )}
              </EtapaDoCadastro>
            </MolduraDoCadastro>
          )}
        </SobreposicaoCorpo>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 3. Detalhes de um item: janela grande (altura do conteúdo), folha inferior no celular ── */
function DetalhesDoItem() {
  const { t } = useI18n();
  return (
    <Sobreposicao>
      <Abrir icone={<Eye aria-hidden />}>{t("See order details", "Ver detalhes do pedido")}</Abrir>
      <SobreposicaoConteudo modelo="grande" modeloNoCelular="inferior" rotuloFechar={t("Close details", "Fechar detalhes")}>
        <SobreposicaoCabecalho etiqueta={t("Order", "Pedido")} titulo={t("Order 1042", "Pedido 1042")} descricao={t("Placed on 3 March at 14:20.", "Feito em 3 de março, às 14h20.")} />
        <SobreposicaoCorpo>
          <div className="space-y-6 pb-4">
            <ChipDeEstado tom="sucesso">{t("Delivered", "Entregue")}</ChipDeEstado>
            <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <LinhaDeDado rotulo={t("Customer", "Cliente")} valor="Ana Lima" />
              <LinhaDeDado rotulo={t("Payment", "Pagamento")} valor={t("Card, 2 instalments", "Cartão, 2 parcelas")} />
              <LinhaDeDado rotulo={t("Total", "Total")} valor="R$ 389,90" />
              <LinhaDeDado rotulo={t("Delivery", "Entrega")} valor={t("Rua das Flores, 120", "Rua das Flores, 120")} />
              <LinhaDeDado rotulo={t("Notes", "Observações")} vazio={t("None", "Nenhuma")} />
            </dl>
          </div>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <Button variant="secondary"><FileText aria-hidden />{t("Receipt", "Comprovante")}</Button>
          <Button><PencilLine aria-hidden />{t("Edit", "Editar")}</Button>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 4. Análise de informações: janela extra grande, tela cheia no celular ── */
function AnaliseEmJanela() {
  const { t } = useI18n();
  const canais = [
    { nome: t("Website", "Site"), valor: 46 },
    { nome: t("Referral", "Indicação"), valor: 28 },
    { nome: t("Social media", "Redes sociais"), valor: 17 },
    { nome: t("Events", "Eventos"), valor: 9 },
  ];
  return (
    <Sobreposicao>
      <Abrir icone={<BarChart3 aria-hidden />}>{t("Open the analysis", "Abrir a análise")}</Abrir>
      <SobreposicaoConteudo modelo="extra-grande" modeloNoCelular="tela-cheia" rotuloFechar={t("Close analysis", "Fechar análise")}>
        <SobreposicaoCabecalho etiqueta={t("Report", "Relatório")} titulo={t("Where new contacts come from", "De onde vêm os novos contatos")} descricao={t("Last 30 days, compared with the previous 30.", "Últimos 30 dias, comparados com os 30 anteriores.")} />
        <SobreposicaoCorpo>
          <div className="space-y-8 pb-6">
            <BarraDeNumeros itens={[
              { valor: "214", rotulo: t("new contacts", "novos contatos"), detalhe: t("+12% vs. previous period", "+12% sobre o período anterior") },
              { valor: "38%", rotulo: t("replied", "responderam"), detalhe: t("same as before", "igual ao anterior") },
              { valor: "2,4 d", rotulo: t("to the first reply", "até a primeira resposta"), detalhe: t("half a day faster", "meio dia mais rápido") },
            ]} />
            <div className="space-y-4">
              <p className="text-body font-semibold text-foreground">{t("Share by channel", "Participação por canal")}</p>
              <ul className="m-0 list-none space-y-4 p-0">
                {canais.map((c) => (
                  <li key={c.nome} className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)_3rem] items-center gap-4">
                    <span className="text-body-sm text-foreground">{c.nome}</span>
                    <Progress value={c.valor} aria-label={`${c.nome}: ${c.valor}%`} />
                    <span className="text-right text-body-sm font-semibold tabular-nums text-foreground">{c.valor}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SobreposicaoCorpo>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 5. Edição de um registro: painel lateral, pergunta antes de fechar com alterações ── */
function EdicaoNoPainel() {
  const { t } = useI18n();
  const inicial = { nome: "Ana Lima", email: "ana.lima@exemplo.com.br", ativo: true };
  const [aberto, setAberto] = useState(false);
  const [dados, setDados] = useState(inicial);
  const [salvando, setSalvando] = useState(false);
  const alterado = dados.nome !== inicial.nome || dados.email !== inicial.email || dados.ativo !== inicial.ativo;
  const salvar = () => {
    setSalvando(true);
    setTimeout(() => { setSalvando(false); setAberto(false); }, 900);
  };
  return (
    <Sobreposicao
      open={aberto}
      onOpenChange={(v) => { setAberto(v); if (v) setDados(inicial); }}
      confirmarAoFechar={alterado && !salvando}
      bloquearFechamento={salvando}
      textosDaConfirmacao={{
        titulo: t("Leave without saving?", "Sair sem salvar?"),
        descricao: t("The changes to this contact will be lost.", "As alterações neste contato vão se perder."),
        ficar: t("Keep editing", "Continuar editando"),
        sair: t("Leave without saving", "Sair sem salvar"),
      }}
    >
      <Abrir icone={<PencilLine aria-hidden />}>{t("Edit a contact", "Editar um contato")}</Abrir>
      <SobreposicaoConteudo modelo="lateral" rotuloFechar={t("Close editing", "Fechar edição")}>
        <SobreposicaoCabecalho titulo={t("Edit contact", "Editar contato")} descricao={t("Change something and try to close: the panel asks first.", "Altere algo e tente fechar: o painel pergunta antes.")} />
        <SobreposicaoCorpo>
          <GradeDeCampos>
            <Campo id="ed-nome" inteiro rotulo={t("Name", "Nome")} obrigatorio value={dados.nome} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDados((d) => ({ ...d, nome: e.target.value }))} />
            <Campo id="ed-email" inteiro type="email" rotulo={t("E-mail", "E-mail")} obrigatorio value={dados.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDados((d) => ({ ...d, email: e.target.value }))} />
          </GradeDeCampos>
          <label className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-border p-4">
            <span>
              <span className="block text-body-sm font-semibold text-foreground">{t("Active contact", "Contato ativo")}</span>
              <span className="block text-body-sm text-muted-foreground">{t("Receives the monthly newsletter.", "Recebe a newsletter do mês.")}</span>
            </span>
            <Switch checked={dados.ativo} onCheckedChange={(v) => setDados((d) => ({ ...d, ativo: v }))} />
          </label>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button variant="secondary" disabled={salvando}>{t("Cancel", "Cancelar")}</Button></SobreposicaoFechar>
          <Button onClick={salvar} carregando={salvando} textoCarregando={t("Saving…", "Salvando…")} disabled={!alterado}>{t("Save", "Salvar")}</Button>
        </SobreposicaoAcoes>
        <SobreposicaoRodape><Lock aria-hidden />{t("Secure environment.", "Ambiente seguro.")}</SobreposicaoRodape>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 6. Configurações: folha inferior ── */
function ConfiguracoesNaFolha() {
  const { t } = useI18n();
  const opcoes = [
    { id: "email", titulo: t("E-mail", "E-mail"), texto: t("A summary once a day.", "Um resumo por dia.") },
    { id: "celular", titulo: t("Phone", "Celular"), texto: t("Only urgent messages.", "Só mensagens urgentes.") },
    { id: "semanal", titulo: t("Weekly report", "Relatório semanal"), texto: t("Every Monday morning.", "Toda segunda de manhã.") },
  ];
  const [marcadas, setMarcadas] = useState<Record<string, boolean>>({ email: true });
  return (
    <Sobreposicao>
      <Abrir icone={<Settings2 aria-hidden />}>{t("Notification settings", "Configurar avisos")}</Abrir>
      <SobreposicaoConteudo modelo="inferior" rotuloFechar={t("Close settings", "Fechar configurações")}>
        <SobreposicaoCabecalho titulo={t("Notifications", "Avisos")} descricao={t("Choose how you want to be told about new contacts.", "Escolha como quer saber dos novos contatos.")} />
        <SobreposicaoCorpo>
          <ul className="m-0 list-none divide-y divide-border p-0 pb-2">
            {opcoes.map((o) => (
              <li key={o.id}>
                <label className="flex min-h-14 items-center justify-between gap-4 py-3">
                  <span className="flex items-center gap-3">
                    <IconeComBase tom="informativo" tamanho="sm"><Bell aria-hidden /></IconeComBase>
                    <span>
                      <span className="block text-body-sm font-semibold text-foreground">{o.titulo}</span>
                      <span className="block text-body-sm text-muted-foreground">{o.texto}</span>
                    </span>
                  </span>
                  <Switch checked={!!marcadas[o.id]} onCheckedChange={(v) => setMarcadas((m) => ({ ...m, [o.id]: v }))} />
                </label>
              </li>
            ))}
          </ul>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button>{t("Done", "Pronto")}</Button></SobreposicaoFechar>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 7. Estados dentro da janela ── */
type Estado = "carregando" | "vazio" | "erro" | "validacao" | "processando" | "sucesso";
function DemoDeEstados() {
  const { t } = useI18n();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [processando, setProcessando] = useState(false);
  const opcoes: { value: Estado; label: string }[] = [
    { value: "carregando", label: t("Loading", "Carregando") },
    { value: "vazio", label: t("Empty", "Vazio") },
    { value: "erro", label: t("Error", "Erro") },
    { value: "validacao", label: t("Validation", "Validação") },
    { value: "processando", label: t("Processing", "Processando") },
    { value: "sucesso", label: t("Success", "Sucesso") },
  ];
  return (
    <div className="space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <ChipFiltravel key={o.value} ativo={estado === o.value} onAtivoChange={() => setEstado(o.value)}>{o.label}</ChipFiltravel>
        ))}
      </div>
      <Sobreposicao onOpenChange={(v) => { if (v && estado === "processando") { setProcessando(true); setTimeout(() => setProcessando(false), 2500); } }} bloquearFechamento={processando}>
        <Abrir icone={<AppWindow aria-hidden />}>{t("Open in this state", "Abrir neste estado")}</Abrir>
        <SobreposicaoConteudo modelo="grande" modeloNoCelular="lateral" rotuloFechar={t("Close", "Fechar")}>
          <SobreposicaoCabecalho titulo={t("Contacts to import", "Contatos para importar")} descricao={t("Fictitious list, to show each state.", "Lista fictícia, para mostrar cada estado.")} />
          <SobreposicaoCorpo>
            <div className="pb-6">
              {estado === "carregando" && (
                <div className="space-y-4" aria-busy="true" aria-label={t("Loading contacts", "Carregando contatos")}>
                  {[1, 2, 3].map((n) => <div key={n} className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-2/5" /><Skeleton className="h-4 w-3/5" /></div></div>)}
                </div>
              )}
              {estado === "vazio" && (
                <EstadoVazio icone={<Inbox aria-hidden />} titulo={t("No contacts to import", "Nenhum contato para importar")} descricao={t("Send a spreadsheet to see the contacts here.", "Envie uma planilha para ver os contatos aqui.")} nivel={3} />
              )}
              {estado === "erro" && (
                <Alert variant="error">
                  <AlertTitle>{t("Could not load the list", "Não foi possível carregar a lista")}</AlertTitle>
                  <AlertDescription>{t("Check your connection and try again.", "Confira sua conexão e tente de novo.")}</AlertDescription>
                </Alert>
              )}
              {estado === "validacao" && (
                <Campo id="est-planilha" rotulo={t("Spreadsheet link", "Link da planilha")} obrigatorio erro={t("Paste a link that starts with https://.", "Cole um link que comece com https://.")} defaultValue="planilha-contatos" />
              )}
              {estado === "processando" && (
                <div className="space-y-3">
                  <p className="text-body text-foreground">{t("Importing 214 contacts…", "Importando 214 contatos…")}</p>
                  <Progress value={processando ? 60 : 100} aria-label={t("Import progress", "Progresso da importação")} />
                  <p className="text-body-sm text-muted-foreground">{processando ? t("The window cannot be closed until the import ends.", "A janela não fecha até a importação terminar.") : t("Done. You can close the window.", "Pronto. Você já pode fechar a janela.")}</p>
                </div>
              )}
              {estado === "sucesso" && (
                <EstadoFinal titulo={t("214 contacts imported", "214 contatos importados")} descricao={t("They are already in your list.", "Eles já estão na sua lista.")} nivel={3} focarAoAparecer={false} />
              )}
            </div>
          </SobreposicaoCorpo>
          {(estado === "erro" || estado === "validacao" || estado === "processando") && (
            <SobreposicaoAcoes>
              {estado === "erro" && <Button><RefreshCw aria-hidden />{t("Try again", "Tentar de novo")}</Button>}
              {estado === "validacao" && <Button>{t("Import", "Importar")}</Button>}
              {estado === "processando" && <Button carregando={processando} textoCarregando={t("Importing…", "Importando…")}>{t("Import", "Importar")}</Button>}
            </SobreposicaoAcoes>
          )}
        </SobreposicaoConteudo>
      </Sobreposicao>
    </div>
  );
}

/* ── Anatomia: a caixa desenhada com as mesmas classes, parada na página ── */
function EsbocoDaAnatomia() {
  const { t } = useI18n();
  return (
    <div className="flex justify-center bg-muted p-4 sm:p-8">
      <div className="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-xl)]">
        <div data-parte="cabecalho" className="ds-painel-lateral__topo ds-painel-lateral__topo--sobre relative z-10 px-4 pt-4 pr-14">
          <div data-parte="etiqueta" className="mb-2 w-fit"><EtiquetaComMarcador tamanho="p">{t("Partners", "Parceiros")}</EtiquetaComMarcador></div>
          <p data-parte="titulo" className="text-h4 font-extrabold leading-tight tracking-[-0.025em] text-foreground">{t("Become a partner", "Quero ser parceiro")}</p>
          <p data-parte="descricao" className="mt-1 text-label text-muted-foreground">{t("Optional supporting text.", "Texto de apoio opcional.")}</p>
          <div data-parte="extra" className="mt-4 space-y-2">
            <p className="text-body font-bold leading-tight text-foreground">{t("Contact details", "Dados de contato")}</p>
            <Progress value={11} aria-label={t("Example progress", "Progresso de exemplo")} className="bg-disabled" />
          </div>
        </div>
        <span data-parte="fechar" aria-hidden className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full text-muted-foreground"><X className="size-5" /></span>
        <div data-parte="corpo" className="ds-painel-lateral__corpo space-y-3 px-4">
          {[1, 2].map((n) => <div key={n} className="space-y-2"><Skeleton className="h-4 w-1/2" /><Skeleton className="h-10 w-full" /></div>)}
        </div>
        <div data-parte="acoes" className="ds-painel-lateral__acoes flex justify-end gap-3 px-4">
          <Button size="sm" variant="secondary" tabIndex={-1}>{t("Back", "Voltar")}</Button>
          <Button size="sm" tabIndex={-1}>{t("Continue", "Continuar")}</Button>
        </div>
        <div data-parte="rodape" className="ds-painel-lateral__rodape px-4"><Lock aria-hidden />{t("Secure environment.", "Ambiente seguro.")}</div>
      </div>
    </div>
  );
}

/* ── Miniatura de cada modelo, para o comparativo ── */
function Miniatura({ modelo }: { modelo: ModeloDeSobreposicao }) {
  const caixa: Record<ModeloDeSobreposicao, string> = {
    grande: "left-[18%] right-[18%] top-[12%] bottom-[12%] rounded-md",
    "extra-grande": "left-[6%] right-[6%] top-[6%] bottom-[6%] rounded-md",
    "tela-cheia": "inset-0",
    lateral: "right-0 top-0 bottom-0 w-[42%] rounded-l-md",
    inferior: "left-0 right-0 bottom-0 h-[62%] rounded-t-md",
  };
  return (
    <div aria-hidden className="relative h-28 overflow-hidden rounded-md border border-border bg-muted">
      <div className="absolute inset-x-4 top-4 space-y-2 opacity-60"><div className="h-2 w-1/3 rounded-full bg-border-strong" /><div className="h-2 w-2/3 rounded-full bg-border" /><div className="h-2 w-1/2 rounded-full bg-border" /></div>
      <div className="absolute inset-0 bg-sobreposicao" />
      <div className={`absolute bg-card shadow-[var(--shadow-lg)] ${caixa[modelo]}`}>
        {modelo === "inferior" && <div className="mx-auto mt-1 h-1 w-6 rounded-full bg-border-strong" />}
        <div className="m-2 h-2 w-1/2 rounded-full bg-[var(--primary-muted)]" />
      </div>
    </div>
  );
}

export function SobreposicoesShowcase() {
  const { t } = useI18n();
  const modelos: { id: ModeloDeSobreposicao; nome: string; icone: React.ReactNode; medidas: string; uso: string }[] = [
    { id: "grande", nome: t("Large dialog", "Janela grande"), icone: <AppWindow aria-hidden />, medidas: t("840 px × up to 90% of the height", "840 px × até 90% da altura"), uso: t("Forms, step-by-step flows, details of an item.", "Formulários, fluxos em etapas, detalhes de um item.") },
    { id: "extra-grande", nome: t("Extra large dialog", "Janela extra grande"), icone: <Maximize2 aria-hidden />, medidas: t("1200 px × up to the screen minus 64 px", "1200 px × até a tela menos 64 px"), uso: t("Wide tables, comparisons, analysis.", "Tabelas largas, comparações, análises.") },
    { id: "tela-cheia", nome: t("Full-screen dialog", "Tela cheia"), icone: <Smartphone aria-hidden />, medidas: t("The whole screen", "A tela inteira"), uso: t("Long, immersive journeys; editors.", "Jornadas longas e imersivas; editores.") },
    { id: "lateral", nome: t("Side panel", "Painel lateral"), icone: <PanelRight aria-hidden />, medidas: t("540 px (640 px wide variant); full width on the phone", "540 px (640 px na versão larga); largura toda no celular"), uso: t("Complementary tasks: contact, editing, filters.", "Tarefas complementares: contato, edição, filtros.") },
    { id: "inferior", nome: t("Bottom sheet", "Folha inferior"), icone: <PanelBottom aria-hidden />, medidas: t("Up to 92% of the height; 640 px centred on the computer", "Até 92% da altura; 640 px centralizada no computador"), uso: t("Quick choices and settings, especially on the phone.", "Escolhas e ajustes rápidos, sobretudo no celular.") },
  ];

  /* Os quatro modelos estruturais: a janela grande e a extra grande são o mesmo modelo, em duas larguras. */
  const estruturais = modelos
    .filter((m) => m.id !== "extra-grande")
    .map((m) =>
      m.id === "grande"
        ? {
            ...m,
            nome: t("Large and extra large dialog", "Janela grande e extra grande"),
            medidas: t("840 px × up to 90% of the height, or 1200 px × up to the screen minus 64 px", "840 px × até 90% da altura, ou 1200 px × até a tela menos 64 px"),
            uso: t("Forms, step-by-step flows and details of an item; the extra large one for wide tables, comparisons and analysis.", "Formulários, fluxos em etapas e detalhes de um item; a extra grande para tabelas largas, comparações e análises."),
            codigos: ["grande", "extra-grande"],
          }
        : { ...m, codigos: [m.id] },
    );

  return (
    <div className="space-y-12">
      <SectionHeader
        title={t("Dialogs and sheets", "Janelas e folhas")}
        description={t(
          "Four structural models of window that open over the page without taking the person away from it: large dialog, full screen, side panel and bottom sheet. One component, one anatomy; only the position and size change.",
          "Quatro modelos estruturais de janela que abrem sobre a página sem tirar a pessoa de onde ela está: janela grande, tela cheia, painel lateral e folha inferior. Um componente só, com uma anatomia só; muda apenas a posição e o tamanho.",
        )}
      />
      <PartesDoComponente
        prefixo="sobreposicoes"
        partes={{
          "visao-geral": (
            <div className="space-y-6">
              <TextoDaParte>
                <p>{t(
                  "A window holds a task that belongs to the page the person is on: filling in a form, seeing the details of an item, editing a record, adjusting settings, analysing numbers. The content is free; the models only decide where the window appears and how much of the page stays visible.",
                  "Uma janela guarda uma tarefa que pertence à página em que a pessoa está: preencher um formulário, ver os detalhes de um item, editar um registro, ajustar configurações, analisar números. O conteúdo é livre; os modelos só decidem onde a janela aparece e quanto da página continua visível.",
                )}</p>
                <p>{t("Open each model below: the content is the same, only the shape changes.", "Abra cada modelo abaixo: o conteúdo é o mesmo, só a forma muda.")}</p>
              </TextoDaParte>
              <MolduraDoExemplo rotulo={t("Try each model", "Experimente cada modelo")}>
                <div className="flex flex-wrap gap-3 p-4 sm:p-6">
                  {modelos.map((m) => <DemoDoModelo key={m.id} modelo={m.id} rotulo={m.nome} icone={m.icone} />)}
                </div>
              </MolduraDoExemplo>
            </div>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <AppWindow aria-hidden />, titulo: t("Large dialog", "Janela grande"), texto: t("A focused task of medium length: a sign-up in steps, the details of an order, a short form.", "Uma tarefa focada, de tamanho médio: um cadastro em etapas, os detalhes de um pedido, um formulário curto.") },
                { icone: <Smartphone aria-hidden />, titulo: t("Full screen", "Tela cheia"), texto: t("A long or immersive journey that needs all the space: a sign-up with many steps, an editor, a guided setup.", "Uma jornada longa ou imersiva, que precisa de todo o espaço: um cadastro com muitas etapas, um editor, uma configuração guiada.") },
                { icone: <PanelRight aria-hidden />, titulo: t("Side panel", "Painel lateral"), texto: t("A task that complements the page and benefits from seeing it beside: contact, editing a row of a list, filters.", "Uma tarefa que complementa a página e se beneficia de vê-la ao lado: contato, edição de uma linha da lista, filtros.") },
                { icone: <PanelBottom aria-hidden />, titulo: t("Bottom sheet", "Folha inferior"), texto: t("A quick choice within thumb reach on the phone: settings, sorting, sharing, item details.", "Uma escolha rápida ao alcance do polegar no celular: configurações, ordenação, compartilhar, detalhes de um item.") },
              ]}
              naoUsar={[
                t("Short confirmations (\"Delete this item?\"): use the confirmation dialog (AlertDialog).", "Confirmações curtas (\"Excluir este item?\"): use o diálogo de confirmação (AlertDialog)."),
                t("Content that needs its own address, to be shared, bookmarked or found by search: use a dedicated page.", "Conteúdo que precisa de endereço próprio, para ser compartilhado, salvo nos favoritos ou achado na busca: use uma página própria."),
                t("Main navigation between areas: use the menu.", "Navegação principal entre áreas: use o menu."),
                t("A window on top of another window: finish or close the first one before opening the next (the only exception is the confirmation to leave without saving).", "Uma janela em cima de outra: termine ou feche a primeira antes de abrir a próxima (a única exceção é a confirmação de sair sem salvar)."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa
              rotulo={t("Large dialog, phone width", "Janela grande, na largura do celular")}
              exemplo={<EsbocoDaAnatomia />}
              partes={[
                { nome: t("Header", "Cabeçalho"), descricao: t("Fixed. A light band that fades over the body; the content scrolls under the gradient.", "Fixo. Uma faixa clara que se dissolve sobre o corpo; o conteúdo rola por baixo do degradê."), seletor: '[data-parte="cabecalho"]' },
                { nome: t("Tag", "Etiqueta"), descricao: t("Optional. Tag with marker, size P on the phone and M from 640 px.", "Opcional. Etiqueta com marcador, tamanho P no celular e M a partir de 640 px."), seletor: '[data-parte="etiqueta"]' },
                { nome: t("Title", "Título"), descricao: t("Required. 20 px on the phone, 32 px from 640 px. It names the window for screen readers.", "Obrigatório. 20 px no celular, 32 px a partir de 640 px. Dá o nome da janela para os leitores de tela."), seletor: '[data-parte="titulo"]' },
                { nome: t("Description", "Descrição"), descricao: t("Optional. One short sentence about what the window is for.", "Opcional. Uma frase curta sobre para que serve a janela."), seletor: '[data-parte="descricao"]' },
                { nome: t("Extra header content", "Conteúdo extra do cabeçalho"), descricao: t("Optional. For example the progress of a sign-up; it stays visible when the header shrinks.", "Opcional. Por exemplo, o progresso de um cadastro; continua visível quando o cabeçalho encolhe."), seletor: '[data-parte="extra"]' },
                { nome: t("Close button", "Botão fechar"), descricao: t("Always present, top right, 36 px (44 px of touch area).", "Sempre presente, no canto superior direito, com 36 px (44 px de área de toque)."), seletor: '[data-parte="fechar"]' },
                { nome: t("Body", "Corpo"), descricao: t("The only area that scrolls.", "A única área que rola."), seletor: '[data-parte="corpo"]' },
                { nome: t("Actions", "Ações"), descricao: t("Optional, fixed at the bottom. The main action on the right, the secondary one before it; only one filled button.", "Opcional, fixa na base. A ação principal à direita e a secundária antes dela; só um botão cheio."), seletor: '[data-parte="acoes"]' },
                { nome: t("Footer note", "Nota do rodapé"), descricao: t("Optional. A discreet note under the actions, such as \"Secure environment.\".", "Opcional. Uma nota discreta embaixo das ações, como \"Ambiente seguro.\"."), seletor: '[data-parte="rodape"]' },
              ]}
            />
          ),
          atributos: (
            <div className="space-y-8">
              <TabelaDeAtributos
                legenda={t("Sobreposicao (the root)", "Sobreposicao (a raiz)")}
                atributos={[
                  { prop: "open / onOpenChange", nome: t("Open or closed", "Aberta ou fechada"), uso: "opcional", descricao: t("Controls the window from outside; without them it opens through the trigger.", "Controla a janela de fora; sem eles, abre pelo gatilho.") },
                  { prop: "confirmarAoFechar", nome: t("Ask before closing", "Perguntar antes de fechar"), uso: "condicional", descricao: t("When there is something filled in or unsaved: any way of closing asks \"Leave without saving?\".", "Quando há algo preenchido ou não salvo: qualquer forma de fechar pergunta \"Sair sem salvar?\"."), padrao: "false" },
                  { prop: "textosDaConfirmacao", nome: t("Confirmation texts", "Textos da confirmação"), uso: "opcional", descricao: t("Title, description and the two buttons of that question.", "Título, descrição e os dois botões dessa pergunta.") },
                  { prop: "bloquearFechamento", nome: t("Block closing", "Impedir de fechar"), uso: "condicional", descricao: t("While something is being sent or saved, nothing closes the window.", "Enquanto algo é enviado ou salvo, nada fecha a janela."), padrao: "false" },
                ]}
              />
              <TabelaDeAtributos
                legenda={t("SobreposicaoConteudo (the box)", "SobreposicaoConteudo (a caixa)")}
                atributos={[
                  { prop: "modelo", nome: t("Model", "Modelo"), uso: "opcional", descricao: t("\"grande\", \"extra-grande\", \"tela-cheia\", \"lateral\" or \"inferior\".", "\"grande\", \"extra-grande\", \"tela-cheia\", \"lateral\" ou \"inferior\"."), padrao: "\"grande\"" },
                  { prop: "modeloNoCelular", nome: t("Model on phone and tablet", "Modelo no celular e no tablet"), uso: "opcional", descricao: t("Another model below 1024 px: \"tela-cheia\", \"lateral\" or \"inferior\".", "Outro modelo abaixo de 1024 px: \"tela-cheia\", \"lateral\" ou \"inferior\".") },
                  { prop: "alturaFixa", nome: t("Fixed height", "Altura fixa"), uso: "opcional", descricao: t("Large and extra large dialogs always at the maximum height, so they do not jump when the content changes (steps). Without it, they follow the content.", "Janelas grande e extra grande sempre na altura máxima, para não pularem quando o conteúdo muda (etapas). Sem ela, acompanham o conteúdo."), padrao: "false" },
                  { prop: "lado", nome: t("Side", "Lado"), uso: "opcional", descricao: t("Side panel: \"direita\" or \"esquerda\".", "Painel lateral: \"direita\" ou \"esquerda\"."), padrao: "\"direita\"" },
                  { prop: "larguraDoLateral", nome: t("Side panel width", "Largura do painel lateral"), uso: "opcional", descricao: t("\"md\" (500/540 px) or \"lg\" (560/640 px).", "\"md\" (500/540 px) ou \"lg\" (560/640 px)."), padrao: "\"md\"" },
                  { prop: "rotuloFechar", nome: t("Close label", "Nome do fechar"), uso: "opcional", descricao: t("What screen readers say for the X (\"Close sign-up\").", "O que os leitores de tela dizem no X (\"Fechar cadastro\")."), padrao: "\"Fechar\"" },
                ]}
              />
              <TabelaDeAtributos
                legenda={t("SobreposicaoCabecalho (the header)", "SobreposicaoCabecalho (o cabeçalho)")}
                atributos={[
                  { prop: "titulo", nome: t("Title", "Título"), uso: "obrigatorio", descricao: t("Short; says what the window is.", "Curto; diz o que é a janela.") },
                  { prop: "etiqueta", nome: t("Tag", "Etiqueta"), uso: "opcional", descricao: t("Context above the title (P on the phone, M from 640 px).", "Contexto acima do título (P no celular, M a partir de 640 px).") },
                  { prop: "descricao", nome: t("Description", "Descrição"), uso: "opcional", descricao: t("One sentence of support.", "Uma frase de apoio.") },
                  { prop: "children", nome: t("Extra content", "Conteúdo extra"), uso: "opcional", descricao: t("Under the title: progress, tabs of the window. Parts in SobreposicaoRecolhivel disappear when the header shrinks.", "Embaixo do título: progresso, abas da janela. O que estiver em SobreposicaoRecolhivel some quando o cabeçalho encolhe.") },
                  { prop: "compactarAoRolar", nome: t("Shrink on scroll", "Encolher ao rolar"), uso: "condicional", descricao: t("With extra content: when the body scrolls, only the extra content stays (for example, the step name and the bar).", "Com conteúdo extra: quando o corpo rola, fica só o conteúdo extra (por exemplo, o nome da etapa e a barra)."), padrao: "false" },
                ]}
              />
            </div>
          ),
          variacoes: (
            <GradeDeCards colunas={{ base: 1, md: 2 }}>
              {estruturais.map((m) => (
                <Card key={m.id}>
                  <CardContent className="flex h-full flex-col gap-4 p-4 sm:p-6">
                    <Miniatura modelo={m.id} />
                    <div className="flex items-center gap-3">
                      <IconeComBase tom="informativo" tamanho="sm">{m.icone}</IconeComBase>
                      <p className="text-body font-semibold text-foreground">{m.nome}</p>
                    </div>
                    <dl className="m-0 grid gap-2 text-body-sm">
                      <div><dt className="text-label text-muted-foreground">{t("Size", "Tamanho")}</dt><dd className="m-0 text-foreground">{m.medidas}</dd></div>
                      <div><dt className="text-label text-muted-foreground">{t("For", "Para")}</dt><dd className="m-0 text-foreground">{m.uso}</dd></div>
                      <div><dt className="text-label text-muted-foreground">{t("Code", "Código")}</dt><dd className="m-0 flex flex-wrap gap-2">{m.codigos.map((c) => <Mono key={c}>{`modelo="${c}"`}</Mono>)}</dd></div>
                    </dl>
                  </CardContent>
                </Card>
              ))}
            </GradeDeCards>
          ),
          combinacoes: (
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Sign-up in steps", "Cadastro em etapas"), atributos: ['modelo="grande"', "alturaFixa", 'modeloNoCelular="lateral"', "compactarAoRolar", "confirmarAoFechar"], quando: t("Long forms: progress in the header, which shrinks on scroll; asks before closing when something was filled in.", "Formulários longos: progresso no cabeçalho, que encolhe ao rolar; pergunta antes de fechar quando algo foi preenchido."), exemplo: <div className="p-4"><CadastroEmJanela /></div> },
                { nome: t("Details of an item", "Detalhes de um item"), atributos: ['modelo="grande"', 'modeloNoCelular="inferior"'], quando: t("Reading information with one or two actions. On the phone it rises from the bottom, within thumb reach.", "Leitura de informações com uma ou duas ações. No celular sobe da parte de baixo, ao alcance do polegar."), exemplo: <div className="p-4"><DetalhesDoItem /></div> },
                { nome: t("Analysis", "Análise"), atributos: ['modelo="extra-grande"', 'modeloNoCelular="tela-cheia"'], quando: t("Numbers, charts and wide tables, without leaving the list that originated them.", "Números, gráficos e tabelas largas, sem sair da lista que os originou."), exemplo: <div className="p-4"><AnaliseEmJanela /></div> },
                { nome: t("Editing a record", "Edição de um registro"), atributos: ['modelo="lateral"', "confirmarAoFechar", "bloquearFechamento"], quando: t("Changing a row of a list while still seeing the list. Asks before discarding changes; does not close while saving.", "Mudar uma linha da lista vendo a lista. Pergunta antes de descartar alterações; não fecha enquanto salva."), exemplo: <div className="p-4"><EdicaoNoPainel /></div> },
                { nome: t("Settings", "Configurações"), atributos: ['modelo="inferior"'], quando: t("A few switches or choices. Closes by dragging the handle down, by the X or by Esc.", "Poucos interruptores ou escolhas. Fecha ao arrastar a alça para baixo, no X ou no Esc."), exemplo: <div className="p-4"><ConfiguracoesNaFolha /></div> },
              ]}
            />
          ),
          estados: (
            <div className="space-y-6">
              <MolduraDoExemplo rotulo={t("Choose a state and open the window", "Escolha um estado e abra a janela")}>
                <DemoDeEstados />
              </MolduraDoExemplo>
              <DataTable
                head={[t("Moment", "Momento"), t("What happens", "O que acontece")]}
                rows={[
                  [t("Opening", "Abrir"), t("The page darkens (300 ms) while the box comes in: large dialogs grow from 95% and rise 16 px (250 ms); the full screen and the bottom sheet rise from the bottom (400 ms); the side panel slides from the side (300 ms). Focus goes to the first field or to the box.", "A página escurece (300 ms) enquanto a caixa entra: as janelas grandes crescem de 95% e sobem 16 px (250 ms); a tela cheia e a folha inferior sobem da parte de baixo (400 ms); o painel lateral desliza da lateral (300 ms). O foco vai para o primeiro campo ou para a caixa.")],
                  [t("While open", "Aberta"), t("The page behind does not scroll and cannot be clicked; the focus stays inside; the header and the actions stay fixed and only the body scrolls.", "A página de trás não rola nem recebe clique; o foco fica dentro; o cabeçalho e as ações ficam fixos e só o corpo rola.")],
                  [t("Scrolling", "Rolar"), t("With compactarAoRolar, after 24 px the header keeps only the extra content; it comes back near the top.", "Com compactarAoRolar, depois de 24 px o cabeçalho guarda só o conteúdo extra; volta perto do topo.")],
                  [t("Closing", "Fechar"), t("Esc, click on the dark background, the X, a Cancel or Close button and, in the bottom sheet, dragging the handle down. The focus goes back to what opened the window.", "Esc, clique no fundo escuro, o X, um botão Cancelar ou Fechar e, na folha inferior, arrastar a alça para baixo. O foco volta para o que abriu a janela.")],
                  [t("Unsaved data", "Dados não salvos"), t("With confirmarAoFechar, any way of closing asks \"Leave without saving?\". \"Keep editing\" is the main button; leaving is the secondary one.", "Com confirmarAoFechar, qualquer forma de fechar pergunta \"Sair sem salvar?\". \"Continuar preenchendo\" é o botão principal; sair é o secundário.")],
                  [t("Process running", "Processo em andamento"), t("With bloquearFechamento, nothing closes until it ends; the button shows that it is working.", "Com bloquearFechamento, nada fecha até terminar; o botão mostra que está trabalhando.")],
                  [t("Less motion", "Menos movimento"), t("The box appears without sliding and the header shrinks without animation.", "A caixa aparece sem deslizar e o cabeçalho encolhe sem animação.")],
                ]}
              />
            </div>
          ),
          responsividade: (
            <div className="space-y-6">
              <DataTable
                head={[t("Model", "Modelo"), t("Phone", "Celular"), t("Tablet", "Tablet"), t("Computer", "Computador")]}
                rows={[
                  [t("Large dialog", "Janela grande"), t("Screen width minus 32 px on each side; better with modeloNoCelular", "Largura da tela menos 32 px de cada lado; melhor com modeloNoCelular"), t("Up to 840 px, centred", "Até 840 px, centralizada"), t("840 px, up to 90% of the height", "840 px, até 90% da altura")],
                  [t("Extra large", "Extra grande"), t("Use modeloNoCelular=\"tela-cheia\"", "Use modeloNoCelular=\"tela-cheia\""), t("Screen minus 32 px on each side", "Tela menos 32 px de cada lado"), t("1200 px, up to the screen minus 32 px above and below", "1200 px, até a tela menos 32 px em cima e embaixo")],
                  [t("Full screen", "Tela cheia"), t("Whole screen", "Tela inteira"), t("Whole screen", "Tela inteira"), t("Whole screen", "Tela inteira")],
                  [t("Side panel", "Painel lateral"), t("Whole screen", "Tela inteira"), "500 / 560 px", "540 / 640 px"],
                  [t("Bottom sheet", "Folha inferior"), t("Full width, up to 92% of the height", "Largura toda, até 92% da altura"), t("640 px, centred", "640 px, centralizada"), t("640 px, centred", "640 px, centralizada")],
                ]}
              />
              <TextoDaParte>
                <p>{t(
                  "Changing model with the screen: modeloNoCelular switches the model below 1024 px. The content and the anatomy stay the same, so nothing has to be built twice. Open the sign-up in the Combinations part on a phone to see the side panel; on the computer it is the large dialog.",
                  "Troca de modelo pela tela: modeloNoCelular muda o modelo abaixo de 1024 px. O conteúdo e a anatomia continuam os mesmos, então nada precisa ser feito duas vezes. Abra o cadastro da parte Combinações no celular para ver o painel lateral; no computador ele é a janela grande.",
                )}</p>
              </TextoDaParte>
            </div>
          ),
          acessibilidade: (
            <ListaVerificada
              itens={[
                t("A dialog with aria-modal, named by the title and described by the description (built in).", "Diálogo com aria-modal, com o nome do título e a descrição ligados (já vem pronto)."),
                t("Focus trapped inside while open and returned to the trigger on close (built in).", "Foco preso dentro enquanto aberta e devolvido ao gatilho ao fechar (já vem pronto)."),
                t("Esc closes; Tab and Shift+Tab cycle inside (built in).", "Esc fecha; Tab e Shift+Tab circulam por dentro (já vem pronto)."),
                t("The X has a name that says what closes (rotuloFechar): the page chooses the text.", "O X tem um nome que diz o que fecha (rotuloFechar): a página escolhe o texto."),
                t("Dragging the bottom sheet is never the only way: the X and Esc also close it.", "Arrastar a folha inferior nunca é o único jeito: o X e o Esc também fecham."),
                t("When the header shrinks, the title stays available to screen readers; hidden parts leave the reading order.", "Quando o cabeçalho encolhe, o título continua disponível para os leitores de tela; as partes escondidas saem da ordem de leitura."),
                t("Touch targets of at least 44 px; text contrast of at least 4.5:1.", "Alvos de toque de pelo menos 44 px; contraste de texto de pelo menos 4,5:1."),
                t("Respects less motion: no sliding, no shrinking animation.", "Respeita menos movimento: sem deslizar e sem animação ao encolher."),
              ]}
            />
          ),
          "boas-praticas": (
            <BoasPraticas
              faca={[
                t("Choose the model by the task, not by the content: the same form can be a large dialog on the computer and a side panel on the phone.", "Escolha o modelo pela tarefa, não pelo conteúdo: o mesmo formulário pode ser janela grande no computador e painel lateral no celular."),
                t("Keep one filled button per window, on the right of the actions.", "Mantenha um só botão cheio por janela, à direita das ações."),
                t("Ask before closing whenever something filled in would be lost.", "Pergunte antes de fechar sempre que algo preenchido for se perder."),
                t("Use a dedicated page when the content needs its own address, is very long or is the main task of the area.", "Use uma página própria quando o conteúdo precisa de endereço, é muito longo ou é a tarefa principal da área."),
              ]}
              naoFaca={[
                t("Open a window on top of another window.", "Abrir uma janela em cima de outra."),
                t("Hide the X or remove the other ways of closing.", "Esconder o X ou tirar as outras formas de fechar."),
                t("Put navigation to other pages inside the window.", "Colocar navegação para outras páginas dentro da janela."),
                t("Use full screen for a short task: it hides the context for nothing.", "Usar tela cheia para uma tarefa curta: esconde o contexto à toa."),
              ]}
            />
          ),
          exemplos: (
            <div className="space-y-6">
              <TextoDaParte><p>{t("Each example is a working composition, built only with components of this design system.", "Cada exemplo é uma composição que funciona, montada só com componentes deste design system.")}</p></TextoDaParte>
              <GradeDeCards colunas={{ base: 1, md: 2 }}>
                {[
                  { icone: <ClipboardList aria-hidden />, titulo: t("Sign-up in 9 steps", "Cadastro em 9 etapas"), texto: t("Large dialog on the computer, side panel on the phone; progress in the header, which shrinks on scroll.", "Janela grande no computador, painel lateral no celular; progresso no cabeçalho, que encolhe ao rolar."), demo: <CadastroEmJanela /> },
                  { icone: <Eye aria-hidden />, titulo: t("Details of an order", "Detalhes de um pedido"), texto: t("Large dialog sized by the content; bottom sheet on the phone.", "Janela grande do tamanho do conteúdo; folha inferior no celular."), demo: <DetalhesDoItem /> },
                  { icone: <BarChart3 aria-hidden />, titulo: t("Analysis of numbers", "Análise de números"), texto: t("Extra large dialog; full screen on the phone.", "Janela extra grande; tela cheia no celular."), demo: <AnaliseEmJanela /> },
                  { icone: <PencilLine aria-hidden />, titulo: t("Editing a contact", "Edição de um contato"), texto: t("Side panel that asks before discarding changes.", "Painel lateral que pergunta antes de descartar alterações."), demo: <EdicaoNoPainel /> },
                  { icone: <SlidersHorizontal aria-hidden />, titulo: t("Notification settings", "Configuração de avisos"), texto: t("Bottom sheet with switches; drag the handle to close.", "Folha inferior com interruptores; arraste a alça para fechar."), demo: <ConfiguracoesNaFolha /> },
                ].map((e) => (
                  <Card key={e.titulo}>
                    <CardContent className="flex h-full flex-col gap-4 p-4 sm:p-6">
                      <div className="flex items-start gap-3">
                        <IconeComBase tom="informativo">{e.icone}</IconeComBase>
                        <div className="min-w-0">
                          <p className="text-body font-semibold text-foreground">{e.titulo}</p>
                          <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{e.texto}</p>
                        </div>
                      </div>
                      <div className="mt-auto flex justify-end">{e.demo}</div>
                    </CardContent>
                  </Card>
                ))}
              </GradeDeCards>
            </div>
          ),
          especificacoes: (
            <DataTable
              head={[t("Item", "Item"), t("Value", "Valor")]}
              rows={[
                [t("Header side spacing", "Respiro lateral do cabeçalho, corpo e ações"), t("16 px on the phone, 32 px from 640 px", "16 px no celular, 32 px a partir de 640 px")],
                [t("Header top spacing", "Respiro de cima do cabeçalho"), t("16 px on the phone, 20 px from 640 px", "16 px no celular, 20 px a partir de 640 px")],
                [t("Header gradient", "Degradê do cabeçalho"), t("24 px, over the body", "24 px, por cima do corpo")],
                [t("Tag → title", "Etiqueta → título"), "8 px"],
                [t("Title → extra content", "Título → conteúdo extra"), t("16 px (0 when shrunk)", "16 px (0 quando encolhido)")],
                [t("Tag", "Etiqueta"), t("P (24 px) on the phone, M (28 px) from 640 px", "P (24 px) no celular, M (28 px) a partir de 640 px")],
                [t("Title", "Título"), t("20 px (text-h4) on the phone, 32 px (text-h2) from 640 px", "20 px (text-h4) no celular, 32 px (text-h2) a partir de 640 px")],
                [t("Step name (extra content)", "Nome da etapa (conteúdo extra)"), t("16 px (text-body) on the phone, 18 px (text-subtitle) from 640 px: always smaller than the title", "16 px (text-body) no celular, 18 px (text-subtitle) a partir de 640 px: sempre menor que o título")],
                [t("\"Step X of N\"", "\"Etapa X de N\""), t("12 px (text-label), uppercase", "12 px (text-label), em maiúsculas")],
                [t("Description", "Descrição"), t("12 px (text-label) on the phone, 14 px (text-body-sm) from 640 px", "12 px (text-label) no celular, 14 px (text-body-sm) a partir de 640 px")],
                [t("Progress bar", "Barra de progresso"), t("the full width of the area, up to the body margin", "a largura toda da área, até a margem do corpo")],
                [t("Corners", "Cantos"), t("16 px (rounded-2xl) on dialogs and the bottom sheet; 24 px (rounded-xl) on the inner side of the side panel", "16 px (rounded-2xl) nas janelas e na folha inferior; 24 px (rounded-xl) no lado de dentro do painel lateral")],
                [t("Elevation", "Elevação"), "--shadow-xl"],
                [t("Background", "Fundo"), "bg-sobreposicao"],
                [t("Header band", "Faixa do cabeçalho e das ações"), "--painel-lateral-faixa"],
                [t("Motion", "Movimento"), "--duration-normal, --duration-slow, --ease-out"],
                [t("Shrink on scroll", "Encolher ao rolar"), t("after 24 px; back below 4 px", "depois de 24 px; volta abaixo de 4 px")],
                [t("Change of model", "Troca de modelo"), t("below 1024 px", "abaixo de 1024 px")],
              ]}
            />
          ),
        }}
      />
    </div>
  );
}
