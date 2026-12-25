import React, { useState } from "react";
import { Building2, CircleCheck, Hourglass, Laptop, Send, Store, Trash2, User } from "lucide-react";
import { useI18n } from "../../i18n";
import { SectionBlock, ShowcaseCard } from "./shared/SectionBlock";
import { SecaoListaDeOpcoes } from "./shared/SecaoListaDeOpcoes";
import { DataTable, Mono, SubTitle } from "./shared/Guidance";
import { LinhaDeLista } from "../ui/linha-de-lista";
import { Campo, CampoDeCnpj, CampoDeLinkedin, CampoDeSite, CampoDeTelefone, GradeDeCampos, ResumoDeErros, cnpjValido } from "../ui/campo";
import { CampoDeCep, type EnderecoDoCep } from "../ui/campo-de-cep";
import { CampoDeEmail } from "../ui/campo-de-email";
import { CampoEstadoCidade } from "../ui/campo-estado-cidade";
import { CampoDeBusca } from "../ui/campo-de-busca";
import { CampoCopiavel } from "../ui/campo-copiavel";
import { CampoDeHorario } from "../ui/campo-de-horario";
import { CampoDeEmails } from "../ui/campo-de-emails";
import { GrupoDeChipsFiltraveis } from "../ui/chip-filtravel";
import { GrupoDeCartoesDeEscolha, CartaoDeEscolha } from "../ui/cartao-de-escolha";
import { EscolhaObrigatoriaDemo, opcoesDeExemplo } from "./shared/EscolhaObrigatoriaDemo";
import { BotaoDeEnvio, type EstadoDoEnvio } from "../ui/botao-de-envio";
import { TabelaAdaptavel } from "../ui/tabela-adaptavel";
import { ChipDeEstado } from "../ui/chip-de-estado";
import { Button } from "../ui/button";
import { AcoesDoCard } from "../ui/acoes-do-card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { EstadoVazio } from "../ui/estado-vazio";
import { Calendar } from "../ui/calendar";
import { CampoDeEndereco, type SugestaoDeEndereco } from "../ui/campo-de-endereco";
import { SecaoCamposComAfixo, SecaoEscolhaOrdenada, SecaoEscalaDeNotas } from "./shared/LacunasDocs";
import { SecaoCaixaDeConsentimento } from "./shared/SecaoCaixaDeConsentimento";
import { SecaoCampoComBotao } from "./shared/SecaoCampoComBotao";
import { SecaoItemMarcavel, SecaoTabelaLinhaAtual } from "./shared/PecasDoProdutoDocs";

/* Campos: o campo padrão, e-mail com sugestão, estado e cidade, máscaras, busca, copiar, vários e-mails,
   chips de filtro, cartões de escolha, botão com estados de envio e a tabela que se adapta. */

/* Cidades de exemplo para a demonstração (o produto usa a lista do IBGE). */
const CIDADES_DE_EXEMPLO: Record<string, string[]> = {
  PR: ["Curitiba", "Londrina", "Maringá", "Ponta Grossa"],
  SP: ["Campinas", "Santos", "São Paulo"],
  SC: ["Blumenau", "Florianópolis", "Joinville"],
};
const carregarCidadesDeExemplo = (uf: string) =>
  new Promise<string[]>(resolve => window.setTimeout(() => resolve(CIDADES_DE_EXEMPLO[uf] ?? ["Capital (exemplo)"]), 500));

function DemoCampos() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [uf, setUf] = useState("");
  const [cidade, setCidade] = useState("");
  const [nome, setNome] = useState("");
  const [enviado, setEnviado] = useState(false);
  const erroNome = enviado && nome.trim().length < 2 ? t("Enter your full name.", "Informe seu nome completo.") : null;
  const erroCnpj = cnpj && cnpj.replace(/\D/g, "").length === 14 && !cnpjValido(cnpj) ? t("This CNPJ doesn't exist. Check the numbers.", "Este CNPJ não existe. Confira os números.") : null;
  const erroEmail = enviado && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? t("Enter an e-mail like name@example.com.", "Informe um e-mail como nome@exemplo.com.") : null;
  const erroLocal = enviado && (!uf || !cidade) ? (!uf ? t("Choose the state (UF) and then the city.", "Escolha a UF e depois a cidade.") : t("Choose the city.", "Escolha a cidade.")) : null;
  const erros = [erroNome && { id: "demo-nome", rotulo: t("Full name", "Nome completo"), mensagem: erroNome }, erroEmail && { id: "demo-email", rotulo: "E-mail", mensagem: erroEmail }, erroLocal && { id: "demo-local", rotulo: t("State (UF) and city", "UF e cidade"), mensagem: erroLocal }].filter(Boolean) as { id: string; rotulo: string; mensagem: string }[];
  return (
    <ShowcaseCard>
      <form noValidate onSubmit={e => { e.preventDefault(); setEnviado(true); }} className="grid gap-y-(--espaco-entre-campos)">
        <p className="text-body-sm text-muted-foreground">{t("Field(s) marked with (*) are required.", "Campo(s) marcado(s) com (*) são obrigatório(s).").split("*").flatMap((parte, i) => (i === 0 ? [parte] : [<span key={i} className="text-primary-text">*</span>, parte]))}</p>
        {erros.length >= 2 && <ResumoDeErros erros={erros} titulo={t(`Check ${erros.length} fields before continuing`, `Confira ${erros.length} campos antes de continuar`)} />}
        <GradeDeCampos>
          <Campo id="demo-nome" rotulo={t("Full name", "Nome completo")} obrigatorio autoComplete="name" value={nome} onChange={e => setNome(e.target.value)} erro={erroNome} />
          <CampoDeEmail id="demo-email" rotulo="E-mail" obrigatorio valor={email} onValorChange={setEmail} erro={erroEmail} ajuda={t("Type “ana@g” to see the suggestions.", "Digite “ana@g” para ver as sugestões.")} />
          <CampoDeTelefone rotulo={t("Phone / WhatsApp", "Telefone / WhatsApp")} valor={tel} onValorChange={setTel} />
          <CampoDeCnpj rotulo="CNPJ" valor={cnpj} onValorChange={setCnpj} erro={erroCnpj} ajuda={t("Only the numbers; the mask is automatic.", "Só os números; a máscara é automática.")} />
          <Campo rotulo={t("Message", "Mensagem")} inteiro>
            {p => <Textarea {...p} maxLength={500} contador className="bg-card text-body" />}
          </Campo>
        </GradeDeCampos>
        <div id="demo-local" tabIndex={-1} className="outline-none"><CampoEstadoCidade uf={uf} cidade={cidade} onChange={(u, c) => { setUf(u); setCidade(c); }} carregarCidades={carregarCidadesDeExemplo} obrigatorio erro={erroLocal} /></div>
        <AcoesDoCard divisor={false}><Button type="submit">{t("Check form", "Conferir formulário")}</Button></AcoesDoCard>
      </form>
    </ShowcaseCard>
  );
}

