import { VejaEm } from "./shared/VejaEm";
import React, { useRef, useState } from "react";
import { FolderOpen, LockKeyhole, LogIn, Mail, Monitor, Plus, SearchX, Smartphone } from "lucide-react";
import { useI18n } from "../../i18n";
import { SectionBlock, ShowcaseCard, Moldura, ConteudoFalso } from "./shared/SectionBlock";
import { Callout } from "./shared/Guidance";
import { CabecalhoDoSite } from "../ui/cabecalho-do-site";
import { MolduraDeConta } from "../ui/moldura-de-conta";
import { EstadoVazio, EstadoFinal, PaginaDeErro } from "../ui/estado-vazio";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Logo } from "../ui/logo";
import { LinkDeTexto, LinkDeVoltar, LinkPularConteudo } from "../ui/links";
import { Button } from "../ui/button";
import { Campo } from "../ui/campo";
import { PasswordInput } from "../ui/password-field";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { SegmentedControl } from "../ui/segmented-control";
import { RodapeSite } from "../ui/rodape-site";
import { GradeDeCards, ItemDaGrade } from "../ui/grade-de-cards";
import { PaginaAbaixoDoCabecalho } from "./shared/PaginaAbaixoDoCabecalho";
import logoSobreClaro from "../../../imports/Logo-Horizontal-DarkMode.png";

/* Molduras e estados: cabeçalho do site, rodapé, moldura das telas de conta, estados vazio/final/erro,
   alerta por tom e logo. */

function DemoCabecalho() {
  const { t } = useI18n();
  const [tela, setTela] = useState<"celular" | "computador">("celular");
  const [modelo, setModelo] = useState<"pilula" | "faixa">("pilula");
  const rolagem = useRef<HTMLDivElement>(null);
  const itens = [
    { id: "inicio", rotulo: t("Home", "Início"), href: "#molduras-cabecalho" },
    { id: "projeto", rotulo: t("Programme", "Programa"), href: "#molduras-cabecalho" },
    { id: "sobre", rotulo: t("About", "Sobre"), href: "#molduras-cabecalho" },
  ];
  return (
    <ShowcaseCard>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SegmentedControl
          size="lg"
          aria-label={t("Screen", "Tela")}
          value={tela}
          onValueChange={setTela}
          options={[
            { value: "celular", label: t("Phone", "Celular"), icon: <Smartphone aria-hidden /> },
            { value: "computador", label: t("Desktop", "Computador"), icon: <Monitor aria-hidden /> },
          ]}
        />
        {tela === "computador" && (
          <SegmentedControl
            size="lg"
            aria-label={t("Model", "Modelo")}
            value={modelo}
            onValueChange={setModelo}
            options={[{ value: "pilula", label: t("Pill", "Pílula") }, { value: "faixa", label: t("Strip", "Faixa") }]}
          />
        )}
      </div>
      <p className="mb-3 text-body-sm text-muted-foreground">{t("Scroll inside the box: the header hides when you scroll down and comes back when you scroll up.", "Role dentro da caixa: o cabeçalho some ao descer e volta ao subir.")}</p>
      <Moldura className={`mx-auto ${tela === "celular" ? "max-w-[390px]" : ""}`}>
        <div ref={rolagem} className="relative h-[26rem] overflow-y-auto">
          <CabecalhoDoSite
            itens={itens}
            atual="projeto"
            modelo={modelo}
            tela={tela}
            raiz={rolagem}
            acao={{ rotulo: "Contato", icone: <Mail aria-hidden /> }}
          />
          <ConteudoFalso />
        </div>
      </Moldura>
    </ShowcaseCard>
  );
}

