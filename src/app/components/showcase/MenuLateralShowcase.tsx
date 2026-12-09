import React, { useState } from "react";
import { BookOpen, CalendarCheck, ClipboardList, House, Inbox, LayoutDashboard, Mail, Package, Settings, Users } from "lucide-react";
import { useI18n } from "../../i18n";
import {
  MenuLateralProvider, MenuLateral, NavDoMenu, TopoDoMenu, ItemDoMenu, GrupoDoMenu, DivisorDoMenu, CardDeAjuda,
} from "../ui/painel-shell";
import { SectionHeader } from "./shared/SectionHeader";
import { Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas,
} from "./shared/DocDeComponente";
import { SecaoCascaDoPainel, PainelTemplate } from "./PainelTemplates";

/*
 * Página Componentes › Navegação › Menu lateral: o menu das telas depois do login, com as 12 partes das páginas de
 * componente. Peças de ui/painel-shell.tsx. Nomes dos exemplos fictícios.
 */

type Pagina = "inicio" | "catalogo" | "pedidos" | "clientes" | "agenda" | "relatorios" | "ajustes";

/** Menu de exemplo: grupos, contador, grupo que abre e fecha, divisor e card de ajuda. */
function MenuDeExemplo({ recolhido, comAjuda = true, comGrupo = true }: { recolhido?: boolean; comAjuda?: boolean; comGrupo?: boolean }) {
  const { t } = useI18n();
  const [ativo, setAtivo] = useState<Pagina>("catalogo");
  const item = (p: Pagina, icone: React.ReactNode, rotulo: string, contador?: number) => (
    <ItemDoMenu key={p} href={`#${p}`} icone={icone} ativo={ativo === p} contador={contador} rotuloContador={t("new", "novos")} onClick={(e) => { e.preventDefault(); setAtivo(p); }}>
      {rotulo}
    </ItemDoMenu>
  );
  return (
    <MenuLateralProvider padrao={!!recolhido}>
      <div className="flex h-[36rem] bg-background">
        <MenuLateral aria-label={t("Side menu (example)", "Menu lateral (exemplo)")} midia="(min-width: 0px)" className="h-full">
          <TopoDoMenu rotuloRecolher={t("Collapse menu", "Recolher menu")} rotuloExpandir={t("Expand menu", "Expandir menu")} />
          <NavDoMenu aria-label={t("Panel pages (example)", "Páginas do painel (exemplo)")}>
            <GrupoDoMenu>
              {item("inicio", <House />, t("Home", "Início"))}
              {item("catalogo", <Package />, t("Catalogue items", "Itens do catálogo"))}
              {item("pedidos", <Inbox />, t("Orders", "Pedidos"), 4)}
            </GrupoDoMenu>
            {comGrupo && (
              <GrupoDoMenu expansivel padraoAberto titulo={t("Customers", "Clientes")} icone={<Users />} contador={2} rotuloContador={t("new", "novos")} className="mt-1">
                {item("clientes", null, t("Customer list", "Lista de clientes"), 2)}
                {item("agenda", null, t("Appointments", "Agendamentos"))}
              </GrupoDoMenu>
            )}
            <DivisorDoMenu />
            <GrupoDoMenu titulo={t("Management", "Gestão")}>
              {item("relatorios", <ClipboardList />, t("Reports", "Relatórios"))}
              {item("ajustes", <Settings />, t("Settings", "Configurações"))}
            </GrupoDoMenu>
          </NavDoMenu>
          {comAjuda && <div className="mt-auto p-3"><CardDeAjuda titulo={t("Need help?", "Precisa de ajuda?")} texto={t("See the help centre", "Veja a central de ajuda")} href="#ajuda" /></div>}
        </MenuLateral>
        <div className="flex-1 p-6 text-body-sm text-muted-foreground">{t("Page content", "Conteúdo da página")}</div>
      </div>
    </MenuLateralProvider>
  );
}

