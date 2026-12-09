import React, { useEffect, useState } from "react";
import { LayoutTemplate, LogOut, Mail, Megaphone, MonitorSmartphone, PanelTop, Settings, ShoppingBag, Store } from "lucide-react";
import logoIconRed from "../../../imports/IconeLogo-red.png";
import { useI18n } from "../../i18n";
import { AbasDaPagina } from "../ui/painel-cabecalho";
import { CabecalhoDoSite } from "../ui/cabecalho-do-site";
import { BarraSuperiorDoPainel, BotaoDeNotificacoes, CampoDeBuscaGlobal } from "../ui/painel-shell";
import { MenuDaConta, ItemDaConta } from "../ui/menu-da-conta";
import { Button } from "../ui/button";
import { SectionHeader } from "./shared/SectionHeader";
import { Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas, useLarguraMinima,
} from "./shared/DocDeComponente";
import { useSecoesDoHeader } from "./HeaderShowcase";
import { SecaoCabecalhoDoSite } from "./MoldurasShowcase";
import { SecaoCabecalhoSemItens } from "./shared/PecasDoProdutoDocs";
import { PainelTemplate } from "./PainelTemplates";
import { MenuDaContaDocs } from "./shared/MenuDaContaDocs";

/*
 * Página Componentes › Navegação › Header global: o header que se repete em todas as páginas, em duas abas.
 * Landing page: o CabecalhoDoSite (sites e landing pages, antes do login). Área administrativa: a barra superior das
 * telas depois do login (BarraSuperiorDoPainel e as peças dela). Cada aba segue as 12 partes das páginas de componente.
 * Nomes e dados dos exemplos são fictícios.
 */

export type AbaDoHeaderGlobal = "landing" | "admin";

const ANCORAS_DA_LANDING = /^(header-global-landing.*|cabecalhos-site|site-cabecalho|molduras-cabecalho|header(-.*)?|cabecalho-sem-itens)$/;
const ANCORAS_DO_ADMIN = /^(header-global-admin.*|cabecalhos-area-logada|barra-superior|menu-da-conta)$/;

/** Em qual aba fica uma âncora (para os links antigos abrirem a aba certa). */
export function abaDoHeaderGlobal(ancora?: string | null): AbaDoHeaderGlobal | null {
  if (!ancora) return null;
  if (ANCORAS_DO_ADMIN.test(ancora)) return "admin";
  if (ANCORAS_DA_LANDING.test(ancora)) return "landing";
  return null;
}

const nada = (e: React.MouseEvent) => e.preventDefault();

/* ── Exemplos ao vivo (nomes fictícios) ── */

function HeaderDeLanding({ tela: telaPedida, completo = true }: { tela?: "computador" | "celular"; completo?: boolean }) {
  const { t } = useI18n();
  // Sem tela pedida: o desenho de computador só onde ele cabe inteiro; abaixo disso, o do celular.
  const cabe = useLarguraMinima(1024);
  const tela = telaPedida ?? (cabe ? "computador" : "celular");
  return (
    <div className="relative h-[4.5rem]" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a")) e.preventDefault(); }}>
      <CabecalhoDoSite
        posicao="absolute"
        tela={tela}
        modelo="faixa"
        transparenteNoTopo={false}
        esconderAoRolar={false}
        inicioHref="#inicio"
        rotuloInicio={t("Example brand: home page", "Marca de exemplo: página inicial")}
        itens={[
          { id: "como", rotulo: t("How it works", "Como funciona"), href: "#como" },
          { id: "planos", rotulo: t("Plans", "Planos"), href: "#planos" },
          { id: "duvidas", rotulo: t("FAQ", "Dúvidas"), href: "#duvidas" },
        ]}
        atual="como"
        contato={completo ? { rotulo: "contato@exemplo.com", href: "#contato", icone: <Mail aria-hidden /> } : undefined}
        busca={completo ? { aoAbrir: () => {}, rotulo: t("Search the site", "Buscar no site") } : undefined}
        acaoSecundaria={{ rotulo: t("Sign in", "Entrar"), href: "#entrar" }}
        acao={{ rotulo: t("Sign up", "Cadastrar"), href: "#cadastrar" }}
        textos={{ principal: t("Main (example)", "Principal (exemplo)") }}
      />
    </div>
  );
}

