import React, { useState } from "react";
import { Award, ClipboardList, Download, FileSpreadsheet, LayoutList, Plus, Sparkles, Trash2, Trophy } from "lucide-react";
import { useI18n } from "../../i18n";
import { CabecalhoDaPagina, AbasDaPagina } from "../ui/painel-cabecalho";
import { SectionHeader } from "./shared/SectionHeader";
import { Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas,
} from "./shared/DocDeComponente";
import { useSecoesDoCabecalhoDaPagina } from "./shared/CabecalhoDaPaginaDocs";

/*
 * Página Componentes › Estrutura de página › Cabeçalho interno: o CabecalhoDaPagina, nas variações Padrão e Temático
 * (com ilustração), com as 12 partes das páginas de componente. Nomes e dados dos exemplos são fictícios.
 */

/** Ilustração de exemplo (só desta demonstração): um troféu sobre círculos nos tons da marca. */
function IlustracaoDeExemplo({ tamanho = 160 }: { tamanho?: number }) {
  return (
    <div aria-hidden className="relative flex items-center justify-center" style={{ width: tamanho, height: tamanho }}>
      <span className="absolute inset-0 rounded-full bg-[var(--primary-muted)]" />
      <span className="absolute inset-[18%] rounded-full bg-card shadow-[var(--shadow-md)]" />
      <Trophy className="relative size-[38%] text-primary-text" strokeWidth={1.5} />
      <Sparkles className="absolute right-[8%] top-[10%] size-[16%] text-primary-text" strokeWidth={1.5} />
    </div>
  );
}

function useTextos() {
  const { t } = useI18n();
  return {
    textos: {
      maisAcoes: t("More actions", "Mais ações"), voltarPara: t("Back to", "Voltar para"), acoesDaPagina: t("Page actions", "Ações da página"),
      cancelar: t("Cancel", "Cancelar"), niveisAnteriores: t("Earlier levels", "Níveis anteriores"),
    },
    trilha: [{ rotulo: t("Panel", "Painel"), href: "#painel" }, { rotulo: t("Catalogue items", "Itens do catálogo") }],
    trilhaPrograma: [{ rotulo: t("Panel", "Painel"), href: "#painel" }, { rotulo: t("Highlight programme", "Programa Destaque") }],
  };
}

function ExemploPadrao({ completo = true }: { completo?: boolean }) {
  const { t } = useI18n();
  const x = useTextos();
  const [aba, setAba] = useState("todos");
  return (
    <div className="bg-background p-4 sm:p-6" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a[href^='#']")) e.preventDefault(); }}>
      <CabecalhoDaPagina
        nivel={3}
        modo="computador"
        barraNoCelular={false}
        trilha={x.trilha}
        preTitulo={t("Catalogue", "Catálogo")}
        titulo={t("Catalogue **items**", "Itens do **catálogo**")}
        descricao={t("Every item registered, with price and stock.", "Todos os itens cadastrados, com preço e estoque.")}
        acaoPrincipal={{ rotulo: t("New item", "Novo item"), icone: <Plus aria-hidden /> }}
        maisAcoes={completo ? [
          { rotulo: t("Export list", "Exportar lista"), icone: <Download aria-hidden />, onSelect: () => {} },
          { rotulo: t("Import spreadsheet", "Importar planilha"), icone: <FileSpreadsheet aria-hidden />, onSelect: () => {} },
          { rotulo: t("Delete drafts", "Excluir rascunhos"), icone: <Trash2 aria-hidden />, destrutiva: true, onSelect: () => {} },
        ] : undefined}
        abas={completo ? (
          <AbasDaPagina idBase="cab-interno-exemplo" rotulo={t("Item lists (example)", "Listas de itens (exemplo)")} valor={aba} onChange={setAba}
            abas={[{ valor: "todos", rotulo: t("All", "Todos") }, { valor: "ativos", rotulo: t("Active", "Ativos") }, { valor: "rascunhos", rotulo: t("Drafts", "Rascunhos") }]} />
        ) : undefined}
        textos={{ ...x.textos, trilha: t("Trail (standard example)", "Trilha (exemplo padrão)") }}
      />
    </div>
  );
}