function DemoBusca() {
  const { t } = useI18n();
  const [busca, setBusca] = useState("");
  const nomes = ["Ana Ribeiro", "Bruno Lima", "Carla Souza", "Daniel Prado", "Elisa Martins"];
  const achados = nomes.filter(n => n.toLowerCase().includes(busca.toLowerCase()));
  return (
    <ShowcaseCard className="grid gap-4">
      <CampoDeBusca valor={busca} onValorChange={setBusca} rotulo={t("Search partners", "Buscar parceiros")} resultados={achados.length} />
      {achados.length ? (
        <ul className="divide-y divide-border">
          {achados.map(n => <LinhaDeLista as="li" key={n} titulo={n} />)}
        </ul>
      ) : (
        <EstadoVazio tamanho="sm" nivel={3} titulo={t("No partner with this name", "Nenhum parceiro com este nome")} descricao={t("Check the spelling or search by surname.", "Confira a grafia ou busque pelo sobrenome.")} acoes={<Button variant="outline" onClick={() => setBusca("")}>{t("Clear search", "Limpar busca")}</Button>} />
      )}
    </ShowcaseCard>
  );
}

function DemoHorario() {
  const { t } = useI18n();
  const [hora, setHora] = useState("");
  return (
    <ShowcaseCard className="max-w-md">
      <CampoDeHorario rotulo={t("Meeting time", "Horário da reunião")} valor={hora} onValorChange={setHora} indisponiveis={["09:00", "09:15", "14:30"]} obrigatorio />
    </ShowcaseCard>
  );
}

function DemoEmails() {
  const { t } = useI18n();
  const [para, setPara] = useState<string[]>(["ana@exemplo.com", "bruno@exemplo"]);
  return (
    <ShowcaseCard className="grid gap-2">
      <Label htmlFor="demo-para" className="text-body-sm font-semibold">{t("To", "Para")}</Label>
      <CampoDeEmails id="demo-para" valor={para} onValorChange={setPara} aria-describedby="demo-para-ajuda" />
      <p id="demo-para-ajuda" className="text-body-sm text-muted-foreground">{t("Press Enter, comma or space after each e-mail. You can paste a list.", "Aperte Enter, vírgula ou espaço depois de cada e-mail. Dá para colar uma lista.")}</p>
    </ShowcaseCard>
  );
}

function DemoChips() {
  const { t } = useI18n();
  const [valor, setValor] = useState<string[]>(["novas"]);
  return (
    <ShowcaseCard>
      <GrupoDeChipsFiltraveis
        rotulo={t("Filter by status", "Filtrar por status")}
        valor={valor}
        onValorChange={setValor}
        opcoes={[
          { valor: "novas", rotulo: t("New", "Novas"), contagem: 3 },
          { valor: "lidas", rotulo: t("Read", "Lidas"), contagem: 12 },
          { valor: "respondidas", rotulo: t("Answered", "Respondidas") },
          { valor: "arquivadas", rotulo: t("Archived", "Arquivadas") },
        ]}
      />
    </ShowcaseCard>
  );
}

function DemoEscolha() {
  const { t } = useI18n();
  const [v, setV] = useState("digital");
  return (
    <ShowcaseCard>
      <p id="demo-negocio" className="mb-4 text-body-sm font-semibold text-foreground">{t("My business is…", "Meu negócio é…")}</p>
      <GrupoDeCartoesDeEscolha aria-labelledby="demo-negocio" value={v} onValueChange={setV} colunas={2}>
        <CartaoDeEscolha valor="digital" icone={<Laptop />} titulo={t("A digital product or service", "Um produto ou serviço digital")} descricao={t("SaaS, e-commerce, app, system", "SaaS, e-commerce, aplicativo, sistema")} />
        <CartaoDeEscolha valor="fisico" icone={<Store />} titulo={t("A physical business", "Um negócio físico")} descricao={t("Clinics, salons, restaurants, hotels", "Clínicas, salões, restaurantes, hotéis")} />
        <CartaoDeEscolha valor="ambos" icone={<Building2 />} titulo={t("Physical and digital", "Físico e digital")} descricao={t("Store and online channels together", "Loja e canais on-line juntos")} />
        <CartaoDeEscolha valor="pessoa" icone={<User />} titulo={t("I'm a professional", "Sou profissional autônomo")} descricao={t("Consulting, services, freelance", "Consultoria, serviços, freelance")} desabilitado />
      </GrupoDeCartoesDeEscolha>
    </ShowcaseCard>
  );
}

function DemoBotoes() {
  const { t } = useI18n();
  const [estado, setEstado] = useState<EstadoDoEnvio>("parado");
  const [falhar, setFalhar] = useState(false);
  const enviar = () => {
    setEstado("enviando");
    window.setTimeout(() => { setEstado(falhar ? "erro" : "feito"); setFalhar(f => !f); }, 1400);
  };
  return (
    <ShowcaseCard className="grid gap-4">
      <p className="text-body-sm text-muted-foreground">{t("Click: sending, then sent with a check, then back. Every second click fails, to show “Try again”.", "Clique: enviando, depois enviado com check, depois volta. Um clique sim, outro não, a demonstração falha, para mostrar o “Tentar de novo”.")}</p>
      <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center">
        <BotaoDeEnvio estado={estado} onClick={enviar} onVoltar={() => setEstado("parado")} icone={<Send aria-hidden />}>{t("Notify me", "Quero ser avisado")}</BotaoDeEnvio>
        <Button variant="exclusao-contorno"><Trash2 aria-hidden />{t("Delete announcement", "Excluir comunicado")}</Button>
      </div>
    </ShowcaseCard>
  );
}