function BarraDeExemplo({ completa = true, celular: celularPedido }: { completa?: boolean; celular?: boolean }) {
  const { t } = useI18n();
  const cabe = useLarguraMinima(768);
  const celular = celularPedido ?? !cabe;
  return (
    <BarraSuperiorDoPainel>
      {celular && (
        <Button variant="ghost" size="icon" aria-label={t("Open menu", "Abrir menu")} className="size-11" data-parte="botao-do-menu">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
        </Button>
      )}
      <span className="flex min-w-0 items-center gap-2" data-parte="marca">
        <img src={logoIconRed} alt={t("Example brand", "Marca de exemplo")} className="h-8 w-8 shrink-0 object-contain" />
        {!celular && completa && <span className="truncate text-body-sm font-semibold text-muted-foreground" data-parte="ambiente">{t("Admin panel", "Painel administrativo")}</span>}
      </span>
      {completa && !celular && <CampoDeBuscaGlobal placeholder={t("Search the panel", "Buscar no painel")} className="mx-auto max-w-sm" />}
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        {completa && <BotaoDeNotificacoes naoLidas={3} aria-label={t("Notifications, 3 unread", "Notificações, 3 não lidas")} />}
        <MenuDaConta nome="Ana Oliveira" email="ana@exemplo.com" rotuloDoGatilho={t("Account of Ana Oliveira. Open account menu", "Conta de Ana Oliveira. Abrir menu da conta")}>
          <ItemDaConta icone={<Settings />}>{t("Settings", "Configurações")}</ItemDaConta>
          <ItemDaConta icone={<LogOut />}>{t("Sign out", "Sair")}</ItemDaConta>
        </MenuDaConta>
      </div>
    </BarraSuperiorDoPainel>
  );
}

/* ── Aba Landing page ── */