function DemoConta() {
  const { t } = useI18n();
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(true);
  return (
    <Moldura>
      <MolduraDeConta
        telaCheia={false}
        selo={t("Restricted area", "Área restrita")}
        titulo={t("Sign in", "Entrar")}
        descricao={t("Access your account to continue on the platform.", "Acesse sua conta para continuar na plataforma.")}
        inicioHref="#molduras-conta"
      >
        <form className="grid gap-y-(--espaco-entre-campos)" onSubmit={e => e.preventDefault()}>
          <Campo rotulo={t("E-mail", "E-mail")} type="email" autoComplete="username" placeholder="nome@exemplo.com" />
          {/* "Esqueci minha senha" logo abaixo da senha: link com ícone, 32 px de desenho e 44 px de toque no celular. */}
          <div className="grid justify-items-start gap-1">
            <PasswordInput label={t("Password", "Senha")} value={senha} onValueChange={setSenha} textos={{ mostrar: t("Show password", "Mostrar senha"), ocultar: t("Hide password", "Ocultar senha") }} className="w-full" />
            <Button type="button" variant="link" size="sm" className="gap-2 px-0 has-[>svg]:px-0">
              <LockKeyhole aria-hidden />
              {t("I forgot my password", "Esqueci minha senha")}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="moldura-conta-lembrar" checked={lembrar} onCheckedChange={v => setLembrar(v === true)} />
            <Label htmlFor="moldura-conta-lembrar">{t("Stay signed in", "Permanecer conectado")}</Label>
          </div>
          <Button type="submit" size="lg" className="w-full"><LogIn aria-hidden />{t("Sign in", "Entrar")}</Button>
        </form>
      </MolduraDeConta>
    </Moldura>
  );
}