type Parceiro = { nome: string; especialidade: string; cidade: string; desde: string; estado: "ativo" | "analise" };
const PARCEIROS: Parceiro[] = [
  { nome: "Parceira de exemplo 1", especialidade: "UX Research", cidade: "Curitiba", desde: "03/2026", estado: "ativo" },
  { nome: "Parceiro de exemplo 2", especialidade: "Engenharia de dados", cidade: "Florianópolis", desde: "07/2026", estado: "analise" },
  { nome: "Parceira de exemplo 3", especialidade: "Design de serviços", cidade: "São Paulo", desde: "10/2026", estado: "ativo" },
];

function DemoTabela() {
  const { t } = useI18n();
  return (
    <TabelaAdaptavel
      legenda={t("Partners (example data)", "Parceiros (dados de exemplo)")}
      mostrarLegenda
      linhas={PARCEIROS}
      chave={p => p.nome}
      colunas={[
        { id: "nome", titulo: t("Name", "Nome"), celula: p => p.nome, principal: true },
        { id: "esp", titulo: t("Specialty", "Especialidade"), celula: p => p.especialidade },
        { id: "cidade", titulo: t("City", "Cidade"), celula: p => p.cidade, prioridade: 3 },
        { id: "desde", titulo: t("Since", "Desde"), celula: p => p.desde, prioridade: 2, alinhar: "fim" },
        { id: "estado", titulo: "Status", celula: p => <ChipDeEstado tom={p.estado === "ativo" ? "sucesso" : "aviso"} icone={p.estado === "ativo" ? <CircleCheck /> : <Hourglass />}>{p.estado === "ativo" ? t("Active", "Ativo") : t("In review", "Em análise")}</ChipDeEstado> },
      ]}
      acoes={() => <Button variant="outline" size="sm">{t("Open", "Abrir")}</Button>}
      larguraDasAcoes={96}
    />
  );
}

function DemoCalendario() {
  const [data, setData] = useState<Date | undefined>(new Date(2026, 10, 27));
  return (
    <ShowcaseCard>
      <div className="mx-auto w-full rounded-xl border border-border bg-card sm:w-fit">
        <Calendar mode="single" selected={data} onSelect={setData} defaultMonth={new Date(2026, 10, 1)} />
      </div>
    </ShowcaseCard>
  );
}

/* Exemplo do CampoDeEndereco sem chamar serviço nenhum: uma lista de exemplo filtrada, com uma espera de 400 ms para
   mostrar o "Procurando…". No produto, passe a busca de verdade (por exemplo, buscaNoPhoton()). */
const ENDERECOS_DE_EXEMPLO: SugestaoDeEndereco[] = [
  { id: "1", titulo: "Rua XV de Novembro, 700", linha: "Centro, Curitiba - PR, 80020-310" },
  { id: "2", titulo: "Rua Comendador Araújo, 143", linha: "Centro, Curitiba - PR, 80420-000" },
  { id: "3", titulo: "Avenida Sete de Setembro, 2775", linha: "Rebouças, Curitiba - PR, 80230-010" },
  { id: "4", titulo: "Rua Mateus Leme, 1200", linha: "Centro Cívico, Curitiba - PR, 80530-010" },
  { id: "5", titulo: "Praça Tiradentes", linha: "Centro, Curitiba - PR" },
];
const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function buscaDeExemplo(texto: string, sinal: AbortSignal) {
  return new Promise<SugestaoDeEndereco[]>((resolve, reject) => {
    const id = window.setTimeout(() => resolve(ENDERECOS_DE_EXEMPLO.filter((e) => semAcento(`${e.titulo} ${e.linha}`).includes(semAcento(texto)))), 400);
    sinal.addEventListener("abort", () => { window.clearTimeout(id); reject(new DOMException("cancelado", "AbortError")); });
  });
}
function DemoEndereco() {
  const [valor, setValor] = useState("");
  return (
    <ShowcaseCard>
    <div className="max-w-xl">
      <CampoDeEndereco
        rotulo="Endereço"
        valor={valor}
        onValorChange={setValor}
        buscar={buscaDeExemplo}
        placeholder="Pesquise o endereço ou o nome do local"
        ajuda="Confira o número e acrescente o complemento, se precisar. Exemplo: digite “rua” ou “centro”."
      />
    </div>
    </ShowcaseCard>
  );
}

/* Borda do campo: o mesmo contorno suave em todo campo do DS (texto, área de texto, seleção, combobox, data, telefone,
   e-mail, busca, senha, código, caixa de marcar, opção e o campo do campo com botão). Só campos: cards, menus,
   botões, a cápsula do campo com botão, caixas de opções e chips continuam com o próprio contorno. */
/* Campos com formato próprio: o que fica fixo dentro do campo não entra no valor; embaixo, o valor que o formulário
   recebe, só para a demonstração. */