function AbaLanding() {
  const { t } = useI18n();
  const noComputador = useLarguraMinima(1024);
  const rotuloDoDesenho = noComputador ? t("Computer", "Computador") : t("Phone (links and actions in the Menu button)", "Celular (links e ações no botão Menu)");
  const s = useSecoesDoHeader();
  return (
    <PartesDoComponente
      prefixo="header-global-landing"
      partes={{
        "visao-geral": (
          <>
            <TextoDaParte>
              <p>{t(
                "The global header is the band at the top that repeats on every page of a site or landing page. It shows whose site it is (the logo), where the person can go (the links to the pages or sections) and the next step (the actions, such as Sign in and Sign up).",
                "O header global é a faixa do topo que se repete em todas as páginas de um site ou landing page. Ele mostra de quem é o site (o logo), para onde a pessoa pode ir (os links das páginas ou seções) e qual é o próximo passo (as ações, como Entrar e Cadastrar).",
              )}</p>
              <p>{t(
                "It is a single component, CabecalhoDoSite, made of parts that come in or go out according to the page: only the logo is always there.",
                "É um componente só, o CabecalhoDoSite, feito de partes que entram ou saem conforme a página: só o logo está sempre lá.",
              )} <Mono>ui/cabecalho-do-site.tsx</Mono></p>
            </TextoDaParte>
            <MolduraDoExemplo rotulo={rotuloDoDesenho}><HeaderDeLanding /></MolduraDoExemplo>
          </>
        ),
        contextos: (
          <ContextosDeUso
            usar={[
              { icone: <LayoutTemplate />, titulo: t("Site with several pages", "Site com várias páginas"), texto: t("Each link is a page; the current one is marked.", "Cada link é uma página; a atual fica marcada.") },
              { icone: <PanelTop />, titulo: t("One-page landing page", "Landing page de uma página"), texto: t("Each link takes to a section of the same page.", "Cada link leva a uma seção da mesma página.") },
              { icone: <Megaphone />, titulo: t("Campaign page", "Página de campanha"), texto: t("Few links or none: the logo and one action are enough.", "Poucos links ou nenhum: o logo e uma ação bastam.") },
              { icone: <MonitorSmartphone />, titulo: t("Page with a cover", "Página com capa"), texto: t("Over a photo or gradient, transparent at the top and solid after scrolling.", "Sobre foto ou degradê, transparente no topo e sólido depois de rolar.") },
            ]}
            naoUsar={[
              t("Screens after login: use the Admin area tab.", "Telas depois do login: use a aba Área administrativa."),
              t("Inside cards, windows or panels: the header always sits at the top of the page.", "Dentro de cards, janelas ou painéis: o header fica sempre no topo da página."),
            ]}
          />
        ),
        anatomia: (
          <AnatomiaInterativa largo
            rotulo={rotuloDoDesenho}
            exemplo={<HeaderDeLanding />}
            partes={[
              { nome: t("Logo", "Logo"), descricao: t("Takes to the home page. The full logo turns into the symbol when scrolling.", "Leva à página inicial. O logo completo vira o símbolo ao rolar."), seletor: 'a[href="#inicio"]' },
              { nome: t("Links", "Links"), descricao: t("Pages or sections; the current one has underline and colour.", "Páginas ou seções; a atual tem sublinhado e cor."), seletor: "nav" },
              { nome: t("Contact", "Contato"), descricao: t("Direct channel (phone, e-mail, chat), discreet, before the actions.", "Canal direto (telefone, e-mail, conversa), discreto, antes das ações."), seletor: '[data-slot="cabecalho-contato"]' },
              { nome: t("Search", "Busca"), descricao: t("The magnifier opens the search of the site.", "A lupa abre a busca do site."), seletor: '[data-slot="cabecalho-busca"]' },
              { nome: t("Secondary action", "Ação secundária"), descricao: t("For example, Sign in.", "Por exemplo, Entrar."), seletor: '[data-slot="cabecalho-acao-secundaria"]' },
              { nome: t("Main action", "Ação principal"), descricao: t("The next step of the page, for example Sign up.", "O próximo passo da página, por exemplo Cadastrar."), seletor: '[data-slot="cabecalho-acao"]' },
              { nome: t("Phone menu", "Menu do celular"), descricao: t("On phones, the links and actions go into the Menu button (see Responsiveness).", "No celular, os links e as ações vão para o botão Menu (veja Responsividade).") },
            ]}
          />
        ),
        atributos: (
          <TabelaDeAtributos
            legenda={t("Attributes of the global header (landing page)", "Atributos do header global (landing page)")}
            atributos={[
              { prop: "itens", nome: t("Links", "Links"), uso: "obrigatorio", descricao: t("Pages or sections. An empty list hides the links and the Menu button.", "Páginas ou seções. Lista vazia esconde os links e o botão Menu.") },
              { prop: "atual", nome: t("Current page", "Página atual"), uso: "condicional", descricao: t("With links: the id of the current page or section.", "Com links: o id da página ou seção atual.") },
              { prop: "logo", nome: t("Logo", "Logo"), uso: "opcional", descricao: t("Own logo (full and symbol).", "Logo próprio (completo e símbolo)."), padrao: t("DS logo", "Logo do DS") },
              { prop: "acao", nome: t("Main action", "Ação principal"), uso: "opcional", descricao: t("Link or button.", "Link ou botão.") },
              { prop: "acaoSecundaria", nome: t("Secondary action", "Ação secundária"), uso: "opcional", descricao: t("Before the main action.", "Antes da ação principal.") },
              { prop: "contato", nome: t("Contact", "Contato"), uso: "opcional", descricao: t("Name, link and icon of a direct channel.", "Nome, link e ícone de um canal direto.") },
              { prop: "busca", nome: t("Search", "Busca"), uso: "opcional", descricao: t("What the magnifier opens (aoAbrir) and its name.", "O que a lupa abre (aoAbrir) e o nome dela."), padrao: t("Search", "Buscar") },
              { prop: "modelo", nome: t("Model", "Modelo"), uso: "opcional", descricao: t("Floating pill or full-width bar.", "Pílula flutuante ou faixa inteira."), padrao: "pilula" },
              { prop: "superficie", nome: t("Surface behind", "Superfície atrás"), uso: "opcional", descricao: t("\"escura\" over a photo or dark cover.", "\"escura\" sobre foto ou capa escura."), padrao: "clara" },
              { prop: "transparenteNoTopo", nome: t("Transparent at the top", "Transparente no topo"), uso: "opcional", descricao: t("Bar without background until scrolling.", "Faixa sem fundo até rolar."), padrao: "true" },
              { prop: "iconeAoRolar", nome: t("Symbol on scroll", "Símbolo ao rolar"), uso: "opcional", descricao: t("Full logo becomes the symbol.", "O logo completo vira o símbolo."), padrao: "true" },
              { prop: "esconderAoRolar", nome: t("Hide on scroll", "Some ao rolar"), uso: "opcional", descricao: t("Hides going down, comes back going up.", "Some ao descer, volta ao subir."), padrao: "true" },
              { prop: "telaLarga", nome: t("Computer from", "Computador a partir de"), uso: "opcional", descricao: t("Width where the links appear.", "Largura em que os links aparecem."), padrao: "md" },
              { prop: "comoLink", nome: t("Router link", "Link do roteador"), uso: "condicional", descricao: t("In a product with its own router (for example, Next.js).", "Em produto com roteador próprio (por exemplo, Next.js).") },
            ]}
          />
        ),
        variacoes: <div className="space-y-16">{s.demo}{s.modelos}{s.fundos}</div>,
        combinacoes: (
          <div className="space-y-10">
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Complete", "Completo"), atributos: ["itens", "contato", "busca", "acaoSecundaria", "acao"], quando: t("Sites with many sections, a search and an account.", "Sites com muitas seções, busca e conta.") },
                { nome: t("Institutional", "Institucional"), atributos: ["itens", "acao"], quando: t("Pages and one action (for example, Contact).", "Páginas e uma ação (por exemplo, Contato).") },
                { nome: t("Product landing page", "Landing page de produto"), atributos: ["itens", "acaoSecundaria", "acao"], quando: t("Sections of the page, Sign in and Sign up.", "Seções da página, Entrar e Cadastrar.") },
                { nome: t("Campaign", "Campanha"), atributos: ["acao"], quando: t("Only the logo and one action: no links and no Menu button.", "Só o logo e uma ação: sem links e sem botão Menu.") },
              ]}
            />
            <SecaoCabecalhoSemItens />
          </div>
        ),
        estados: (
          <div className="space-y-6">
            <ListaVerificada
              itens={[
                t("Link: hover in the brand colour; current page with underline and colour (aria-current).", "Link: hover na cor da marca; página atual com sublinhado e cor (aria-current)."),
                t("Actions and search: hover, focus ring and pressed state of the DS button.", "Ações e busca: hover, anel de foco e toque do botão do DS."),
                t("Keyboard focus inside the header brings it back when it is hidden.", "O foco do teclado dentro do header traz ele de volta quando está escondido."),
              ]}
            />
            {s.rolagem}
          </div>
        ),
        responsividade: s.celular,
        acessibilidade: (
          <div className="space-y-6">
            {s.acessibilidade}
            <ListaVerificada itens={[
              t("Search: icon-only button with a name (\"Search\") and a hint on hover.", "Busca: botão só com ícone, com nome (\"Buscar\") e dica ao passar o mouse."),
              t("Contact: the text says the channel; the icon is decorative.", "Contato: o texto diz o canal; o ícone é decorativo."),
            ]} />
          </div>
        ),
        "boas-praticas": s.uso,
        exemplos: (
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-6">
              <MolduraDoExemplo rotulo={t("Product landing page", "Landing page de produto")}><HeaderDeLanding completo={false} /></MolduraDoExemplo>
              <MolduraDoExemplo rotulo={t("Same header · phone", "O mesmo header · celular")} className="max-w-sm"><HeaderDeLanding tela="celular" /></MolduraDoExemplo>
            </div>
            <SecaoCabecalhoDoSite />
          </div>
        ),
        especificacoes: s.tokens,
      }}
    />
  );
}