function ExemploTematico({ fundo = "suave", comAcoes = true, semTrilha = false, idDoTitulo }: { fundo?: "suave" | "pagina" | "nenhum"; comAcoes?: boolean; semTrilha?: boolean; idDoTitulo?: string }) {
  const { t } = useI18n();
  const x = useTextos();
  const [aba, setAba] = useState("visao");
  return (
    <div data-destino-da-barra className="relative isolate overflow-hidden bg-background p-4 pb-28 sm:p-6 [transform:translateZ(0)]" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a[href^='#']")) e.preventDefault(); }}>
      <CabecalhoDaPagina
        nivel={3}
        idDoTitulo={idDoTitulo}
        trilha={semTrilha ? undefined : x.trilhaPrograma}
        preTitulo={t("Recognition", "Reconhecimento")}
        titulo={t("Highlight **programme**", "Programa **Destaque**")}
        subtitulo={<>{t("Your performance, in a ", "Seu desempenho, de ")}<strong>{t("simple and clear way", "forma simples e clara")}</strong>.</>}
        descricao={t("See your score and what to do to go up a level.", "Veja sua nota e o que fazer para subir de nível.")}
        ilustracao={<IlustracaoDeExemplo />}
        fundo={fundo}
        acaoPrincipal={comAcoes ? { rotulo: t("See criteria", "Ver critérios"), icone: <ClipboardList aria-hidden /> } : undefined}
        abas={comAcoes ? (
          <AbasDaPagina idBase={`cab-tematico-${fundo}`} rotulo={t("Programme sections (example)", "Seções do programa (exemplo)")} valor={aba} onChange={setAba}
            abas={[{ valor: "visao", rotulo: t("Overview", "Visão geral") }, { valor: "criterios", rotulo: t("Criteria", "Critérios") }, { valor: "historico", rotulo: t("History", "Histórico") }]} />
        ) : undefined}
        textos={{ ...x.textos, trilha: t(`Trail (themed example, ${fundo})`, `Trilha (exemplo temático, ${fundo})`) }}
      />
    </div>
  );
}