export function MoldurasShowcase() {
  const { t } = useI18n();
  return (
    <div className="space-y-20">
      {/* O cabeçalho do site fica em Navegação › Header global, aba Landing page. */}
      <VejaEm
        secao="header-global"
        ancora="molduras-cabecalho"
        titulo={t("Site header", "Cabeçalho do site")}
        texto={t("It is in Components › Navigation › Global header, in the Landing page tab.", "Fica em Componentes › Navegação › Header global, na aba Landing page.")}
        rotuloBotao={t("See Global header", "Ver Header global")}
      />

      <SectionBlock
        id="molduras-rodape"
        titulo={t("Site footer", "Rodapé do site")}
        quando={t(
          "The footer is a DS component (RodapeSite), in three variants (light, dark and compact): logo and links on top; copyright, city and design system credit at the bottom.",
          "O rodapé é um componente do DS (RodapeSite), em três variantes (claro, escuro e compacto): logo e links em cima; direitos, cidade e crédito do design system embaixo.",
        )}
        arquivo="ui/rodape-site.tsx"
        nomes={["RodapeSite"]}
        api={`<RodapeSite variante="claro" logo="/logo-dm.png" onPreferenciasCookies={abrirAvisoCookies} />`}
      >
        <div className="overflow-hidden rounded-xl border border-border">
          <RodapeSite variante="claro" logo={logoSobreClaro} links={[{ href: "#molduras-rodape", rotulo: "Home" }, { href: "#molduras-rodape", rotulo: t("Services", "Serviços") }, { href: "#molduras-rodape", rotulo: t("Partners", "Parceiros") }, { href: "#molduras-rodape", rotulo: t("Privacy policy", "Política de privacidade") }]} areaRestrita={{ href: "#molduras-rodape", rotulo: t("Admin area", "Área administrativa") }} />
        </div>
        <Callout title={t("What it brings", "O que ele traz")}>
          {t(
            "Navigation links, privacy policy, cookie preferences and admin area, plus copyright, city and design system credit, in three variants. Every text comes through props.",
            "Links de navegação, política de privacidade, preferências de cookies e área administrativa, mais direitos, cidade e crédito do design system, em três variantes. Todos os textos vêm por props.",
          )}
        </Callout>
      </SectionBlock>

      <SectionBlock
        id="molduras-conta"
        titulo={t("Account frame", "Moldura de conta")}
        quando={t(
          "Sign in, set or reset password, expired link, no access: one narrow card with the official logo, an optional tag, the title and a supporting sentence (all centred), then the form and the links below. On the phone the logo sits inside the card, at the top; from 768 px it is centred above the card. With the brand column (lateral), from 768 px the logo moves into it: at the top, aligned to the left with the column text. With fundo=\"gradiente\", the greyscale animated gradient sits behind the card and the card has no border.",
          "Entrar, criar ou redefinir senha, link expirado, sem acesso: um card estreito com o logo oficial, a etiqueta opcional, o título e uma frase de apoio (tudo centralizado), depois o formulário e os links. No celular o logo fica dentro do card, no alto; do 768 px em diante, centralizado acima do card. Com a coluna da marca (lateral), do 768 px em diante o logo vai para dentro dela: no alto, alinhado à esquerda com o texto da coluna. Com fundo=\"gradiente\", o gradiente animado em escala de cinza fica atrás do card, e o card fica sem borda.",
        )}
        arquivo="ui/moldura-de-conta.tsx"
        nomes={["MolduraDeConta"]}
        api={`<MolduraDeConta selo="Área restrita" titulo="Entrar" descricao="Acesse sua conta para continuar na plataforma.">
  <form>
    <Campo rotulo="E-mail" type="email" />
    <PasswordInput label="Senha" />
    <Button variant="link" size="sm"><LockKeyhole aria-hidden /> Esqueci minha senha</Button>
    <Checkbox /> Permanecer conectado
    <Button type="submit" size="lg" className="w-full"><LogIn aria-hidden /> Entrar</Button>
    <Alert tom="erro">…</Alert>
  </form>
</MolduraDeConta>`}
        faca={[
          t("Logo, tag, title and sentence centred; fields, buttons and alerts aligned to the left, full width.", "Logo, etiqueta, título e frase centralizados; campos, botões e alertas alinhados à esquerda, na largura toda."),
          t("\"I forgot my password\" right below the password field, as a link with an icon.", "\"Esqueci minha senha\" logo abaixo do campo de senha, como link com ícone."),
          t("One primary button, full width, with an icon, at the end of the form; the error alert goes below it.", "Um botão primário na largura toda, com ícone, no fim do formulário; o alerta de erro vem abaixo dele."),
        ]}
        naoFaca={[
          t("Don't centre the fields or the field labels.", "Não centralize os campos nem os rótulos dos campos."),
          t("On the computer, don't put the logo in the form column; don't add menus or the site footer around it.", "No computador, não ponha o logo na coluna do formulário; não ponha menu nem rodapé do site em volta."),
        ]}
      >
        <DemoConta />
      </SectionBlock>

      <SectionBlock
        id="molduras-estados"
        titulo={t("Empty, final and error states", "Estados vazio, final e de erro")}
        quando={t(
          "EstadoVazio when a list has nothing yet (or a filter emptied it); EstadoFinal at the end of a flow (sign-up sent, survey done); PaginaDeErro for a whole page (404, no access).",
          "EstadoVazio quando uma lista ainda não tem nada (ou o filtro esvaziou); EstadoFinal no fim de um fluxo (cadastro enviado, pesquisa concluída); PaginaDeErro para uma página inteira (404, sem acesso).",
        )}
        arquivo="ui/estado-vazio.tsx"
        nomes={["EstadoVazio", "EstadoFinal", "PaginaDeErro"]}
        api={`<EstadoVazio icone={<FolderOpen />} titulo="Nenhum comunicado ainda" descricao="…" acoes={<Button>Escrever comunicado</Button>} />
<EstadoFinal tom="sucesso" titulo="Cadastro enviado" descricao="…" acoes={<Button asChild><a href="/">Voltar ao início</a></Button>} />
<PaginaDeErro codigo="404" titulo="Página não encontrada" acoes={<Button asChild><a href="/">Voltar ao início</a></Button>} />`}
        faca={[
          t("Say why it is empty and what to do next, in one sentence.", "Diga por que está vazio e o que fazer, numa frase."),
          t("Keep the icon informative (coloured on a grey base): the empty state is not clickable, the button is.", "Deixe o ícone informativo (colorido na base cinza): o estado vazio não se toca, o botão sim."),
        ]}
        naoFaca={[
          t("Don't show an empty table with only the header.", "Não mostre uma tabela vazia só com o cabeçalho."),
          t("Don't use the error page for a field error: that goes next to the field.", "Não use a página de erro para erro de campo: ele fica junto do campo."),
        ]}
      >
        <GradeDeCards className="md:grid-cols-2 gap-4">
          <ItemDaGrade>
            <ShowcaseCard className="h-full" rotulo={t("Empty · no results", "Vazio · nenhum resultado")}>
              <EstadoVazio
                tamanho="sm"
                nivel={3}
                icone={<SearchX />}
                titulo={t("No results for this filter", "Nenhum resultado para este filtro")}
                descricao={t("Try another status or clear the filters.", "Tente outro status ou limpe os filtros.")}
                acoes={<Button variant="outline">{t("Clear filters", "Limpar filtros")}</Button>}
              />
            </ShowcaseCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <ShowcaseCard className="h-full" rotulo={t("Empty · invitation to start", "Vazio · convite a começar")}>
              <EstadoVazio
                tamanho="sm"
                nivel={3}
                icone={<FolderOpen />}
                titulo={t("No announcements yet", "Nenhum comunicado ainda")}
                descricao={t("Announcements you write appear here, with who received them.", "Os comunicados que você escrever aparecem aqui, com quem recebeu.")}
                acoes={<Button><Plus aria-hidden />{t("Write announcement", "Escrever comunicado")}</Button>}
              />
            </ShowcaseCard>
          </ItemDaGrade>
        </GradeDeCards>
        <ShowcaseCard rotulo={t("Empty · inside a list (variante=\"lista\")", "Vazio · dentro de uma lista (variante=\"lista\")")}>
          <EstadoVazio
            variante="lista"
            nivel={3}
            icone={<FolderOpen />}
            titulo={t("No partner waiting for a reply", "Nenhum parceiro esperando resposta")}
            descricao={t("New sign-ups appear here.", "Os cadastros novos aparecem aqui.")}
            acoes={<Button variant="outline" size="sm">{t("See all partners", "Ver todos os parceiros")}</Button>}
          />
        </ShowcaseCard>
        <ShowcaseCard rotulo={t("Final state", "Estado final")}>
          <EstadoFinal
            focarAoAparecer={false}
            titulo={t("Sign-up sent", "Cadastro enviado")}
            descricao={t("We received your details. Our team replies by e-mail within 5 working days.", "Recebemos seus dados. Nossa equipe responde por e-mail em até 5 dias úteis.")}
            acoes={<><Button>{t("Back to home", "Voltar ao início")}</Button><Button variant="outline">{t("See our partners", "Ver os parceiros")}</Button></>}
          />
        </ShowcaseCard>
        <ShowcaseCard rotulo={t("Error page without frame (moldura=\"nenhuma\")", "Página de erro sem moldura (moldura=\"nenhuma\")")}>
          <PaginaDeErro
            elemento="div"
            telaCheia={false}
            codigo="403"
            titulo={t("You don't have access to this page", "Você não tem acesso a esta página")}
            descricao={t("Sign in with the account that received the invitation.", "Entre com a conta que recebeu o convite.")}
            acoes={<Button>{t("Back to home", "Voltar ao início")}</Button>}
            className="py-8"
          />
        </ShowcaseCard>
      </SectionBlock>

      <SectionBlock
        id="molduras-erro"
        titulo={t("Error page (404)", "Página de erro (404)")}
        quando={t(
          "The standard page for any broken address, including a link that arrives incomplete (an e-mail link missing its code, for example). In sites and landing pages: a white border-only card, centred, at the standard distance below the site header (--espaco-abaixo-do-cabecalho: 32 px on phones, 64 px from 1024 px). The logo stays only in the header.",
          "A página padrão para qualquer endereço quebrado, inclusive um link que chega incompleto (um link de e-mail sem o código, por exemplo). Em sites e landing pages: um card branco só de borda, centralizado, à distância padrão abaixo do cabeçalho do site (--espaco-abaixo-do-cabecalho: 32 px no celular, 64 px a partir de 1024 px). O logo fica só no cabeçalho.",
        )}
        arquivo="ui/estado-vazio.tsx"
        nomes={["PaginaDeErro moldura=\"card\"", "SeloSecao", "Button forma=\"pilula\""]}
        api={`<CabecalhoDoSite itens={itens} atual="inicio" />
<PaginaDeErro
  moldura="card"            // card branco só de borda; já começa abaixo do cabeçalho
  codigo="404"              // vira o selo "Erro 404" (ou selo="…")
  titulo="Página não encontrada"
  descricao="O endereço pode ter mudado ou não existe mais."
  acoes={<Button asChild size="lg" forma="pilula"><a href="/">Ir para a página inicial</a></Button>}
/>`}
        faca={[
          t("Send every broken or incomplete link to this page, with the same text.", "Mande todo link quebrado ou incompleto para esta página, com o mesmo texto."),
          t("One action: back to the home page, in a filled pill button.", "Uma ação só: voltar à página inicial, em botão pílula cheio."),
          t("Keep the site header above it; the logo stays only there.", "Mantenha o cabeçalho do site em cima; o logo fica só nele."),
        ]}
        naoFaca={[
          t("Don't show a form with a disabled button and a notice when the link is incomplete.", "Não mostre formulário com botão desativado e aviso quando o link estiver incompleto."),
          t("Don't create a separate \"incomplete link\" page or variant.", "Não crie uma página ou variante \"link incompleto\" separada."),
          t("Don't repeat the logo inside the card.", "Não repita o logo dentro do card."),
        ]}
      >
        <Callout title={t("Rule", "Regra")}>
          {t(
            "Broken or incomplete link = the standard 404 page. Never show a form with a disabled button and a notice.",
            "Link quebrado ou incompleto = página 404 padrão; nunca mostrar formulário com botão desativado e aviso.",
          )}
        </Callout>
        <PaginaAbaixoDoCabecalho />
      </SectionBlock>

      <SectionBlock
        id="molduras-alerta-tom"
        titulo={t("Alert by tone", "Alerta por tom")}
        quando={t(
          "The Alert gains the tom prop (neutro, info, sucesso, aviso, erro): the same alert, in Portuguese, with the state icon already in place. The same message always has the same sign. Every message has a short bold title (what happened) and a regular description (what to do).",
          "O Alert ganha a prop tom (neutro, info, sucesso, aviso, erro): o mesmo alerta, em português, com o ícone do estado já colocado. A mesma mensagem tem sempre o mesmo sinal. Toda mensagem tem um título curto em negrito (o que aconteceu) e uma descrição em peso regular (o que fazer).",
        )}
        arquivo="ui/alert.tsx"
        nomes={["Alert tom"]}
        api={`<Alert tom="erro">\n  <AlertTitle>E-mail ou senha incorretos</AlertTitle>\n  <AlertDescription>Confira os dados e tente novamente.</AlertDescription>\n</Alert>`}
      >
        <div className="grid gap-3">
          <Alert tom="sucesso"><AlertTitle>{t("Request received", "Pedido recebido")}</AlertTitle><AlertDescription>{t("If this e-mail has access, we sent a link to reset the password.", "Se este e-mail tiver acesso, enviamos um link para redefinir a senha.")}</AlertDescription></Alert>
          <Alert tom="erro"><AlertTitle>{t("Wrong e-mail or password", "E-mail ou senha incorretos")}</AlertTitle><AlertDescription>{t("Check them and try again.", "Confira os dados e tente novamente.")}</AlertDescription></Alert>
          <Alert tom="aviso"><AlertTitle>{t("Link expired", "Link expirado")}</AlertTitle><AlertDescription>{t("Ask for a new link to set your password.", "Peça um novo link para definir sua senha.")}</AlertDescription></Alert>
          <Alert tom="info"><AlertTitle>{t("Link sent to your e-mail", "Link enviado para o seu e-mail")}</AlertTitle><AlertDescription>{t("Open the link in this same browser.", "Abra o link neste mesmo navegador.")}</AlertDescription></Alert>
        </div>
      </SectionBlock>

      <SectionBlock
        id="molduras-logo"
        titulo={t("Logo", "Logo")}
        quando={t(
          "The official logo as a component (inline SVG): no image copies in products. Horizontal or symbol; light or dark surface, or auto by theme.",
          "O logo oficial como componente (SVG no código): nenhum produto precisa de cópia de imagem. Horizontal ou símbolo; superfície clara ou escura, ou automática pelo tema.",
        )}
        arquivo="ui/logo.tsx"
        nomes={["Logo"]}
        api={`<a href="/" aria-label="Página inicial"><Logo variante="horizontal" superficie="auto" className="h-11" /></a>
<Logo variante="simbolo" className="h-10" />`}
        faca={[t("Give the surrounding link a name; the logo itself stays decorative.", "Dê nome ao link em volta; o logo fica decorativo.")]}
        naoFaca={[t("Don't recolour, stretch or add shadows (Brand › Usage rules).", "Não recolorir, esticar nem pôr sombra (Marca › Regras de uso).")]}
      >
        <GradeDeCards className="md:grid-cols-2 gap-4">
          <ItemDaGrade>
            <ShowcaseCard className="flex h-full flex-wrap items-center gap-6" rotulo={t("Light surface", "Superfície clara")}>
              <Logo variante="horizontal" className="h-12" rotulo="Dani Moscatelli Experience Design Studio" />
              <Logo variante="simbolo" className="h-12" />
            </ShowcaseCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <div className="flex h-full flex-wrap items-center gap-6 rounded-xl border border-border bg-graphite-950 p-4 sm:p-6">
              <Logo variante="horizontal" superficie="escura" className="h-12" rotulo="Dani Moscatelli Experience Design Studio" />
              <Logo variante="simbolo" corDoSimbolo="branco" className="h-12" />
            </div>
          </ItemDaGrade>
        </GradeDeCards>
      </SectionBlock>

      <SectionBlock
        id="molduras-links"
        titulo={t("Text links and skip link", "Links de texto e pular para o conteúdo")}
        quando={t(
          "LinkPularConteudo is the first item of every page, for keyboard users: it only shows with focus and takes you to the <main> (id \"conteudo\", tabIndex -1). LinkDeTexto is a link inside a sentence; LinkDeVoltar goes back to the previous screen. Same API as the FindLook DS.",
          "O LinkPularConteudo é o primeiro item de cada página, para quem usa teclado: só aparece com o foco e leva ao <main> (id \"conteudo\", tabIndex -1). O LinkDeTexto é o link dentro de uma frase; o LinkDeVoltar volta para a tela anterior. Mesma API do DS FindLook.",
        )}
        arquivo="ui/links.tsx"
        nomes={["LinkPularConteudo", "LinkDeTexto", "LinkDeVoltar"]}
        api={`<LinkPularConteudo />  {/* primeiro item do <body> */}
<main id="conteudo" tabIndex={-1}>…</main>
<LinkDeTexto href="/privacidade/">Política de privacidade</LinkDeTexto>
<LinkDeVoltar href="/area-restrita/parceiros/">Parceiros</LinkDeVoltar>`}
      >
        <ShowcaseCard>
          <div className="space-y-4">
            <LinkDeVoltar href="#molduras-links">{t("Partners", "Parceiros")}</LinkDeVoltar>
            <p className="m-0 text-body text-foreground">{t("Read the ", "Leia a ")}<LinkDeTexto href="#molduras-links">{t("Privacy policy", "Política de privacidade")}</LinkDeTexto>{t(" before continuing.", " antes de continuar.")}</p>
            <p className="m-0 text-body-sm text-muted-foreground">{t("Press Tab in the box below to see the skip link.", "Aperte Tab na caixa abaixo para ver o link de pular.")}</p>
            <div className="relative h-16 rounded-md border border-dashed border-border [transform:translateZ(0)]"><LinkPularConteudo href="#molduras-links">{t("Skip to content", "Pular para o conteúdo")}</LinkPularConteudo></div>
          </div>
        </ShowcaseCard>
      </SectionBlock>
    </div>
  );
}