function DemoFormatos() {
  const { t } = useI18n();
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [site, setSite] = useState("");
  const valores: [string, string][] = [
    [t("Phone", "Telefone"), tel ? `+55 ${tel}` : "—"],
    ["E-mail", email || "—"],
    ["LinkedIn", linkedin ? `https://www.linkedin.com/in/${linkedin}` : "—"],
    [t("Website", "Site"), site ? `https://${site}` : "—"],
  ];
  return (
    <ShowcaseCard>
      <div className="grid gap-y-(--espaco-entre-campos)">
        <GradeDeCampos>
          <CampoDeTelefone rotulo={t("Phone", "Telefone")} valor={tel} onValorChange={setTel} />
          <CampoDeEmail rotulo="E-mail" valor={email} onValorChange={setEmail} />
          <CampoDeLinkedin rotulo="LinkedIn" opcional valor={linkedin} onValorChange={setLinkedin} />
          <CampoDeSite rotulo={t("Website", "Site")} opcional valor={site} onValorChange={setSite} />
        </GradeDeCampos>
        <div className="rounded-md border border-border p-4">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("What the form receives", "O que o formulário recebe")}</p>
          <dl className="m-0 mt-2 grid gap-x-4 gap-y-1 text-body-sm sm:grid-cols-[auto_minmax(0,1fr)]">
            {valores.map(([rotulo, valor]) => (
              <React.Fragment key={rotulo}>
                <dt className="text-muted-foreground">{rotulo}</dt>
                <dd className="m-0 min-w-0 break-words font-[family-name:var(--font-mono)] text-foreground">{valor}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
      </div>
    </ShowcaseCard>
  );
}

/* Exemplo do CampoDeCep sem chamar serviço nenhum: qualquer CEP de 8 números devolve um endereço de exemplo depois de
   600 ms, e 00000-000 mostra o CEP não encontrado. No produto, passe a busca de verdade (por exemplo, buscaNoViaCep()). */
function buscaDeCepDeExemplo(cep: string, sinal: AbortSignal) {
  return new Promise<EnderecoDoCep | null>((resolve, reject) => {
    const espera = window.setTimeout(() => resolve(cep === "00000000" ? null : { cep, logradouro: "Rua das Araucárias (exemplo)", bairro: "Centro", cidade: "Curitiba", uf: "PR" }), 600);
    sinal.addEventListener("abort", () => { window.clearTimeout(espera); reject(new DOMException("abortado", "AbortError")); });
  });
}

function DemoCep() {
  const { t } = useI18n();
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [bairro, setBairro] = useState("");
  const [uf, setUf] = useState("");
  const [cidade, setCidade] = useState("");
  const preencher = (e: EnderecoDoCep) => { setRua(e.logradouro); setBairro(e.bairro); setUf(e.uf); setCidade(e.cidade); };
  return (
    <ShowcaseCard>
      <GradeDeCampos className="max-w-2xl">
        <CampoDeCep inteiro valor={cep} onValorChange={setCep} buscar={buscaDeCepDeExemplo} onEndereco={preencher} textos={{ encontrado: t("Address filled in", "Endereço preenchido"), confira: t("Check number and complement.", "Confira número e complemento.") }} ajuda={t("Type any 8 numbers, like 80000-000. 00000-000 shows the not-found state.", "Digite 8 números quaisquer, como 80000-000. 00000-000 mostra o CEP não encontrado.")} />
        <Campo rotulo={t("Street", "Endereço")} inteiro autoComplete="address-line1" value={rua} onChange={e => setRua(e.target.value)} placeholder={t("Street, avenue…", "Rua, avenida…")} />
        <Campo rotulo={t("Number", "Número")} inputMode="numeric" autoComplete="off" value={numero} onChange={e => setNumero(e.target.value)} />
        <Campo rotulo={t("Complement", "Complemento")} opcional autoComplete="address-line2" value={complemento} onChange={e => setComplemento(e.target.value)} placeholder={t("Apartment, room…", "Apartamento, sala…")} />
        <Campo rotulo={t("Neighbourhood", "Bairro")} inteiro autoComplete="off" value={bairro} onChange={e => setBairro(e.target.value)} />
        <CampoEstadoCidade className="col-span-full" uf={uf} cidade={cidade} onChange={(u, c) => { setUf(u); setCidade(c); }} carregarCidades={carregarCidadesDeExemplo} />
      </GradeDeCampos>
    </ShowcaseCard>
  );
}

/* O espaço entre campos: um padrão só, por token, que muda com o tamanho da tela. */
function EspacoEntreCampos() {
  const { t } = useI18n();
  return (
    <div className="space-y-4">
      <SubTitle>{t("Space between fields", "Espaço entre campos")}</SubTitle>
      <p className="text-body-sm text-muted-foreground">
        {t(
          "Every form uses the same space between fields, from two tokens: one between a field and the next (one under the other) and one between two fields side by side. Between one field and the next it is 24 px on every screen; side by side, the space grows on the computer, where the screen has more room. Both are multiples of 8. GradeDeCampos already uses them; in a form without the grid, use gap-y-(--espaco-entre-campos) or space-y-(--espaco-entre-campos).",
          "Todo formulário usa o mesmo espaço entre campos, por dois tokens: um entre um campo e o próximo (um embaixo do outro) e outro entre dois campos lado a lado. Entre um campo e o próximo são 24 px em todas as telas; lado a lado, o espaço cresce no computador, onde a tela tem mais espaço. Os dois são múltiplos de 8. A GradeDeCampos já usa os dois; num formulário sem a grade, use gap-y-(--espaco-entre-campos) ou space-y-(--espaco-entre-campos).",
        )}
      </p>
      <DataTable
        head={[t("Token", "Token"), t("Phone and tablet", "Celular e tablet"), t("Computer (1024 px or more)", "Computador (1024 px ou mais)"), t("Where", "Onde")]}
        rows={[
          [<Mono>--espaco-entre-campos</Mono>, "24 px", "24 px", t("Between a field and the next, one under the other (label, field, help and error count as one field).", "Entre um campo e o próximo, um embaixo do outro (rótulo, campo, ajuda e erro contam como um campo só).")],
          [<Mono>--espaco-entre-colunas-de-campos</Mono>, "16 px", "24 px", t("Between two fields side by side (for example, number and complement, or UF and city).", "Entre dois campos lado a lado (por exemplo, número e complemento, ou UF e cidade).")],
        ]}
      />
    </div>
  );
}

function BordaDoCampo() {
  const { t } = useI18n();
  return (
    <div className="space-y-4">
      <SubTitle>{t("Field border and states", "Borda e estados do campo")}</SubTitle>
      <p className="text-body-sm text-muted-foreground">
        {t(
          "Every field has the same soft border: light grey, 2 px, on a white field. It is a token, so a change reaches every field at once. The states change that same border, never a second ring outside: when the field is selected, the border turns dark grey and the background light grey; with an error, the border turns red and the label too, with the message below. Hovering changes nothing. It is the same in every type of field: text, text area, select, combobox, date, password, state and city, code, search, checkbox and radio.",
          "Todo campo tem a mesma borda suave: cinza claro, com 2 px, sobre o campo branco. Ela é um token, e uma mudança chega a todos os campos de uma vez. Os estados mudam essa mesma borda, nunca um segundo anel por fora: com o campo selecionado, a borda fica cinza escura e o fundo, cinza claro; com erro, a borda fica vermelha, o rótulo também, e a mensagem vem embaixo. Passar o mouse não muda nada. É igual em todo tipo de campo: texto, área de texto, seleção, combobox, data, senha, UF e cidade, código, busca, caixa de marcar e opção.",
        )}
      </p>
      <div role="group" aria-label={t("Field states", "Estados do campo")} className="grid gap-6 sm:grid-cols-3">
        <Campo rotulo={t("At rest", "Em repouso")} placeholder={t("Your name", "Seu nome")} autoComplete="off" />
        {/* Mostra o estado selecionado sem precisar do foco: as mesmas cores do foco, fixas, só nesta demonstração. */}
        <Campo rotulo={t("Selected", "Selecionado")} defaultValue="Ana Lima" autoComplete="off" className="border-[var(--campo-borda-foco)] bg-[var(--campo-fundo-foco)] dark:bg-[var(--campo-fundo-foco)]" ajuda={t("Click a field to see it for real.", "Clique num campo para ver de verdade.")} />
        <Campo rotulo={t("With error", "Com erro")} obrigatorio placeholder={t("Your e-mail", "Seu e-mail")} autoComplete="off" erro={t("Enter your e-mail.", "Informe seu e-mail.")} />
      </div>
      <DataTable
        head={[t("Token or state", "Token ou estado"), t("Value", "Valor"), t("Where", "Onde")]}
        rows={[
          [<Mono>--input-borda</Mono>, t("#E9E9EC (light) · graphite 700 (dark)", "#E9E9EC (claro) · grafite 700 (escuro)"), t("Form fields only: text field, text area, select, combobox, date, phone, e-mail, search, password, code, checkbox, radio, the field of the field with button and the rating scale boxes and the panel search button. Class border-input-borda.", "Só campos de formulário: campo de texto, área de texto, seleção, combobox, data, telefone, e-mail, busca, senha, código, caixa de marcar, opção (radio), o campo do campo com botão e as caixas da escala de notas e o botão de busca do painel. Classe border-input-borda.")],
          [<Mono>--input-borda-largura</Mono>, "2 px", t("Width of the same fields. Class border-(length:--input-borda-largura); in plain CSS, var(--input-borda-largura).", "Largura dos mesmos campos. Classe border-(length:--input-borda-largura); em CSS puro, var(--input-borda-largura).")],
          [t("Selected (in focus)", "Selecionado (em foco)"), t("The border itself in --campo-borda-foco (graphite 500 in light, graphite 300 in dark) and the background in --campo-fundo-foco (light grey). No ring outside.", "A própria borda em --campo-borda-foco (grafite 500 no claro, grafite 300 no escuro) e o fundo em --campo-fundo-foco (cinza claro). Sem anel por fora."), t("While the person types or chooses (also with the select list open). Graphite, not the brand colour, so it is never confused with the error. Contrast of the border: 7.5:1 on white.", "Enquanto a pessoa digita ou escolhe (também com a lista da seleção aberta). Grafite, e não a cor da marca, para nunca ser confundido com o erro. Contraste da borda: 7,5:1 no branco.")],
          [t("Error", "Erro"), t("The border itself in --error, 2 px; the background stays white; label in the error colour; message below the field", "A própria borda em --error, com 2 px; o fundo continua branco; rótulo na cor do erro; mensagem embaixo do campo"), t("aria-invalid, on every empty required field after the person taps the button; the message says how to fix it. In focus, the border stays red.", "aria-invalid, em todo campo obrigatório vazio depois que a pessoa toca no botão; a mensagem diz como corrigir. Em foco, a borda continua vermelha.")],
          [t("Hover", "Passar o mouse"), t("No change", "Nada muda"), t("The field only changes when it is selected or has an error.", "O campo só muda quando é selecionado ou tem erro.")],
          [t("Disabled", "Desativado"), t("--border-strong border and 50% opacity", "Borda --border-strong e opacidade de 50%"), t("The field cannot be used.", "O campo não pode ser usado.")],
          [<Mono>--input</Mono>, "#B0B8C4", t("Outline button, chip, toggle and the switch when off (they are not fields). Cards, menus, buttons, the ordered choice, form option boxes and the field-with-button capsule keep their own outline.", "Botão de contorno, chip, alternador e interruptor desligado (não são campos). Cards, menus, botões, a escolha ordenada, as caixas de opções de formulário e a cápsula do campo com botão continuam com o próprio contorno.")],
        ]}
      />
      <p className="text-body-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{t("Accessibility. ", "Acessibilidade. ")}</span>
        {t(
          "The border contrast is 1.21:1 on white, below the 3:1 of WCAG 1.4.11 (non-text contrast), by design choice. That is why the field always has a visible label above it, the selected and error borders are strong (7.5:1 and 6.5:1 on white), the selected state also changes the background, and the error never depends on colour alone (it has a message).",
          "O contraste da borda é de 1,21:1 no branco, abaixo dos 3:1 do WCAG 1.4.11 (contraste de elementos que não são texto), por escolha de desenho. Por isso o campo sempre tem rótulo visível em cima, as bordas de selecionado e de erro são fortes (7,5:1 e 6,5:1 no branco), o selecionado também muda o fundo e o erro nunca depende só da cor (tem mensagem).",
        )}
      </p>
    </div>
  );
}

function CamposShowcaseBase() {
  const { t } = useI18n();
  return (
    <div className="space-y-20">
      <SectionBlock
        id="campos-campo"
        titulo={t("Field, e-mail, UF and city, masks", "Campo, e-mail, UF e cidade, máscaras")}
        quando={t(
          "Campo is the standard field: label, control, help and error always in the same order and linked for screen readers. CampoDeEmail suggests the domain, CampoEstadoCidade pairs the state (UF) and the city side by side, and phone and CNPJ get the mask while typing. The space between fields is the same in every form.",
          "Campo é o campo padrão: rótulo, controle, ajuda e erro sempre na mesma ordem e ligados para leitores de tela. CampoDeEmail sugere o domínio, CampoEstadoCidade junta a UF e a cidade lado a lado, e telefone e CNPJ ganham a máscara enquanto a pessoa digita. O espaço entre campos é o mesmo em todo formulário.",
        )}
        arquivo="ui/campo.tsx · ui/campo-de-email.tsx · ui/campo-estado-cidade.tsx"
        nomes={["Campo", "GradeDeCampos", "MensagemDeErro", "ResumoDeErros", "CampoDeEmail", "CampoEstadoCidade", "CampoDeTelefone", "CampoDeCnpj"]}
        api={`<Campo rotulo="Nome completo" obrigatorio erro={erro} value={nome} onChange={…} />
<Campo rotulo="Mensagem" ajuda="Até 500 caracteres.">{p => <Textarea {...p} />}</Campo>
<CampoDeEmail rotulo="E-mail" valor={email} onValorChange={setEmail} />
<CampoEstadoCidade uf={uf} cidade={cidade} onChange={(uf, cidade) => …} />
<CampoDeTelefone rotulo="Telefone" valor={tel} onValorChange={setTel} />
<CampoDeCnpj rotulo="CNPJ" valor={cnpj} onValorChange={setCnpj} erro={cnpjValido(cnpj) ? null : "…"} />`}
        faca={[
          t("Label always visible above the field; the placeholder is only an example.", "Rótulo sempre visível acima do campo; o placeholder é só um exemplo."),
          t("Say how to fix the error (“Enter an e-mail like name@example.com”).", "Diga como corrigir o erro (“Informe um e-mail como nome@exemplo.com”)."),
        ]}
        naoFaca={[
          t("Don't use the placeholder as the label.", "Não use o placeholder no lugar do rótulo."),
          t("Don't show the error only by the red border.", "Não mostre o erro só pela borda vermelha."),
        ]}
      >
        <DemoCampos />
        <EspacoEntreCampos />
        <BordaDoCampo />
      </SectionBlock>

      <SectionBlock
        id="campos-formatos"
        titulo={t("Phone, e-mail, LinkedIn and website", "Telefone, e-mail, LinkedIn e site")}
        quando={t(
          "Fields with their own format. What is always the same stays fixed inside the field, before what the person types, and does not go into the value: the country (+55) in the phone, linkedin.com/in/ in LinkedIn and https:// in the website. The example is inside the field, so no help text is needed below. The phone gets the area-code mask while typing; LinkedIn and the website accept the full address pasted and keep only what matters. The e-mail checks the format when the person leaves the field and suggests the most used providers (gmail.com, hotmail.com, outlook.com, yahoo.com.br and icloud.com).",
          "Campos com formato próprio. O que é sempre igual fica fixo dentro do campo, antes do que a pessoa digita, e não entra no valor: o país (+55) no telefone, linkedin.com/in/ no LinkedIn e https:// no site. O exemplo fica dentro do campo, então não precisa de ajuda embaixo. O telefone ganha a máscara do DDD enquanto a pessoa digita; o LinkedIn e o site aceitam o endereço inteiro colado e guardam só o que importa. O e-mail confere o formato quando a pessoa sai do campo e sugere os provedores mais usados (gmail.com, hotmail.com, outlook.com, yahoo.com.br e icloud.com).",
        )}
        arquivo="ui/campo.tsx · ui/campo-de-email.tsx"
        nomes={["CampoDeTelefone", "CampoDeLinkedin", "CampoDeSite", "CampoDeEmail", "normalizarLinkedin", "normalizarSite", "emailValido"]}
        api={`<CampoDeTelefone rotulo="Telefone" valor={tel} onValorChange={setTel} />            // +55 fixo; valor "(41) 99999-9999"
<CampoDeLinkedin rotulo="LinkedIn" valor={perfil} onValorChange={setPerfil} />      // valor "ana-lima"
<CampoDeSite rotulo="Site" valor={site} onValorChange={setSite} />                  // valor "www.exemplo.com.br"
<CampoDeEmail rotulo="E-mail" valor={email} onValorChange={setEmail} />             // confere o formato ao sair`}
        faca={[
          t("Keep the example inside the field and the label above it.", "Deixe o exemplo dentro do campo e o rótulo em cima."),
          t("Save the full address by joining the fixed part: https://www.linkedin.com/in/ + value.", "Guarde o endereço completo juntando a parte fixa: https://www.linkedin.com/in/ + valor."),
        ]}
        naoFaca={[
          t("Don't repeat the format in a help text below (“Include the area code”).", "Não repita o formato numa ajuda embaixo (“Informe o número com DDD”)."),
          t("Don't put the fixed part in the value or in the placeholder.", "Não ponha a parte fixa no valor nem no placeholder."),
        ]}
      >
        <DemoFormatos />
      </SectionBlock>

      <SectionBlock
        id="campos-cep"
        titulo={t("CEP that fills in the address", "CEP que preenche o endereço")}
        quando={t(
          "In every form with a CEP (Brazilian postcode): the person types the 8 numbers and the street, neighbourhood, city and state (UF) fill in by themselves; the fields stay editable. Beside the CEP, always (phone and computer), centred on the field box, the link “Não sei meu CEP” opens the Correios postcode search in a new tab. While it searches, the field shows it; when the address is filled in, a temporary success notice appears (at the top of the screen on the computer, at the bottom on the phone) and goes away by itself, with nothing left written under the field; if the CEP does not exist or the search fails, the message says what to do (check the numbers or fill in by hand). The product does the search: pass buscar (for example buscaNoViaCep()).",
          "Em todo formulário com CEP: a pessoa digita os 8 números e o endereço, o bairro, a cidade e a UF se preenchem sozinhos; os campos continuam editáveis. Ao lado do CEP, sempre (celular e computador), centralizado na altura da caixa do campo, o link “Não sei meu CEP” abre a busca de CEP dos Correios em nova aba. Enquanto procura, o campo mostra; quando o endereço é preenchido, aparece um aviso temporário de sucesso (no topo da tela no computador, embaixo no celular), que some sozinho, sem deixar nada escrito embaixo do campo; se o CEP não existir ou a busca falhar, a mensagem diz o que fazer (conferir os números ou preencher à mão). Quem busca é o produto: passe buscar (por exemplo, buscaNoViaCep()).",
        )}
        arquivo="ui/campo-de-cep.tsx · ui/campo-estado-cidade.tsx"
        nomes={["CampoDeCep", "buscaNoViaCep", "mascaraCep", "cepCompleto", "CampoEstadoCidade"]}
        api={`<CampoDeCep valor={cep} onValorChange={setCep} buscar={buscaNoViaCep()}
  onEndereco={e => { setRua(e.logradouro); setBairro(e.bairro); setUf(e.uf); setCidade(e.cidade); }} />
<CampoEstadoCidade uf={uf} cidade={cidade} onChange={(uf, cidade) => …} />`}
        faca={[
          t("Put the CEP first, before the street, so the rest fills in by itself.", "Ponha o CEP primeiro, antes do endereço, para o resto se preencher sozinho."),
          t("Leave the filled fields editable and ask for the number and complement.", "Deixe os campos preenchidos editáveis e peça o número e o complemento."),
          t("Mount <Toaster /> once at the root of the app: the “address filled in” notice uses it.", "Monte o <Toaster /> uma vez na raiz do app: o aviso de “endereço preenchido” usa ele."),
        ]}
        naoFaca={[
          t("Don't block the form when the CEP is not found: the person fills in by hand.", "Não trave o formulário quando o CEP não for encontrado: a pessoa preenche à mão."),
          t("Don't open the Correios search in the same tab: the person would lose what was typed.", "Não abra a busca dos Correios na mesma aba: a pessoa perderia o que digitou."),
        ]}
      >
        <DemoCep />
      </SectionBlock>

      <SectionBlock
        id="campos-busca"
        titulo={t("Search and copy", "Busca e copiar")}
        quando={t(
          "CampoDeBusca filters a list (magnifier, clear button, Esc clears, results announced). CampoCopiavel shows a value to copy, like a survey link, with the copied feedback.",
          "CampoDeBusca filtra uma lista (lupa, botão limpar, Esc limpa, resultados anunciados). CampoCopiavel mostra um valor para copiar, como o link de uma pesquisa, com o retorno de copiado.",
        )}
        arquivo="ui/campo-de-busca.tsx · ui/campo-copiavel.tsx"
        nomes={["CampoDeBusca", "CampoCopiavel"]}
        api={`<CampoDeBusca valor={busca} onValorChange={setBusca} rotulo="Buscar parceiros" resultados={lista.length} />
<CampoCopiavel rotulo="Link da pesquisa" mostrarRotulo valor="https://exemplo.com.br/pesquisa/…" />`}
      >
        <DemoBusca />
        <ShowcaseCard>
          <CampoCopiavel rotulo={t("Survey link", "Link da pesquisa")} mostrarRotulo valor="https://exemplo.com.br/pesquisa/experiencia-do-cliente/?origem=exemplo" />
        </ShowcaseCard>
      </SectionBlock>

      <SectionBlock
        id="campos-emails"
        titulo={t("Several e-mails", "Vários e-mails")}
        quando={t(
          "To, Cc and Bcc of a new e-mail, invitations: each e-mail becomes a tag; wrong formats stay marked to fix.",
          "Para, Cc e Cco de um e-mail novo, convites: cada e-mail vira uma etiqueta; formato errado fica marcado para corrigir.",
        )}
        arquivo="ui/campo-de-emails.tsx"
        nomes={["CampoDeEmails"]}
        api={`<Label htmlFor="para">Para</Label>
<CampoDeEmails id="para" valor={para} onValorChange={setPara} />`}
      >
        <DemoEmails />
      </SectionBlock>

      <SectionBlock
        id="campos-horario"
        titulo={t("Time field", "Campo de horário")}
        quando={t(
          "The time of a meeting or a scheduled send, in 15-minute steps, with the time zone written below. Pairs with the Calendar for the date.",
          "A hora de uma reunião ou de um envio agendado, em passos de 15 minutos, com o fuso escrito embaixo. Faz par com o Calendar para a data.",
        )}
        arquivo="ui/campo-de-horario.tsx"
        nomes={["CampoDeHorario"]}
        api={`<CampoDeHorario rotulo="Horário da reunião" valor={hora} onValorChange={setHora}
  passo={15} inicio="07:00" fim="21:00" indisponiveis={["09:00"]} fuso="Horário de Brasília (UTC−3)" />`}
        faca={[t("Always write the time zone.", "Escreva sempre o fuso.")]}
        naoFaca={[t("Don't ask for minutes outside the 15-minute steps.", "Não peça minutos fora dos passos de 15 minutos.")]}
      >
        <DemoHorario />
      </SectionBlock>

      <SectionBlock
        id="campos-chips"
        titulo={t("Filter chips", "Chips de filtro")}
        quando={t(
          "Quick filters above a list. On: selected pink with a check; off: border with grey hover.",
          "Filtros rápidos acima de uma lista. Ligado: rosa de selecionado com check; desligado: borda com hover cinza.",
        )}
        arquivo="ui/chip-filtravel.tsx"
        nomes={["ChipFiltravel", "GrupoDeChipsFiltraveis"]}
        api={`<GrupoDeChipsFiltraveis rotulo="Filtrar por status" valor={filtros} onValorChange={setFiltros}
  opcoes={[{ valor: "novas", rotulo: "Novas", contagem: 3 }, …]} />`}
      >
        <DemoChips />
      </SectionBlock>

      <SectionBlock
        id="campos-escolha"
        titulo={t("Choice cards", "Cartões de escolha")}
        quando={t(
          "One choice among 2 to 4 big options that change the path and need a sentence of explanation. Selected: primary border with the shine, selected pink background, and the radio checked. The icon always sits on the coloured base, since the card can be tapped (grey only when disabled).",
          "Uma escolha entre 2 a 4 opções grandes que mudam o caminho e precisam de uma frase de explicação. Selecionado: borda na primária com o brilho, fundo no rosa de selecionado, e o rádio marcado. O ícone fica sempre na base colorida, porque o cartão se toca (cinza só quando desabilitado).",
        )}
        arquivo="ui/cartao-de-escolha.tsx · ui/shine-border.tsx"
        nomes={["GrupoDeCartoesDeEscolha", "CartaoDeEscolha", "BrilhoDeSelecionado", "molduraDoSelecionavel"]}
        api={`<GrupoDeCartoesDeEscolha aria-labelledby="pergunta" value={v} onValueChange={setV} colunas={2}>
  <CartaoDeEscolha valor="digital" icone={<Laptop />} titulo="Um produto digital" descricao="SaaS, app, sistema" />
</GrupoDeCartoesDeEscolha>`}
        faca={[t("Use for 2 to 4 options with an explanation.", "Use para 2 a 4 opções com explicação.")]}
        naoFaca={[t("Don't use for short options: that is the Segmented control.", "Não use para opções curtas: isso é o Controle segmentado.")]}
      >
        <DemoEscolha />
        <ShowcaseCard>
          <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{t("In a form, with a required choice: tap Continue without choosing.", "Num formulário, com escolha obrigatória (required): toque em Continuar sem escolher. O erro aparece abaixo da pergunta, ligado ao grupo, e os cartões continuam do mesmo tamanho.")}</p>
          <EscolhaObrigatoriaDemo pergunta={t("My business is…", "Meu negócio é…")} opcoes={opcoesDeExemplo("DM")} />
        </ShowcaseCard>
      </SectionBlock>

      <SecaoListaDeOpcoes id="campos-lista-opcoes" />

      <SectionBlock
        id="campos-botoes"
        titulo={t("Send button and delete in outline", "Botão de envio e exclusão em contorno")}
        quando={t(
          "BotaoDeEnvio gives feedback for each send without changing size (sending, sent with a check, try again). The exclusao-contorno Button (error-tone border and text, error-tinted hover) is for deleting when it isn't the main action; the confirmation keeps the filled destructive button.",
          "BotaoDeEnvio dá o retorno de cada envio sem mudar de tamanho (enviando, enviado com check, tentar de novo). O Button exclusao-contorno (borda e texto no tom de erro, hover com o fundo de erro) é para excluir quando não é a ação principal; a confirmação continua com o botão destructive cheio.",
        )}
        arquivo="ui/botao-de-envio.tsx · ui/button.tsx"
        nomes={["BotaoDeEnvio", 'Button variant="exclusao-contorno"']}
        api={`<BotaoDeEnvio estado={estado} onClick={enviar} onVoltar={() => setEstado("parado")}>Quero ser avisado</BotaoDeEnvio>
<Button variant="exclusao-contorno"><Trash2 /> Excluir</Button>`}
      >
        <DemoBotoes />
      </SectionBlock>

      <SectionBlock
        id="campos-calendario"
        titulo={t("Date picker (Calendar)", "Seletor de data (Calendar)")}
        quando={t(
          "The month to pick a date in a field. With a mouse, 32 px days; on touch screens, 40 px days with a 44 px touch area, so the whole month fits in 304 px and fits a phone card from 320 px. The chosen day uses the selected pink, today has an outline. To see the month with appointments, use AgendaDoMes. It uses react-day-picker 9 (React 16.8 to 19), with the Portuguese dates built in.",
          "O mês para escolher uma data num campo. Com mouse, dias de 32 px; no toque, dias de 40 px com área de toque de 44 px, para o mês inteiro caber em 304 px e entrar num card de celular a partir de 320 px. O dia escolhido fica no rosa de selecionado e hoje tem contorno. Para ver o mês com compromissos, use a AgendaDoMes. Usa o react-day-picker 9 (React 16.8 a 19), com as datas em português já incluídas; não é preciso instalar o date-fns.",
        )}
        arquivo="ui/calendar.tsx"
        nomes={["Calendar"]}
        api={`<Calendar mode="single" selected={data} onSelect={setData} />`}
      >
        <DemoCalendario />
      </SectionBlock>

      <SectionBlock
        id="campos-endereco"
        titulo={t("Address with suggestions (CampoDeEndereco)", "Endereço com sugestões (CampoDeEndereco)")}
        quando={t(
          "Suggests addresses while the person types (from 3 letters, after a short pause), like the in-person meeting address in an admin area. Arrows choose, Enter confirms, Esc closes; with no result, the person keeps typing by hand. The product does the search: pass buscar (for example buscaNoPhoton(), with OpenStreetMap data).",
          "Sugere endereços enquanto a pessoa digita (a partir de 3 letras, depois de uma pequena pausa), como o endereço de uma reunião presencial numa área administrativa. Setas escolhem, Enter confirma, Esc fecha; sem resultado, a pessoa continua escrevendo à mão. Quem busca é o produto: passe buscar (por exemplo, buscaNoPhoton(), com dados do OpenStreetMap).",
        )}
        arquivo="ui/campo-de-endereco.tsx"
        nomes={["CampoDeEndereco", "buscaNoPhoton"]}
        api={`<CampoDeEndereco rotulo="Endereço" valor={endereco} onValorChange={setEndereco} buscar={buscaNoPhoton()} />`}
      >
        <DemoEndereco />
      </SectionBlock>

      <SecaoCaixaDeConsentimento />

      <SecaoCampoComBotao />

      <SectionBlock
        id="campos-tabela"
        titulo={t("Adaptive table", "Tabela adaptável")}
        quando={t(
          "A table that never scrolls sideways: less important columns leave first (with a notice) and, below 480 px, each row becomes a block with label and value. Resize the window to see it.",
          "Uma tabela que nunca rola para o lado: as colunas menos importantes saem primeiro (com aviso) e, abaixo de 480 px, cada linha vira um bloco com rótulo e valor. Mude a largura da janela para ver.",
        )}
        arquivo="ui/tabela-adaptavel.tsx"
        nomes={["TabelaAdaptavel"]}
        api={`<TabelaAdaptavel legenda="Parceiros" linhas={parceiros} chave={p => p.id}
  colunas={[{ id: "nome", titulo: "Nome", celula: p => p.nome, principal: true },
            { id: "cidade", titulo: "Cidade", celula: p => p.cidade, prioridade: 3 }]}
  acoes={p => <Button size="sm" variant="outline">Abrir</Button>} larguraDasAcoes={96} />`}
      >
        <DemoTabela />
      </SectionBlock>
    </div>
  );
}

/* Peças compartilhadas (shared/LacunasDocs): a mesma documentação nos dois design systems. */
export function CamposShowcase() {
  return (
    <>
      <CamposShowcaseBase />
      {(
        <div className="mt-20 space-y-20">
        <SecaoCamposComAfixo />
        <SecaoEscolhaOrdenada />
        <SecaoEscalaDeNotas />
        <SecaoItemMarcavel />
        <SecaoTabelaLinhaAtual />
        </div>
      )}
    </>
  );
}