/* ── Aba Área administrativa ── */

function AbaAdmin() {
  const { t } = useI18n();
  return (
    <PartesDoComponente
      prefixo="header-global-admin"
      partes={{
        "visao-geral": (
          <>
            <TextoDaParte>
              <p>{t(
                "In the screens after login, the global header is the top bar: white, across the whole width, fixed at the top, above the side menu and the content. On the left, the brand (and, if useful, the name of the area); on the right, what the person uses on every screen: the search of the panel, the notifications and the account.",
                "Nas telas depois do login, o header global é a barra superior: branca, na largura toda, fixa no topo, acima do menu lateral e do conteúdo. À esquerda, a marca (e, se ajudar, o nome da área); à direita, o que a pessoa usa em toda tela: a busca do painel, as notificações e a conta.",
              )}</p>
              <p>{t("Pieces:", "Peças:")} <Mono>BarraSuperiorDoPainel</Mono> <Mono>CampoDeBuscaGlobal</Mono> <Mono>BotaoDeNotificacoes</Mono> <Mono>MenuDaConta</Mono> · <Mono>ui/painel-shell.tsx</Mono></p>
            </TextoDaParte>
            <MolduraDoExemplo rotulo={t("Example", "Exemplo")}><BarraDeExemplo /></MolduraDoExemplo>
          </>
        ),
        contextos: (
          <ContextosDeUso
            usar={[
              { icone: <Store />, titulo: t("Management panels", "Painéis de gestão"), texto: t("Every screen of the logged-in area, with the side menu.", "Todas as telas da área logada, com o menu lateral.") },
              { icone: <ShoppingBag />, titulo: t("Customer area", "Área do cliente"), texto: t("Orders, profile and messages after login.", "Pedidos, perfil e mensagens depois do login.") },
            ]}
            naoUsar={[
              t("Public pages before login: use the Landing page tab.", "Páginas públicas antes do login: use a aba Landing page."),
              t("Title, trail and actions of a screen: those go in the page header (Page structure › Page header).", "Título, trilha e ações de uma tela: ficam no cabeçalho interno (Estrutura de página › Cabeçalho interno)."),
            ]}
          />
        ),
        anatomia: (
          <AnatomiaInterativa largo
            rotulo={t("Computer", "Computador")}
            exemplo={<BarraDeExemplo />}
            partes={[
              { nome: t("Brand", "Marca"), descricao: t("Logo or symbol of the product.", "Logo ou símbolo do produto."), seletor: '[data-parte="marca"] img' },
              { nome: t("Name of the area", "Nome da área"), descricao: t("Optional: says which panel the person is in.", "Opcional: diz em qual painel a pessoa está."), seletor: '[data-parte="ambiente"]' },
              { nome: t("Panel search", "Busca do painel"), descricao: t("Opens the global search (Ctrl + K).", "Abre a busca global (Ctrl + K)."), seletor: '[data-slot="busca-global"]' },
              { nome: t("Notifications", "Notificações"), descricao: t("Bell of 44 px with the unread counter.", "Sino de 44 px com o contador de não lidas."), seletor: 'button:has([data-slot="contador-do-painel"])' },
              { nome: t("Account", "Conta"), descricao: t("Avatar that opens the account menu.", "Avatar que abre o menu da conta."), seletor: '[aria-haspopup="menu"]' },
              { nome: t("Menu button", "Botão do menu"), descricao: t("Below 1024 px, on the left: opens the side menu in a drawer.", "Abaixo de 1024 px, à esquerda: abre o menu lateral numa gaveta.") },
            ]}
          />
        ),
        atributos: (
          <TabelaDeAtributos
            legenda={t("Parts of the top bar", "Partes da barra superior")}
            atributos={[
              { prop: "BarraSuperiorDoPainel", nome: t("Bar", "Barra"), uso: "obrigatorio", descricao: t("The band: 64 px, white, border below. Receives the parts as children.", "A faixa: 64 px, branca, borda embaixo. Recebe as partes como filhos.") },
              { prop: t("logo (img)", "logo (img)"), nome: t("Brand", "Marca"), uso: "obrigatorio", descricao: t("With the name of the brand in the alt.", "Com o nome da marca no alt.") },
              { prop: "MenuDaConta", nome: t("Account", "Conta"), uso: "obrigatorio", descricao: t("Name, e-mail and the account items.", "Nome, e-mail e os itens da conta.") },
              { prop: t("text", "texto"), nome: t("Name of the area", "Nome da área"), uso: "opcional", descricao: t("When the product has more than one panel.", "Quando o produto tem mais de um painel.") },
              { prop: "CampoDeBuscaGlobal", nome: t("Panel search", "Busca do painel"), uso: "opcional", descricao: t("placeholder, atalho and onAbrir.", "placeholder, atalho e onAbrir."), padrao: "Ctrl + K" },
              { prop: "BotaoDeNotificacoes", nome: t("Notifications", "Notificações"), uso: "opcional", descricao: t("naoLidas and indicador (number or dot).", "naoLidas e indicador (número ou ponto)."), padrao: "numero" },
              { prop: "Button (≡)", nome: t("Menu button", "Botão do menu"), uso: "condicional", descricao: t("Below 1024 px, when there is a side menu.", "Abaixo de 1024 px, quando há menu lateral.") },
            ]}
          />
        ),
        variacoes: (
          <div className="grid grid-cols-1 gap-6">
            <MolduraDoExemplo rotulo={t("Complete: brand, area, search, notifications and account", "Completa: marca, área, busca, notificações e conta")}><BarraDeExemplo /></MolduraDoExemplo>
            <MolduraDoExemplo rotulo={t("Minimal: brand and account", "Mínima: marca e conta")}><BarraDeExemplo completa={false} /></MolduraDoExemplo>
          </div>
        ),
        combinacoes: (
          <TabelaDeCombinacoes
            combinacoes={[
              { nome: t("Daily panel", "Painel de uso diário"), atributos: ["CampoDeBuscaGlobal", "BotaoDeNotificacoes", "MenuDaConta"], quando: t("Many pages and things that arrive (messages, orders).", "Muitas páginas e coisas que chegam (mensagens, pedidos).") },
              { nome: t("Simple area", "Área simples"), atributos: ["MenuDaConta"], quando: t("Few pages and nothing that arrives: only the brand and the account.", "Poucas páginas e nada que chega: só a marca e a conta.") },
            ]}
          />
        ),
        estados: (
          <div className="space-y-6">
            <ListaVerificada itens={[
              t("Search: hover in --accent and focus ring; Ctrl + K opens it from anywhere.", "Busca: hover em --accent e anel de foco; Ctrl + K abre de qualquer lugar."),
              t("Notifications: no counter when everything is read; number up to 99, then 99+; or only a dot.", "Notificações: sem contador quando tudo está lido; número até 99, depois 99+; ou só um ponto."),
              t("Account: the menu opens below the avatar and closes with Esc or a click outside.", "Conta: o menu abre embaixo do avatar e fecha com Esc ou clique fora."),
            ]} />
          </div>
        ),
        responsividade: (
          <div className="space-y-6">
            <TextoDaParte>
              <p>{t(
                "From 1024 px: brand, search field, notifications and account, with the side menu below. Below 1024 px: the menu button comes in on the left and opens the side menu in a drawer; the name of the area leaves. Where the search field does not fit, it goes to the top of the drawer (as in this design system), so nothing is cut.",
                "A partir de 1024 px: marca, campo de busca, notificações e conta, com o menu lateral embaixo. Abaixo de 1024 px: o botão do menu entra à esquerda e abre o menu lateral numa gaveta; o nome da área sai. Onde o campo de busca não cabe, ele vai para o topo da gaveta (como neste design system), para nada ser cortado.",
              )}</p>
            </TextoDaParte>
            <MolduraDoExemplo rotulo={t("Phone", "Celular")} className="max-w-sm"><BarraDeExemplo celular /></MolduraDoExemplo>
          </div>
        ),
        acessibilidade: (
          <ListaVerificada itens={[
            t("The bar is a <header>; the side menu is a separate <nav> with a name.", "A barra é um <header>; o menu lateral é outro <nav>, com nome."),
            t("Icon-only buttons (menu, magnifier, bell) have a name; the bell says how many are unread.", "Botões só com ícone (menu, lupa, sino) têm nome; o sino diz quantas não lidas."),
            t("Touch targets of 44 × 44 px.", "Áreas de toque de 44 × 44 px."),
            t("The search shortcut is announced (aria-keyshortcuts).", "O atalho da busca é anunciado (aria-keyshortcuts)."),
            t("The account menu traps focus while open and returns it to the avatar.", "O menu da conta prende o foco enquanto aberto e devolve ao avatar."),
            t("Counter in red with white text: 4.66:1.", "Contador em vermelho com texto branco: 4,66:1."),
          ]} />
        ),
        "boas-praticas": (
          <BoasPraticas
            faca={[
              t("Keep the same bar on every screen of the area.", "Mantenha a mesma barra em todas as telas da área."),
              t("Make the bell add up the counters of the menu: the same number means the same thing.", "Faça o sino somar os contadores do menu: o mesmo número tem o mesmo sentido."),
              t("Leave titles, trails and actions of each screen to the page header.", "Deixe título, trilha e ações de cada tela para o cabeçalho interno."),
            ]}
            naoFaca={[
              t("Put page actions (New, Export) in the top bar.", "Pôr ações da página (Novo, Exportar) na barra superior."),
              t("Repeat the account menu in the side menu.", "Repetir o menu da conta no menu lateral."),
              t("Cut the brand name on narrow screens: use the symbol.", "Cortar o nome da marca em tela estreita: use o símbolo."),
            ]}
          />
        ),
        exemplos: (
          <div className="space-y-10">
            <MolduraDoExemplo rotulo={t("Complete panel (fictitious data)", "Painel completo (dados fictícios)")}><PainelTemplate /></MolduraDoExemplo>
            <MenuDaContaDocs />
          </div>
        ),
        especificacoes: (
          <ListaVerificada colunas={1} itens={[
            t("Height 64 px; side padding 12 px (16 px from 640 px); gap 8 px (12 px from 640 px).", "Altura 64 px; respiro lateral 12 px (16 px a partir de 640 px); espaço entre partes 8 px (12 px a partir de 640 px)."),
            t("Surface --card, border below --border.", "Superfície --card, borda de baixo --border."),
            t("Search field 40 px tall, border --input-borda, text --text-body-sm.", "Campo de busca com 40 px de altura, borda --input-borda, texto --text-body-sm."),
            t("Bell and menu button 44 × 44 px; counter on --primary with a 2 px ring.", "Sino e botão do menu com 44 × 44 px; contador em --primary com anel de 2 px."),
          ]} />
        ),
      }}
    />
  );
}