/** Cabeçalho do site (mostrado em Cabeçalhos e menus › Site). */
export function SecaoCabecalhoDoSite() {
  const { t } = useI18n();
  return (
        <SectionBlock
          id="molduras-cabecalho"
          titulo={t("Site header", "Cabeçalho do site")}
          quando={t(
            "The header of the site pages: logo, the pages, one action and, on phones, the menu in a bottom sheet. It hides when scrolling down and comes back when scrolling up.",
            "O cabeçalho das páginas do site: logo, as páginas, uma ação e, no celular, o menu numa folha que sobe de baixo. Some ao rolar para baixo e volta ao rolar para cima.",
          )}
          arquivo="ui/cabecalho-do-site.tsx"
          nomes={["CabecalhoDoSite"]}
          api={`<CabecalhoDoSite
    itens={[{ id: "inicio", rotulo: "Início", href: "/" }, { id: "projeto", rotulo: "Programa", href: "/programa/" }]}
    atual="projeto"
    acao={{ rotulo: "Contato", onClick: abrirContato, icone: <Mail /> }}
    modelo="pilula"            // ou "faixa"
    superficie="clara"         // "escura" sobre foto no topo
  />`}
          faca={[
            t("Mark the current page (aria-current): underline and colour, never colour alone.", "Marque a página atual (aria-current): sublinhado e cor, nunca só cor."),
            t("Keep one action in the header; the rest goes in the page.", "Mantenha uma ação só no cabeçalho; o resto fica na página."),
          ]}
          naoFaca={[
            t("Don't build the header by hand in each page.", "Não monte o cabeçalho à mão em cada página."),
            t("Don't put more than 5 links: the phone sheet gets long.", "Não ponha mais de 5 links: a folha do celular fica longa."),
          ]}
        >
          <DemoCabecalho />
        </SectionBlock>
  );
}