export function MenuLateralShowcase() {
  const { t } = useI18n();
  return (
    <div id="menu-lateral" className="scroll-mt-32 pb-16">
      <SectionHeader
        title={t("Side menu", "Menu lateral")}
        description={t(
          "The menu of the screens after login: the pages of the area, in groups, always in the same place on the left.",
          "O menu das telas depois do login: as páginas da área, em grupos, sempre no mesmo lugar, à esquerda.",
        )}
      />
      <PartesDoComponente
        prefixo="menu-lateral"
        partes={{
          "visao-geral": (
            <>
              <TextoDaParte>
                <p>{t(
                  "The side menu lists the pages of the logged-in area and marks where the person is. It sits below the top bar (Global header › Admin area), on the left, and pushes the content: it never covers it. On the computer it can be collapsed to icons only; on phones and tablets it opens as a drawer.",
                  "O menu lateral lista as páginas da área logada e marca onde a pessoa está. Fica abaixo da barra superior (Header global › Área administrativa), à esquerda, e empurra o conteúdo: nunca o cobre. No computador, pode ser recolhido para só os ícones; no celular e no tablet, abre como gaveta.",
                )}</p>
                <p>{t("Pieces:", "Peças:")} <Mono>MenuLateralProvider</Mono> <Mono>MenuLateral</Mono> <Mono>TopoDoMenu</Mono> <Mono>NavDoMenu</Mono> <Mono>GrupoDoMenu</Mono> <Mono>ItemDoMenu</Mono> <Mono>DivisorDoMenu</Mono> <Mono>CardDeAjuda</Mono> · <Mono>ui/painel-shell.tsx</Mono></p>
              </TextoDaParte>
              <MolduraDoExemplo rotulo={t("Example", "Exemplo")}><MenuDeExemplo /></MolduraDoExemplo>
            </>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <LayoutDashboard />, titulo: t("Panels with many pages", "Painéis com muitas páginas"), texto: t("More than 4 destinations, used every day.", "Mais de 4 destinos, usados todo dia.") },
                { icone: <BookOpen />, titulo: t("Areas with sections", "Áreas com seções"), texto: t("Pages that group naturally (Customers › List, Appointments).", "Páginas que se agrupam naturalmente (Clientes › Lista, Agendamentos).") },
              ]}
              naoUsar={[
                t("Public sites and landing pages: use the global header.", "Sites públicos e landing pages: use o header global."),
                t("Switching content inside one page: use page tabs.", "Trocar conteúdo dentro de uma página: use as abas da página."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa
              exemplo={<MenuDeExemplo />}
              partes={[
                { nome: t("Collapse button", "Botão recolher"), descricao: t("≡ Menu at the top: collapses to 64 px and expands to 240 px.", "≡ Menu no topo: recolhe para 64 px e expande para 240 px."), seletor: '[aria-controls]' },
                { nome: t("Item", "Item"), descricao: t("Icon and name; the current page in the selected pink.", "Ícone e nome; a página atual no rosa do selecionado."), seletor: '[data-slot="item-do-menu"][aria-current="page"]' },
                { nome: t("Counter", "Contador"), descricao: t("News of that page (orders, messages).", "Novidades daquela página (pedidos, mensagens)."), seletor: '[data-slot="contador-do-painel"]' },
                { nome: t("Group that opens", "Grupo que abre"), descricao: t("Icon, name, counter and arrow; the items on a guide line.", "Ícone, nome, contador e seta; os itens numa linha-guia."), seletor: 'button[aria-expanded]' },
                { nome: t("Divider", "Divisor"), descricao: t("Separates blocks of pages.", "Separa blocos de páginas."), seletor: '[data-slot="divisor-do-menu"]' },
                { nome: t("Help card", "Card de ajuda"), descricao: t("At the bottom: the way to the help centre.", "No pé: o caminho para a central de ajuda."), seletor: 'a[href="#ajuda"]' },
              ]}
            />
          ),
          atributos: (
            <TabelaDeAtributos
              legenda={t("Attributes of the side menu", "Atributos do menu lateral")}
              atributos={[
                { prop: "ItemDoMenu", nome: t("Item", "Item"), uso: "obrigatorio", descricao: t("href, name and ativo. The icon is required on the first level.", "href, nome e ativo. O ícone é obrigatório no primeiro nível.") },
                { prop: "icone", nome: t("Icon", "Ícone"), uso: "condicional", descricao: t("Required on first-level items (the collapsed menu shows only it); optional inside a group.", "Obrigatório nos itens de primeiro nível (o menu recolhido mostra só ele); opcional dentro de um grupo.") },
                { prop: "contador", nome: t("Counter", "Contador"), uso: "opcional", descricao: t("Number of news; 0 hides it. rotuloContador says how it is read.", "Número de novidades; 0 esconde. rotuloContador diz como é lido."), padrao: t("novos", "novos") },
                { prop: "GrupoDoMenu", nome: t("Group", "Grupo"), uso: "opcional", descricao: t("With titulo, a heading; with expansivel, opens and closes.", "Com titulo, um título; com expansivel, abre e fecha.") },
                { prop: "TopoDoMenu", nome: t("Collapse button", "Botão recolher"), uso: "opcional", descricao: t("Only appears where the menu can collapse.", "Só aparece onde o menu pode recolher.") },
                { prop: "DivisorDoMenu", nome: t("Divider", "Divisor"), uso: "opcional", descricao: t("Line between blocks.", "Linha entre blocos.") },
                { prop: "CardDeAjuda", nome: t("Help card", "Card de ajuda"), uso: "opcional", descricao: t("titulo, texto and href.", "titulo, texto e href.") },
                { prop: "chave", nome: t("Saved choice", "Escolha guardada"), uso: "opcional", descricao: t("Key of the provider: keeps collapsed or expanded per panel.", "Chave do provider: guarda recolhido ou expandido por painel.") },
                { prop: "grudarAbaixoDe", nome: t("Stick below", "Grudar abaixo de"), uso: "condicional", descricao: t("On pages that scroll as a whole: height of the top bar (64).", "Em página que rola inteira: altura da barra superior (64).") },
                { prop: "as", nome: t("Router link", "Link do roteador"), uso: "condicional", descricao: t("In a product with its own router.", "Em produto com roteador próprio."), padrao: "a" },
              ]}
            />
          ),
          variacoes: (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <MolduraDoExemplo rotulo={t("Expanded (240 px)", "Expandido (240 px)")}><MenuDeExemplo /></MolduraDoExemplo>
              <MolduraDoExemplo rotulo={t("Collapsed (64 px, hint on hover)", "Recolhido (64 px, dica ao passar o mouse)")}><MenuDeExemplo recolhido /></MolduraDoExemplo>
            </div>
          ),
          combinacoes: (
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Simple", "Simples"), atributos: ["ItemDoMenu", "icone"], quando: t("Up to 7 pages, with no groups.", "Até 7 páginas, sem grupos.") },
                { nome: t("With groups", "Com grupos"), atributos: ["GrupoDoMenu titulo", "DivisorDoMenu"], quando: t("Blocks of pages with a heading.", "Blocos de páginas com título.") },
                { nome: t("With groups that open", "Com grupos que abrem"), atributos: ["GrupoDoMenu expansivel", "contador"], quando: t("Many pages; the group adds up the counters of its items.", "Muitas páginas; o grupo soma os contadores dos itens.") },
                { nome: t("With help", "Com ajuda"), atributos: ["CardDeAjuda"], quando: t("Areas used by people who are just starting.", "Áreas usadas por quem está começando.") },
              ]}
            />
          ),
          estados: (
            <div className="space-y-6">
              <ListaVerificada itens={[
                t("Item: default in grey; hover in --accent; current page in --primary-suave with --primary-text, also on hover.", "Item: padrão em cinza; hover em --accent; página atual em --primary-suave com --primary-text, também no hover."),
                t("Collapsed: only icons, with the name as a hint on the side; the counter becomes a dot.", "Recolhido: só ícones, com o nome como dica ao lado; o contador vira um ponto."),
                t("Closed group with the current page inside: the group appears active.", "Grupo fechado com a página atual dentro: o grupo aparece ativo."),
                t("Collapsing and expanding animate the width; with reduced motion, the change is instant.", "Recolher e expandir animam a largura; com movimento reduzido, a troca é instantânea."),
              ]} />
              <SecaoCascaDoPainel />
            </div>
          ),
          responsividade: (
            <TextoDaParte>
              <p>{t(
                "From 1024 px: fixed column on the left, 240 px expanded or 64 px collapsed. Below 1024 px: the column leaves; the menu button in the top bar opens the same items in a drawer from the left (SidePanel side=\"left\"), always expanded, with 44 px items for touch.",
                "A partir de 1024 px: coluna fixa à esquerda, com 240 px expandida ou 64 px recolhida. Abaixo de 1024 px: a coluna sai; o botão do menu na barra superior abre os mesmos itens numa gaveta pela esquerda (SidePanel side=\"left\"), sempre expandidos, com itens de 44 px para o toque.",
              )}</p>
            </TextoDaParte>
          ),
          acessibilidade: (
            <ListaVerificada itens={[
              t("The menu is an <aside> with a name and the pages are in a <nav> with a name.", "O menu é um <aside> com nome e as páginas ficam num <nav> com nome."),
              t("Current page with aria-current=\"page\" (colour and background, never colour alone).", "Página atual com aria-current=\"page\" (cor e fundo, nunca só cor)."),
              t("Collapse button with aria-expanded and aria-controls.", "Botão recolher com aria-expanded e aria-controls."),
              t("Collapsed, each item keeps its name and counter for screen readers.", "Recolhido, cada item mantém nome e contador para leitores de tela."),
              t("Groups that open have aria-expanded.", "Grupos que abrem têm aria-expanded."),
              t("Items of 44 px in the drawer; 36 px in the fixed column with a mouse.", "Itens de 44 px na gaveta; 36 px na coluna fixa, com mouse."),
            ]} />
          ),
          "boas-praticas": (
            <BoasPraticas
              faca={[
                t("Order by use: what is used most comes first.", "Ordene pelo uso: o mais usado vem primeiro."),
                t("Give every first-level item an icon of the same family.", "Dê a todo item de primeiro nível um ícone da mesma família."),
                t("Use the same name in the menu, in the trail and in the page title.", "Use o mesmo nome no menu, na trilha e no título da página."),
                t("Save the collapsed choice per panel (chave).", "Guarde a escolha de recolher por painel (chave)."),
              ]}
              naoFaca={[
                t("Put actions (New, Export) in the menu: they go in the page header.", "Pôr ações (Novo, Exportar) no menu: elas vão no cabeçalho interno."),
                t("Nest groups inside groups.", "Pôr grupo dentro de grupo."),
                t("Cover the content with the fixed menu.", "Cobrir o conteúdo com o menu fixo."),
              ]}
            />
          ),
          exemplos: <MolduraDoExemplo rotulo={t("Complete panel (fictitious data)", "Painel completo (dados fictícios)")}><PainelTemplate /></MolduraDoExemplo>,
          especificacoes: (
            <ListaVerificada colunas={1} itens={[
              t("Width 240 px expanded and 64 px collapsed; surface --sidebar with a border on the right.", "Largura de 240 px expandido e 64 px recolhido; superfície --sidebar com borda à direita."),
              t("Item: text --text-body-sm, 16 px icon, radius --radius-sm, 36 px tall (44 px in the drawer).", "Item: texto --text-body-sm, ícone de 16 px, raio --radius-sm, 36 px de altura (44 px na gaveta)."),
              t("Active: --primary-suave and --primary-text. Hover: --accent.", "Ativo: --primary-suave e --primary-text. Hover: --accent."),
              t("Counter: ContadorDoPainel in --primary with white text.", "Contador: ContadorDoPainel em --primary com texto branco."),
              t("Motion: width with --duration-normal and --ease-in-out; off with reduced motion.", "Movimento: largura com --duration-normal e --ease-in-out; desligado com movimento reduzido."),
            ]} />
          ),
        }}
      />
    </div>
  );
}