/** Página Header global, com as abas Landing page e Área administrativa. */
export function HeaderGlobalShowcase({ ancora }: { ancora?: string | null }) {
  const { t } = useI18n();
  const [aba, setAba] = useState<AbaDoHeaderGlobal>(() => abaDoHeaderGlobal(ancora) ?? "landing");
  useEffect(() => {
    const a = abaDoHeaderGlobal(ancora);
    if (a) setAba(a);
  }, [ancora]);
  return (
    <div id="header-global" className="scroll-mt-32 pb-16">
      <div className="space-y-6">
        <SectionHeader
          title={t("Global header", "Header global")}
          description={t(
            "The header that repeats on every page. Before login, on sites and landing pages; after login, the top bar of the admin area.",
            "O header que se repete em todas as páginas. Antes do login, nos sites e landing pages; depois do login, a barra superior da área administrativa.",
          )}
        />
        <AbasDaPagina
          idBase="header-global"
          rotulo={t("Where the header is used", "Onde o header é usado")}
          abas={[
            { valor: "landing", rotulo: t("Landing page", "Landing page") },
            { valor: "admin", rotulo: t("Admin area", "Área administrativa") },
          ]}
          valor={aba}
          onChange={(v) => setAba(v as AbaDoHeaderGlobal)}
        />
      </div>
      <div id="header-global-painel" role="tabpanel" aria-labelledby={`header-global-aba-${aba}`} className="mt-10 outline-none">
        {aba === "landing" ? <AbaLanding /> : <AbaAdmin />}
      </div>
    </div>
  );
}