export function CabecalhoInternoShowcase() {
  const { t } = useI18n();
  const s = useSecoesDoCabecalhoDaPagina("dm");
  return (
    <div id="cabecalho-interno" className="scroll-mt-32 pb-16">
      <SectionHeader
        title={t("Page header", "Cabeçalho interno")}
        description={t(
          "The opening of every screen after login: where the person is, what the page is for and its actions. Two variations: Standard and Themed (with illustration).",
          "A abertura de toda tela depois do login: onde a pessoa está, para que serve a página e as ações dela. Duas variações: Padrão e Temático (com ilustração).",
        )}
      />
      <PartesDoComponente
        prefixo="cabecalho-interno"
        partes={{
          "visao-geral": (
            <>
              <TextoDaParte>
                <p>{t(
                  "The page header opens each screen of the logged-in area, right below the global header and beside the side menu. It sits on the page background, outside any card, and has three levels: on top, the trail and the page actions; in the middle, pre-title, title, supporting phrase and description; below, the page tabs.",
                  "O cabeçalho interno abre cada tela da área logada, logo abaixo do header global e ao lado do menu lateral. Fica no fundo da página, fora de qualquer card, e tem três níveis: em cima, a trilha (só quando a página fica dentro de outra); no meio, pré-título, título, frase de apoio e descrição, sempre com pré-título, título e descrição; embaixo, as abas da página. No padrão, as ações ficam à direita, alinhadas ao pré-título; no temático, na linha da trilha ou, sem trilha, logo abaixo do texto.",
                )}</p>
                <p>{t(
                  "One component, CabecalhoDaPagina, with the same typographic hierarchy in both variations: the Themed variation only adds an illustration on the right, over a brand gradient.",
                  "Um componente só, o CabecalhoDaPagina, com a mesma hierarquia tipográfica nas duas variações: a Temática só acrescenta uma ilustração à direita, sobre um degradê da marca.",
                )} <Mono>ui/painel-cabecalho.tsx</Mono></p>
              </TextoDaParte>
              <div className="grid grid-cols-1 gap-6">
                <MolduraDoExemplo rotulo={t("Standard", "Padrão")}><ExemploPadrao /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Themed", "Temático")}><ExemploTematico /></MolduraDoExemplo>
              </div>
            </>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <LayoutList />, titulo: t("Standard: work screens", "Padrão: telas de trabalho"), texto: t("Lists, forms, settings and reports: the person came to do something.", "Listas, formulários, configurações e relatórios: a pessoa veio fazer algo.") },
                { icone: <Award />, titulo: t("Themed: screens that welcome", "Temático: telas que acolhem"), texto: t("Recognition, programme, achievement: explain before the numbers.", "Reconhecimento, programa, conquista: explicar antes dos números.") },
              ]}
              naoUsar={[
                t("Public pages: they open with the hero (Page structure › Hero).", "Páginas públicas: elas abrem com o hero (Estrutura de página › Hero)."),
                t("Inside cards or windows: the card has its own header.", "Dentro de cards ou janelas: o card tem o cabeçalho dele."),
                t("Themed on list or form screens: there, the Standard one.", "Temático em telas de lista ou formulário: lá, o Padrão."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa largo
              rotulo={t("Themed (it has every part)", "Temático (tem todas as partes)")}
              exemplo={<ExemploTematico idDoTitulo="cabecalho-interno-anatomia-titulo-exemplo" />}
              partes={[
                { nome: t("Trail", "Trilha"), descricao: t("Level 1, left: the way to the page; the last level is the page.", "Nível 1, à esquerda: o caminho até a página; o último nível é a página."), seletor: '[data-slot="cabecalho-da-pagina-topo"] nav' },
                { nome: t("Actions", "Ações"), descricao: t("Level 1, right: at most two buttons; the main one at the end.", "Nível 1, à direita: no máximo dois botões; a principal na ponta."), seletor: '[data-slot="acoes-da-pagina"]' },
                { nome: t("Pre-title", "Pré-título"), descricao: t("Level 2: module, category or greeting, in the brand colour.", "Nível 2: módulo, categoria ou saudação, na cor da marca."), seletor: '[data-slot="pre-titulo"]' },
                { nome: t("Title", "Título"), descricao: t("Level 2: the name of the page; one part can be highlighted.", "Nível 2: o nome da página; um trecho pode ficar em destaque."), seletor: "#cabecalho-interno-anatomia-titulo-exemplo" },
                { nome: t("Supporting phrase", "Frase de apoio"), descricao: t("Level 2, Themed: one phrase, with <strong> in one part.", "Nível 2, Temático: uma frase, com <strong> num trecho."), seletor: '[data-slot="subtitulo-da-pagina"]' },
                { nome: t("Description", "Descrição"), descricao: t("Level 2: one or two sentences, up to 65 characters per line.", "Nível 2: uma ou duas frases, até 65 caracteres por linha."), seletor: '[data-slot="descricao-da-pagina"]' },
                { nome: t("Illustration", "Ilustração"), descricao: t("Themed: on the right, over the brand gradient.", "Temático: à direita, sobre o degradê da marca."), seletor: '[data-slot="lugar-da-ilustracao"]' },
                { nome: t("Tabs", "Abas"), descricao: t("Level 3: the underlined page tabs.", "Nível 3: as abas sublinhadas da página."), seletor: '[data-slot="abas-da-pagina-lugar"]' },
              ]}
            />
          ),
          atributos: (
            <TabelaDeAtributos
              legenda={t("Attributes of the page header", "Atributos do cabeçalho interno")}
              atributos={[
                { prop: "titulo", nome: t("Title", "Título"), uso: "obrigatorio", descricao: t("Text (** ** highlights a part) or an element (a brand).", "Texto (** ** destaca um trecho) ou um elemento (uma marca).") },
                { prop: "trilha", nome: t("Trail", "Trilha"), uso: "obrigatorio", descricao: t("From the highest page to the current one. Without it, only the current page.", "Da página mais alta até a atual. Sem ela, só a página atual.") },
                { prop: "nomeDaPagina", nome: t("Page name", "Nome da página"), uso: "condicional", descricao: t("When the title is an element: the name in text for the trail.", "Quando o título é um elemento: o nome em texto para a trilha.") },
                { prop: "preTitulo", nome: t("Pre-title", "Pré-título"), uso: "opcional", descricao: t("Module, category or greeting.", "Módulo, categoria ou saudação.") },
                { prop: "subtitulo", nome: t("Supporting phrase", "Frase de apoio"), uso: "opcional", descricao: t("One phrase below the title (mainly Themed).", "Uma frase abaixo do título (principalmente no Temático).") },
                { prop: "descricao", nome: t("Description", "Descrição"), uso: "opcional", descricao: t("One or two sentences.", "Uma ou duas frases.") },
                { prop: "ilustracao", nome: t("Illustration", "Ilustração"), uso: "opcional", descricao: t("Turns on the Themed variation.", "Liga a variação Temática.") },
                { prop: "fundo", nome: t("Background", "Fundo"), uso: "condicional", descricao: t("With illustration: \"suave\", \"pagina\" or \"nenhum\".", "Com ilustração: \"suave\", \"pagina\" ou \"nenhum\"."), padrao: "suave" },
                { prop: "acaoPrincipal", nome: t("Main action", "Ação principal"), uso: "opcional", descricao: t("Filled button, at the end.", "Botão cheio, na ponta.") },
                { prop: "acaoSecundaria", nome: t("Secondary action", "Ação secundária"), uso: "opcional", descricao: t("Goes into \"More actions\" when there are three.", "Entra em \"Mais ações\" quando há três.") },
                { prop: "maisAcoes", nome: t("More actions", "Mais ações"), uso: "opcional", descricao: t("Extra actions; destructive ones last, with confirmation.", "Ações a mais; as destrutivas por último, com confirmação.") },
                { prop: "abas", nome: t("Tabs", "Abas"), uso: "opcional", descricao: t("AbasDaPagina, right below.", "AbasDaPagina, logo abaixo.") },
                { prop: "modo", nome: t("Layout", "Desenho"), uso: "opcional", descricao: t("\"computador\" or \"compacto\" fix one layout (demonstrations).", "\"computador\" ou \"compacto\" fixam um desenho (demonstrações)."), padrao: "auto" },
                { prop: "nivel", nome: t("Title level", "Nível do título"), uso: "opcional", descricao: t("2 or 3 when the page already has an h1.", "2 ou 3 quando a página já tem um h1."), padrao: "1" },
                { prop: "componenteDeLink", nome: t("Router link", "Link do roteador"), uso: "condicional", descricao: t("In a product with its own router.", "Em produto com roteador próprio.") },
              ]}
            />
          ),
          variacoes: (
            <div className="space-y-10">
              <div className="space-y-6">
                <SectionHeader title={t("Standard", "Padrão")} description={t("For work screens: lists, forms, settings and reports.", "Para telas de trabalho: listas, formulários, configurações e relatórios.")} />
                {s.variacoes}
              </div>
              <div className="space-y-6">
                <SectionHeader title={t("Themed", "Temático")} description={t("The same header with an illustration. Three backgrounds: soft (default), page and none.", "O mesmo cabeçalho com ilustração. Três fundos: suave (padrão), página e nenhum.")} />
                <MolduraDoExemplo rotulo={t("Soft background: gradient behind the illustration", "Fundo suave: degradê atrás da ilustração")}><ExemploTematico fundo="suave" comAcoes={false} /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Page background: the gradient spreads across the width and goes down behind the first cards", "Fundo página: o degradê se espalha pela largura e desce por trás dos primeiros cards")}><ExemploTematico fundo="pagina" comAcoes={false} /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("No background", "Sem fundo")}><ExemploTematico fundo="nenhum" comAcoes={false} /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Opened from the menu: no trail, the button sits right below the text (on the computer)", "Aberto pelo menu: sem trilha, o botão fica logo abaixo do texto (no computador)")}><ExemploTematico semTrilha /></MolduraDoExemplo>
              </div>
            </div>
          ),
          combinacoes: (
            <div className="space-y-10">
              <TabelaDeCombinacoes
                combinacoes={[
                  { nome: t("Minimum", "Mínimo"), atributos: ["trilha", "titulo"], quando: t("Simple pages with no action.", "Páginas simples, sem ação.") },
                  { nome: t("Work screen", "Tela de trabalho"), atributos: ["trilha", "titulo", "descricao", "acaoPrincipal", "maisAcoes"], quando: t("Lists and records.", "Listas e cadastros.") },
                  { nome: t("With tabs", "Com abas"), atributos: ["trilha", "titulo", "abas"], quando: t("Views of the same content.", "Visões do mesmo conteúdo.") },
                  { nome: t("Themed", "Temático"), atributos: ["trilha", "titulo", "subtitulo", "descricao", "ilustracao", "fundo"], quando: t("Recognition and programme pages.", "Páginas de reconhecimento e de programa.") },
                ]}
              />
              {s.tabelaDasAcoes}
            </div>
          ),
          estados: <div className="space-y-10">{s.ajuste}{s.tabelaDosEstados}</div>,
          responsividade: (
            <div className="space-y-10">
              {s.celular}
              {s.tabelaDasPartes}
              <ListaVerificada itens={[
                t("Themed, by the width of the header: below 576 px, the illustration goes above the text, centred and 20% smaller.", "Temático, pela largura do cabeçalho: abaixo de 576 px, a ilustração vai para cima do texto, centralizada e 20% menor."),
                t("Themed, from 576 to 767 px: the illustration on the right, with up to 40% of the width.", "Temático, de 576 a 767 px: a ilustração à direita, com até 40% da largura."),
                t("Themed, from 768 px: the illustration in its own size.", "Temático, a partir de 768 px: a ilustração no tamanho dela."),
                t("Themed: the title sits at the same distance from the trail as in the Standard one; the text and the illustration start at the same height.", "Temático: o título fica na mesma distância da trilha que no Padrão; o texto e a ilustração começam na mesma altura."),
              ]} />
            </div>
          ),
          acessibilidade: (
            <div className="space-y-6">
              {s.tabelaDeAcessibilidade}
              <ListaVerificada itens={[
                t("Themed: a purely decorative illustration has an empty alt; if it has words written on it, the alt repeats them.", "Temático: ilustração só decorativa tem alt vazio; se tiver texto escrito, o alt repete esse texto."),
                t("Title as an element (a brand): pass nomeDaPagina so the trail and screen readers have the name in text.", "Título em elemento (uma marca): passe nomeDaPagina para a trilha e os leitores de tela terem o nome em texto."),
              ]} />
            </div>
          ),
          "boas-praticas": (
            <div className="space-y-6">
              <BoasPraticas faca={s.faca} naoFaca={s.naoFaca} />
              <BoasPraticas
                faca={[
                  t("Themed: one illustration only, with a transparent background.", "Temático: uma ilustração só, com fundo transparente."),
                  t("Themed with the \"pagina\" background: put isolate and overflow-x: hidden on the area around it.", "Temático com o fundo \"pagina\": ponha isolate e overflow-x: hidden na área em volta."),
                ]}
                naoFaca={[
                  t("Use the Themed variation on list, form or settings screens.", "Usar a variação Temática em telas de lista, formulário ou configuração."),
                  t("Change the size of the title in the Themed variation: the hierarchy is the same in both.", "Mudar o tamanho do título na variação Temática: a hierarquia é a mesma nas duas."),
                ]}
              />
            </div>
          ),
          exemplos: <div className="space-y-10">{s.completo}{s.maisAcoes}</div>,
          especificacoes: (
            <ListaVerificada colunas={1} itens={[
              t("Title: Heading size \"page\" (--text-h2, --text-h1 from 640 px), the same in both variations.", "Título: Heading tamanho \"page\" (--text-h2, --text-h1 a partir de 640 px), o mesmo nas duas variações."),
              t("Pre-title --text-body (--text-body-lg from 640 px) in --primary-text; supporting phrase --text-subtitle; description --text-body in --muted-foreground.", "Pré-título --text-body (--text-body-lg a partir de 640 px) em --primary-text; frase de apoio --text-subtitle; descrição --text-body em --muted-foreground."),
              t("Spacing: 24 px from the first line to the title; 12 px from the title to the description; 24 px to the tabs.", "Espaços: 24 px da primeira linha até o título; 12 px do título à descrição; 24 px até as abas."),
              t("Standard: actions aligned with the pre-title. Themed: trail at least 60 px from the actions.", "Padrão: ações alinhadas ao pré-título. Temático: trilha a pelo menos 60 px das ações."),
              t("Themed gradient with --primary-muted; entrance rising 8 px with --duration-slow, off with reduced motion.", "Degradê do Temático com --primary-muted; entrada subindo 8 px com --duration-slow, desligada com movimento reduzido."),
            ]} />
          ),
        }}
      />
    </div>
  );
}
