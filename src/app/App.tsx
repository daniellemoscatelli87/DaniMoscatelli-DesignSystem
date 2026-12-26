import React, { useState, useEffect, useRef } from "react";
import logoVermelho from "../imports/LogoVermelho.png";
import logoIconRed from "../imports/IconeLogo-red.png";
import {
  LayoutGrid,
  Sun, Moon, Palette, Type, Layers, MousePointer2,
  BarChart2, Bell, Grid3X3,
  ChevronRight, Zap,
  TableProperties, Box,
  Search, X, Code2, Shapes, LayoutTemplate, Wind, Image, Fingerprint, Coins, Plug, Rocket, Accessibility, Compass, Lightbulb, Home,
  PanelRight, AppWindow, PanelTop, LayoutPanelTop, UploadCloud, Milestone, ListOrdered, MessageCircle, LibraryBig, Globe, ChartNoAxesCombined, Frame, TextCursorInput, Inbox, Newspaper,
} from "lucide-react";
import { I18nProvider, useI18n } from "./i18n";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "./components/ui/breadcrumb";
import { BuscaDoSite } from "./BuscaDoSite";
import { Button } from "./components/ui/button";
import { FoundationShowcase } from "./components/showcase/FoundationShowcase";
import { FormShowcase } from "./components/showcase/FormShowcase";
import { DataShowcase } from "./components/showcase/DataShowcase";
import { FeedbackShowcase } from "./components/showcase/FeedbackShowcase";
import { OverlaysShowcase } from "./components/showcase/OverlaysShowcase";
import { IconsShowcase } from "./components/showcase/IconsShowcase";
import { TemplatesShowcase } from "./components/showcase/TemplatesShowcase";
import { MotionShowcase } from "./components/showcase/MotionShowcase";
import { BackgroundsShowcase } from "./components/showcase/BackgroundsShowcase";
import { BrandShowcase } from "./components/showcase/BrandShowcase";
import { TokensShowcase } from "./components/showcase/TokensShowcase";
import { IntegrationShowcase } from "./components/showcase/IntegrationShowcase";
import { DevelopShowcase } from "./components/showcase/DevelopShowcase";
import { GetStartedShowcase } from "./components/showcase/GetStartedShowcase";
import { HomeShowcase } from "./components/showcase/HomeShowcase";
import { PrinciplesShowcase } from "./components/showcase/PrinciplesShowcase";
import { UsabilityShowcase } from "./components/showcase/UsabilityShowcase";
import { VoiceShowcase } from "./components/showcase/VoiceShowcase";
import { AccessibilityShowcase } from "./components/showcase/AccessibilityShowcase";
import { CardShowcase } from "./components/showcase/CardShowcase";
import { SidePanelShowcase } from "./components/showcase/SidePanelShowcase";
import { SobreposicoesShowcase } from "./components/showcase/SobreposicoesShowcase";
import { HeaderGlobalShowcase } from "./components/showcase/HeaderGlobalShowcase";
import { MenuLateralShowcase } from "./components/showcase/MenuLateralShowcase";
import { CabecalhoInternoShowcase } from "./components/showcase/CabecalhoInternoShowcase";
import { HeroShowcase } from "./components/showcase/HeroShowcase";
import { paginaDaAncoraDeNavegacao, PAGINAS_ANTIGAS } from "./components/showcase/shared/RotasDaNavegacao";
import { GridShowcase } from "./components/showcase/GridShowcase";
import { TimelineShowcase } from "./components/showcase/TimelineShowcase";
import { StepperShowcase } from "./components/showcase/StepperShowcase";
import { UploadShowcase } from "./components/showcase/UploadShowcase";
import { Toaster } from "./components/ui/sonner";
import { AlternadorCompacto } from "./components/ui/alternador-compacto";
import { CatalogoShowcase } from "./components/showcase/CatalogoShowcase";
import { SitePatternsShowcase } from "./components/showcase/SitePatternsShowcase";
import { GraficosShowcase } from "./components/showcase/GraficosShowcase";
import { MoldurasShowcase } from "./components/showcase/MoldurasShowcase";
import { CamposShowcase } from "./components/showcase/CamposShowcase";
import { PecasAdminShowcase } from "./components/showcase/PecasAdminShowcase";
import { SecoesDoSiteShowcase } from "./components/showcase/SecoesDoSiteShowcase";
import { NavegacaoLandingShowcase } from "./components/showcase/NavegacaoLandingShowcase";
import { Mouse as IconeNavegacaoLanding } from "lucide-react";

/* ── pt-BR labels for nav (keys are the English labels) ── */
const ptLabels: Record<string, string> = {
  "How this page works": "Como esta página se organiza",
  "The divider": "O divisor",
  "Titles: up to two lines": "Títulos: até duas linhas",
  "Icons in cards": "Ícones nos cards",
  "Promotion card": "Card de promoção",
  "Cards with charts": "Cards com gráfico",
  "Loading (skeleton)": "Carregando (esqueleto)",
  "Start": "Comece aqui",
  "Brand": "Marca",
  "Foundation": "Fundamentos",
  "Concepts": "Conceitos",
  "Guidelines": "Diretrizes",
  "Backgrounds": "Fundos",
  "Motion": "Motion",
  "Templates": "Templates",
  "Components": "Componentes",
  "Home": "Início",
  "Get Started": "Primeiros passos",
  "Design Principles": "Princípios de design",
  "Develop": "Desenvolvimento",
  "Brand Identity": "Identidade de marca",
  "Logo Vertical": "Logo vertical",
  "Logo Horizontal": "Logo horizontal",
  "Symbol / Icon": "Símbolo / Ícone",
  "Symbol Usage": "Uso do símbolo",
  "Responsiveness": "Responsividade",
  "Application on Backgrounds": "Aplicação em fundos",
  "Brand Palette": "Paleta da marca",
  "Typography": "Tipografia",
  "Usage Rules": "Regras de uso",
  "Clear Space": "Área de respiro",
  "Color Palette": "Paleta de cores",
  "Spacing": "Espaçamento",
  "Radius": "Raio",
  "Shadows": "Sombras",
  "Tokens": "Tokens",
  "Design Tokens": "Design Tokens",
  "What are tokens": "O que são tokens",
  "The three layers": "As três camadas",
  "Guide for designers": "Guia para designers",
  "AI and tokens": "IA e tokens",
  "Design ↔ Dev Mapping": "Mapeamento Design ↔ Dev",
  "Implementation in code": "Implementação em código",
  "Integration": "Integração",
  "Usability": "Usabilidade",
  "Voice & UX writing": "Tom de voz e UX writing",
  "Writing principles": "Princípios",
  "Types of information": "Tipos de informação",
  "Intelligence and data": "Inteligência e dados",
  "Discovery structure": "Estrutura da descoberta",
  "Avoid and prefer": "Evitar e preferir",
  "Text review": "Revisão do texto",
  "Accessibility": "Acessibilidade",
  "Principles": "Princípios",
  "Action hierarchy": "Hierarquia de ações",
  "Target size": "Tamanho de alvo",
  "System status": "Status do sistema",
  "Content states": "Estados de conteúdo",
  "Errors & microcopy": "Erros e microcopy",
  "Destructive actions": "Ações destrutivas",
  "Quick review": "Revisão rápida",
  "Contrast": "Contraste",
  "Focus": "Foco",
  "Keyboard": "Teclado",
  "Forms & labels": "Formulários e rótulos",
  "Structure & ARIA": "Estrutura e ARIA",
  "Checklist": "Checklist",
  "Animated gradient": "Degradê animado",
  "Gradient Animation": "Gradiente animado",
  "Canvas Reveal": "Canvas Reveal",
  "Vortex": "Vórtice",
  "Background Lines": "Linhas de fundo",
  "Doodle Texture": "Textura doodle",
  "Motion Design": "Motion Design",
  "Enter & Exit Presets": "Presets de entrada e saída",
  "Easing Reference": "Referência de easing",
  "Spring Physics": "Física de mola",
  "Stagger & Sequences": "Stagger e sequências",
  "Hover Interactions": "Interações de hover",
  "Micro-interactions": "Microinterações",
  "Loaders & Progress": "Loaders e progresso",
  "Layout Transitions": "Transições de layout",
  "Marquee": "Marquee",
  "Animated List": "Lista animada",
  "Orbiting Circles": "Círculos orbitais",
  "Wobble Card": "Card Wobble",
  "Shine Border": "Shine Border",
  "Motion Tokens": "Tokens de movimento",
  "Dashboard": "Dashboard",
  "Panel": "Painel",
  "Panel pieces": "Peças do painel",
  "Page header": "Cabeçalho interno",
  "Navigation": "Navegação",
  "Global header": "Header global",
  "Side menu": "Menu lateral",
  "Page structure": "Estrutura de página",
  "More actions": "Mais ações",
  "Icon with base": "Ícone com base",
  "Settings": "Configurações",
  "Auth": "Autenticação",
  "Team": "Equipe",
  "Inbox": "Caixa de entrada",
  "Pricing": "Preços",
  "Contact": "Contato",
  "Landing Page": "Landing page",
  "Buttons": "Botões",
  "Button Variants": "Variantes de botão",
  "Segmented Control": "Controle segmentado",
  "Compact switch": "Alternador compacto",
  "Logo on phones": "Logo no celular",
  "Password": "Senha",
  "Form Controls": "Controles de formulário",
  "Cards": "Cards",
  "Card Anatomy": "Anatomia do card",
  "Grid & Spacing": "Grid e espaçamento",
  "Overview": "Visão geral",
  "Spacing scale": "Escala de espaçamento",
  "Column grid": "Grid de colunas",
  "Maximum widths": "Larguras máximas",
  "Vertical rhythm": "Ritmo vertical",
  "Space below the header": "Espaço abaixo do cabeçalho",
  "Consent box": "Caixa de consentimento",
  "Field with button": "Campo com botão",
  "Soft button": "Botão suave",
  "Action alignment": "Alinhamento das ações",
  "Error page (404)": "Página de erro (404)",
  "How to use": "Como usar",
  "Variations": "Variações",
  "Complete example": "Exemplo completo",
  "Phone and tablet": "Celular e tablet",
  "How it adjusts to the width": "Como ele se ajusta à largura",
  "Types": "Tipos",
  "Models and scroll": "Modelos e rolagem",
  "Logo on phones": "Logo no celular",
  "Header without items": "Cabeçalho sem itens",
  "Top bar and side menu": "Barra superior e menu lateral",
  "Adjusting to the width": "Ajuste à largura",
  "How to choose": "Como escolher",
  "By background": "Por fundo",
  "Border, shadow and radius": "Borda, sombra e raio",
  "Vertical and horizontal": "Vertical e horizontal",
  "Same height or one per row": "Mesma altura ou um por linha",
  "Photo and button": "Foto e botão",
  "Information architecture": "Arquitetura de informação",
  "Card animation": "Animação",
  "Glass: finishes": "Vidro: acabamentos",
  "Glass by background": "Vidro por fundo",
  "Glass with content": "Vidro com conteúdo",
  "Test the glass": "Testar o vidro",
  "What to avoid": "O que evitar",
  "Variants": "Variantes",
  "Layout & Sizing": "Layout e dimensionamento",
  "Nested Cards": "Cards aninhados",
  "Buttons in Cards": "Botões em cards",
  "The action in the card": "A ação no card",
  "Publication card": "Card de publicação",
  "Actions button": "Botão de ações",
  "Interactive States": "Estados",
  "Usage Guidelines": "Diretrizes de uso",
  "Partner invitation card": "Card de convite ao parceiro",
  "Glassmorphism cards": "Cards glassmorphism",
  "Card Accessibility": "Acessibilidade do card",
  "Card Tokens": "Tokens de card",
  "Data Display": "Exibição de dados",
  "KPI Cards": "Cards de KPI",
  "Charts": "Gráficos",
  "Table": "Tabela",
  "Rows with tags and actions": "Linhas com tags e ações",
  "Feedback": "Feedback",
  "Tabs": "Abas",
  "Alerts": "Alertas",
  "Alert message": "Mensagem do alerta",
  "Alert with action": "Alerta com ação",
  "Note": "Nota",
  "Toasts": "Avisos temporários",
  "Progress": "Progresso",
  "Skeleton": "Skeleton",
  "Labels": "Rótulos",
  "Tags: the types": "Etiquetas: os tipos",
  "Tag with marker": "Etiqueta com marcador",
  "Section tag": "Etiqueta de seção",
  "Highlight pill": "Pílula de destaque",
  "Topic tag": "Etiqueta de tema",
  "Status tag": "Etiqueta de estado",
  "Counters (Badge)": "Contadores (Badge)",
  "Filter chips": "Chips filtráveis",
  "Avatar": "Avatar",
  "Avatar Circles": "Avatar Circles",
  "Empty States": "Estados vazios",
  "Timeline": "Linha do tempo",
  "Icons": "Ícones",
  "Sizes & Colors": "Tamanhos e cores",
  "Illustrated icon": "Ícone ilustrado",
  "Library": "Biblioteca",
  "Component catalog": "Catálogo de componentes",
  "All components": "Todos os componentes",
  "Site patterns": "Padrões do site",
  "Frames & states": "Molduras e estados",
  "Site header": "Cabeçalho do site",
  "Site footer": "Rodapé do site",
  "Account frame": "Moldura de conta",
  "Empty, final and error": "Vazio, final e erro",
  "Alert by tone": "Alerta por tom",
  "Logo component": "Componente do logo",
  "Fields": "Campos",
  "Field and masks": "Campo e máscaras",
  "Phone, LinkedIn and website": "Telefone, LinkedIn e site",
  "CEP and address": "CEP e endereço",
  "Search and copy": "Busca e copiar",
  "Several e-mails": "Vários e-mails",
  "Time field": "Campo de horário",
  "Filter chips": "Chips de filtro",
  "Choice cards": "Cartões de escolha",
  "Send and delete buttons": "Botões de envio e exclusão",
  "Adaptive table": "Tabela adaptável",
  "Admin area pieces": "Peças da área administrativa",
  "Conversation": "Conversa",
  "Month agenda": "Agenda do mês",
  "Steps and sign-up": "Etapas e cadastro",
  "Board": "Quadro",
  "Site sections": "Seções do site",
  "Landing page navigation": "Navegação de landing page",
  "Example page": "Página de exemplo",
  "Curve between sections": "Curva entre seções",
  "Anchor menu": "Menu de âncoras",
  "Reading progress": "Progresso de leitura",
  "Sticky section": "Seção fixa",
  "Reveal and back to top": "Surgir ao rolar e voltar ao topo",
  "Plain CSS classes": "Classes de CSS puro",
  "Testimonial card": "Card de depoimento",
  "Testimonial carousel": "Carrossel de depoimentos",
  "Article card": "Card de artigo",
  "Logo strip": "Faixa de logos",
  "Quote": "Citação",
  "Pillars": "Pilares",
  "Benefits for both sides": "Benefícios dos dois lados",
  "Invitation card": "Card de convite",
  "Floating card and lights": "Cartão flutuante e luzes",
  "Step simulation": "Simulação em etapas",
  "Numbers and navigation cards": "Números e cards de navegação",
  "Learn more and long text": "Saiba mais e texto longo",
  "Social media links": "Links de redes sociais",
  "Social network card": "Card de rede social",
  "WhatsApp button": "Botão do WhatsApp",
  "Highlight pills": "Pílulas de destaque",
  "Footer": "Rodapé",
  "Floating elements": "Elementos flutuantes",
  "Cookie notice": "Aviso de cookies",
  "Reveal on scroll": "Entrada ao rolar",
  "Card with light": "Card com luz",
  "Curved dividers": "Divisores curvos",
  "Choosing a chart": "Como escolher",
  "Chart colors": "Cores dos gráficos",
  "Donut chart": "Rosca",
  "Recommended charts": "Gráficos recomendados",
  "Full catalog": "Catálogo completo",
  "Intelligence design": "Design de inteligência",
  "Result card": "Card de resultado",
  "Result summary": "Resumo de resultado",
  "Chart components": "Componentes e props",
  "Chart accessibility": "Acessibilidade dos gráficos",
  "Overlays": "Overlays",
  "Breadcrumb": "Breadcrumb",
  "Breadcrumb trail": "Trilha (breadcrumb)",
  "Pagination": "Paginação",
  "Tooltips": "Tooltips",
  "Disabled button & errors": "Botão cinza e mensagem abaixo",
  "Dropdown": "Dropdown",
  "Account menu": "Menu da conta",
  "Dialogs": "Diálogos",
  "Accordion": "Accordion",
  "Labels & Patterns": "Rótulos e padrões",
  "Dialogs and sheets": "Janelas e folhas",
  "Side Panel": "Painel lateral",
  "Timeline": "Linha do tempo",
  "Demo": "Demonstração",
  "Models": "Modelos",
  "Scroll behaviours": "Comportamentos de rolagem",
  "Phone menus": "Menus no celular",
  "Backgrounds behind the header": "Fundos por trás do cabeçalho",
  "Anatomy": "Anatomia",
  "Motion: Step Indicator": "Movimento: Step Indicator",
  "Usage": "Uso",
  "Upload": "Upload",
  "Drop area": "Área de soltar",
  "File list": "Lista de arquivos",
  "Single image": "Imagem única",
  "Gallery": "Galeria",
  "Spreadsheet import": "Importar planilha",
  "States": "Estados e mensagens",

  "Anatomy": "Anatomia",
  "Behavior": "Comportamento",
  "Contact form": "Formulário de contato",
  "Header and action bands": "Faixas do cabeçalho e da ação",
  "Option list": "Lista de opções",
  "Which panel to use": "Qual painel usar",
  "Accessibility checklist": "Checklist de acessibilidade",
  "Usage": "Uso",
  "Steps (Stepper)": "Etapas (Stepper)",
  "Step states": "Estados das etapas",
  "Standard: numbered tabs": "Padrão: abas numeradas",
  "Model 1: icon trail": "Modelo 1: trilha com ícones",
  "Model 2: progress bar": "Modelo 2: barra de progresso",
  "Model 3: side list": "Modelo 3: lista lateral",
  "Model 4: accordion": "Modelo 4: acordeão",
  "Back and Continue": "Voltar e Continuar",
  "Content area": "Área de conteúdo",
};

/* ── Sidebar nav structure ── */
type SubItem = { id: string; label: string; sectionId: string };
type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  items?: SubItem[];
};

const navGroups: { group: string; items: NavItem[] }[] = [
  {
    group: "Start",
    items: [
      { id: "overview", label: "Home", icon: Home },
      { id: "get-started", label: "Get Started", icon: Rocket },
      { id: "principles", label: "Design Principles", icon: Lightbulb },
      { id: "develop", label: "Develop", icon: Code2 },
    ],
  },
  {
    group: "Brand",
    items: [
      { id: "brand", label: "Brand Identity", icon: Fingerprint,
        items: [
          { id: "brand-logo-vertical",   label: "Logo Vertical",    sectionId: "brand" },
          { id: "brand-logo-horizontal", label: "Logo Horizontal",  sectionId: "brand" },
          { id: "brand-symbol",          label: "Symbol / Icon",      sectionId: "brand" },
          { id: "brand-symbol-usage",    label: "Symbol Usage",       sectionId: "brand" },
          { id: "brand-responsive",      label: "Responsiveness",       sectionId: "brand" },
          { id: "brand-backgrounds",     label: "Application on Backgrounds",  sectionId: "brand" },
          { id: "brand-colors",          label: "Brand Palette",  sectionId: "brand" },
          { id: "brand-typography",      label: "Typography",       sectionId: "brand" },
          { id: "brand-rules",           label: "Usage Rules",    sectionId: "brand" },
          { id: "brand-clearspace",      label: "Clear Space", sectionId: "brand" },
        ],
      },
    ],
  },
  {
    group: "Foundation",
    items: [
      { id: "colors", label: "Foundation", icon: Palette,
        items: [
          { id: "colors",          label: "Color Palette",   sectionId: "colors" },
          { id: "typography",      label: "Typography",       sectionId: "colors" },
          { id: "radius",          label: "Radius",           sectionId: "colors" },
          { id: "shadows",         label: "Shadows",          sectionId: "colors" },
          { id: "colors-tokens",   label: "Tokens",           sectionId: "colors" },
        ],
      },
      { id: "grid", label: "Grid & Spacing", icon: LayoutGrid,
        items: [
          { id: "grid-visao", label: "Overview", sectionId: "grid" },
          { id: "grid-escala", label: "Spacing scale", sectionId: "grid" },
          { id: "grid-colunas", label: "Column grid", sectionId: "grid" },
          { id: "grid-larguras", label: "Maximum widths", sectionId: "grid" },
          { id: "grid-ritmo", label: "Vertical rhythm", sectionId: "grid" },
          { id: "grid-cabecalho", label: "Space below the header", sectionId: "grid" },
          { id: "grid-uso", label: "How to use", sectionId: "grid" },
          { id: "grid-evitar", label: "What to avoid", sectionId: "grid" },
          { id: "grid-tokens", label: "Tokens", sectionId: "grid" },
        ],
      },
    ],
  },
  {
    group: "Concepts",
    items: [
      { id: "tokens", label: "Design Tokens", icon: Coins,
        items: [
          { id: "tokens-intro",      label: "What are tokens",        sectionId: "tokens" },
          { id: "tokens-hierarchy",  label: "The three layers",         sectionId: "tokens" },
          { id: "tokens-design",     label: "Guide for designers",     sectionId: "tokens" },
          { id: "tokens-ia",         label: "AI and tokens",             sectionId: "tokens" },
          { id: "tokens-bridge",     label: "Design ↔ Dev Mapping", sectionId: "tokens" },
          { id: "tokens-definition", label: "Implementation in code", sectionId: "tokens" },
        ],
      },
      { id: "integration", label: "Integration", icon: Plug },
    ],
  },
  {
    group: "Guidelines",
    items: [
      { id: "usability", label: "Usability", icon: Compass,
        items: [
          { id: "ux-principles",   label: "Principles",         sectionId: "usability" },
          { id: "ux-hierarchy",    label: "Action hierarchy",   sectionId: "usability" },
          { id: "ux-targets",      label: "Target size",        sectionId: "usability" },
          { id: "ux-feedback",     label: "System status",      sectionId: "usability" },
          { id: "ux-states",       label: "Content states",     sectionId: "usability" },
          { id: "ux-errors",       label: "Errors & microcopy", sectionId: "usability" },
          { id: "ux-destructive",  label: "Destructive actions",sectionId: "usability" },
          { id: "ux-checklist",    label: "Quick review",       sectionId: "usability" },
        ],
      },
      { id: "voice", label: "Voice & UX writing", icon: MessageCircle,
        items: [
          { id: "escrita-principios",   label: "Writing principles",     sectionId: "voice" },
          { id: "escrita-tipos",        label: "Types of information",   sectionId: "voice" },
          { id: "escrita-inteligencia", label: "Intelligence and data",  sectionId: "voice" },
          { id: "escrita-estrutura",    label: "Discovery structure",    sectionId: "voice" },
          { id: "escrita-exemplos",     label: "Avoid and prefer",       sectionId: "voice" },
          { id: "escrita-revisao",      label: "Text review",            sectionId: "voice" },
        ],
      },
      { id: "accessibility", label: "Accessibility", icon: Accessibility,
        items: [
          { id: "a11y-principles", label: "Principles",         sectionId: "accessibility" },
          { id: "a11y-contrast",   label: "Contrast",           sectionId: "accessibility" },
          { id: "a11y-focus",      label: "Focus",              sectionId: "accessibility" },
          { id: "a11y-keyboard",   label: "Keyboard",           sectionId: "accessibility" },
          { id: "a11y-forms",      label: "Forms & labels",     sectionId: "accessibility" },
          { id: "a11y-structure",  label: "Structure & ARIA",   sectionId: "accessibility" },
          { id: "a11y-motion",     label: "Motion",             sectionId: "accessibility" },
          { id: "a11y-checklist",  label: "Checklist",          sectionId: "accessibility" },
        ],
      },
    ],
  },
  {
    group: "Backgrounds",
    items: [
      { id: "backgrounds", label: "Backgrounds", icon: Image,
        items: [
          { id: "degrade-animado",   label: "Animated gradient",  sectionId: "backgrounds" },
          { id: "gradient-anim-bg",  label: "Gradient Animation", sectionId: "backgrounds" },
          { id: "vortex-bg",         label: "Vortex",             sectionId: "backgrounds" },
          { id: "bg-lines-bg",       label: "Background Lines",   sectionId: "backgrounds" },
          { id: "doodle-bg",         label: "Doodle Texture",     sectionId: "backgrounds" },
          { id: "backgrounds-tokens",label: "Tokens",             sectionId: "backgrounds" },
        ],
      },
    ],
  },
  {
    group: "Motion",
    items: [
      { id: "motion", label: "Motion Design", icon: Wind,
        items: [
          { id: "enter-presets", label: "Enter & Exit Presets", sectionId: "motion" },
          { id: "easing",        label: "Easing Reference",     sectionId: "motion" },
          { id: "spring",        label: "Spring Physics",       sectionId: "motion" },
          { id: "stagger",       label: "Stagger & Sequences",  sectionId: "motion" },
          { id: "hover",         label: "Hover Interactions",   sectionId: "motion" },
          { id: "micro",         label: "Micro-interactions",   sectionId: "motion" },
          { id: "loaders",       label: "Loaders & Progress",   sectionId: "motion" },
          { id: "layout",          label: "Layout Transitions",   sectionId: "motion" },
          { id: "marquee",         label: "Marquee",              sectionId: "motion" },
          { id: "animated-list",   label: "Animated List",        sectionId: "motion" },
          { id: "orbiting-circles",label: "Orbiting Circles",     sectionId: "motion" },
          { id: "motion-tokens",   label: "Motion Tokens",        sectionId: "motion" },
        ],
      },
    ],
  },
  {
    group: "Templates",
    items: [
      { id: "templates", label: "Templates", icon: LayoutTemplate,
        items: [
          { id: "template-painel",     label: "Panel",         sectionId: "templates" },
          { id: "template-painel-pecas", label: "Panel pieces", sectionId: "templates" },
          { id: "template-icone-com-base", label: "Icon with base", sectionId: "templates" },
          { id: "template-dashboard",  label: "Dashboard",     sectionId: "templates" },
          { id: "template-settings",   label: "Settings",      sectionId: "templates" },
          { id: "template-auth",       label: "Auth",          sectionId: "templates" },
          { id: "template-team",       label: "Team",          sectionId: "templates" },
          { id: "template-inbox",      label: "Inbox",         sectionId: "templates" },
          { id: "template-pricing",    label: "Pricing",       sectionId: "templates" },
          { id: "template-contact",    label: "Contact",       sectionId: "templates" },
          { id: "template-landing",    label: "Landing Page",  sectionId: "templates" },
          { id: "templates-tokens",    label: "Tokens",        sectionId: "templates" },
        ],
      },
    ],
  },
  {
    group: "Components",
    items: [
      { id: "catalogo", label: "Component catalog", icon: LibraryBig,
        items: [
          { id: "catalogo-lista", label: "All components", sectionId: "catalogo" },
        ],
      },
      { id: "buttons", label: "Buttons", icon: MousePointer2,
        items: [
          { id: "buttons",        label: "Button Variants", sectionId: "buttons" },
          { id: "botoes-alinhamento", label: "Action alignment", sectionId: "buttons" },
          { id: "botao-suave",    label: "Soft button",     sectionId: "buttons" },
          { id: "inputs",         label: "Form Controls",   sectionId: "buttons" },
          { id: "password",       label: "Password",        sectionId: "buttons" },
          { id: "segmented",      label: "Segmented Control", sectionId: "buttons" },
          { id: "alternador-compacto", label: "Compact switch", sectionId: "buttons" },
          { id: "botao-quebra", label: "Texto do botão: duas palavras", sectionId: "buttons" },
          { id: "mais-acoes",   label: "More actions",              sectionId: "buttons" },
          { id: "buttons-tokens", label: "Tokens",          sectionId: "buttons" },
        ],
      },
      { id: "cards", label: "Cards", icon: Grid3X3,
        items: [
          { id: "card-mapa",           label: "How this page works",             sectionId: "cards" },
          { id: "card-escolher",       label: "How to choose",                 sectionId: "cards" },
          { id: "card-anatomy",        label: "Card Anatomy",                  sectionId: "cards" },
          { id: "card-divisor",        label: "The divider",                     sectionId: "cards" },
          { id: "card-titulos",        label: "Titles: up to two lines",         sectionId: "cards" },
          { id: "card-icones",         label: "Icons in cards",                  sectionId: "cards" },
          { id: "card-actions",        label: "Buttons in Cards",              sectionId: "cards" },
          { id: "card-acao",           label: "The action in the card",        sectionId: "cards" },
          { id: "card-ia",             label: "Information architecture",      sectionId: "cards" },
          { id: "card-nested",         label: "Nested Cards",                  sectionId: "cards" },
          { id: "card-fundos",         label: "By background",                 sectionId: "cards" },
          { id: "card-layout",         label: "Border, shadow and radius",     sectionId: "cards" },
          { id: "card-glass",          label: "Glass: finishes",               sectionId: "cards" },
          { id: "card-glass-fundos",   label: "Glass by background",           sectionId: "cards" },
          { id: "card-glass-conteudo", label: "Glass with content",            sectionId: "cards" },
          { id: "card-glass-teste",    label: "Test the glass",                sectionId: "cards" },
          { id: "card-variants",       label: "Photo and button",              sectionId: "cards" },
          { id: "card-partner",        label: "Partner invitation card",       sectionId: "cards" },
          { id: "card-publicacao",     label: "Publication card",              sectionId: "cards" },
          { id: "card-promocao",       label: "Promotion card",                  sectionId: "cards" },
          { id: "card-graficos",       label: "Cards with charts",               sectionId: "cards" },
          { id: "card-states",         label: "Interactive States",            sectionId: "cards" },
          { id: "card-carregando",     label: "Loading (skeleton)",              sectionId: "cards" },
          { id: "card-orientacao",     label: "Vertical and horizontal",       sectionId: "cards" },
          { id: "card-mesma-altura",   label: "Same height or one per row",     sectionId: "cards" },
          { id: "card-responsivo",     label: "Responsiveness",                  sectionId: "cards" },
          { id: "card-animacao",       label: "Card animation",                sectionId: "cards" },
          { id: "card-shine",          label: "Shine Border",                  sectionId: "cards" },
          { id: "card-guidelines",     label: "What to avoid",                 sectionId: "cards" },
          { id: "card-accessibility",  label: "Card Accessibility",            sectionId: "cards" },
          { id: "card-tokens",         label: "Card Tokens",                   sectionId: "cards" },
        ],
      },
      { id: "graficos", label: "Charts", icon: ChartNoAxesCombined,
        items: [
          { id: "graficos-escolher",       label: "Choosing a chart",    sectionId: "graficos" },
          { id: "graficos-cores",          label: "Chart colors",        sectionId: "graficos" },
          { id: "graficos-rosca",          label: "Donut chart",         sectionId: "graficos" },
          { id: "graficos-recomendados",   label: "Recommended charts",  sectionId: "graficos" },
          { id: "graficos-catalogo",       label: "Full catalog",        sectionId: "graficos" },
          { id: "graficos-inteligencia",   label: "Intelligence design", sectionId: "graficos" },
          { id: "card-de-resultado",       label: "Result card",         sectionId: "graficos" },
          { id: "resumo-de-resultado",     label: "Result summary",      sectionId: "graficos" },
          { id: "graficos-componentes",    label: "Chart components",    sectionId: "graficos" },
          { id: "graficos-acessibilidade", label: "Chart accessibility", sectionId: "graficos" },
          { id: "barras-destaque-e-funil", label: "Escala em ordem e funil", sectionId: "graficos" },
          { id: "barras-com-link", label: "Barras ordenadas com link", sectionId: "graficos" },
        ],
      },
      { id: "data", label: "Data Display", icon: TableProperties,
        items: [
          { id: "charts",      label: "Charts",    sectionId: "data" },
          { id: "table",       label: "Table",     sectionId: "data" },
          { id: "linhas-colunas", label: "Rows with tags and actions", sectionId: "data" },
          { id: "data-tokens", label: "Tokens",    sectionId: "data" },
          { id: "grade-de-miniaturas", label: "Grade de miniaturas", sectionId: "data" },
        ],
      },
      { id: "feedback", label: "Feedback", icon: Bell,
        items: [
          { id: "tabs",              label: "Tabs",     sectionId: "feedback" },
          { id: "alerts",            label: "Alerts",   sectionId: "feedback" },
          { id: "titulo-e-descricao", label: "Alert message", sectionId: "feedback" },
          { id: "alerta-com-acao",   label: "Alert with action", sectionId: "feedback" },
          { id: "nota",              label: "Note",     sectionId: "feedback" },
          { id: "toasts",            label: "Toasts",   sectionId: "feedback" },
          { id: "progress",          label: "Progress", sectionId: "feedback" },
          { id: "skeleton",          label: "Skeleton", sectionId: "feedback" },
          { id: "confete", label: "Confete na conquista", sectionId: "feedback" },
          { id: "avatar-decorativo", label: "Avatares de enfeite", sectionId: "feedback" },
          { id: "feedback-tokens",   label: "Tokens",   sectionId: "feedback" },
        ],
      },
      { id: "badges", label: "Labels", icon: Layers,
        items: [
          { id: "etiquetas",               label: "Tags: the types",   sectionId: "badges" },
          { id: "etiqueta-com-marcador",   label: "Tag with marker",   sectionId: "badges" },
          { id: "etiqueta-de-secao",       label: "Section tag",       sectionId: "badges" },
          { id: "pilula-de-destaque-tipo", label: "Highlight pill",    sectionId: "badges" },
          { id: "etiqueta-de-tema",        label: "Topic tag",         sectionId: "badges" },
          { id: "etiqueta-de-estado",      label: "Status tag",        sectionId: "badges" },
          { id: "badge-contador",          label: "Counters (Badge)",  sectionId: "badges" },
          { id: "chips-filtraveis",        label: "Filter chips",      sectionId: "badges" },
          { id: "avatar",        label: "Avatar",        sectionId: "badges" },
          { id: "avatar-circles", label: "Avatar Circles", sectionId: "badges" },
          { id: "empty-states",  label: "Empty States",  sectionId: "badges" },
          { id: "badges-tokens", label: "Tokens",        sectionId: "badges" },
        ],
      },
      { id: "icons", label: "Icons", icon: Shapes,
        items: [
          { id: "icon-sizes",   label: "Sizes & Colors", sectionId: "icons" },
          { id: "icone-ilustrado", label: "Illustrated icon", sectionId: "icons" },
          { id: "icon-library", label: "Library",       sectionId: "icons" },
          { id: "icons-tokens", label: "Tokens",           sectionId: "icons" },
        ],
      },
      { id: "overlays", label: "Overlays", icon: Box,
        items: [
          { id: "breadcrumb",       label: "Breadcrumb trail", sectionId: "overlays" },
          { id: "pagination",       label: "Pagination", sectionId: "overlays" },
          { id: "tooltips",         label: "Tooltips",   sectionId: "overlays" },
          { id: "bloqueio-e-validacao", label: "Disabled button & errors", sectionId: "overlays" },
          { id: "dropdown",         label: "Dropdown",   sectionId: "overlays" },
          { id: "botao-de-acoes",   label: "Actions button", sectionId: "overlays" },
          { id: "dialogs",          label: "Dialogs",    sectionId: "overlays" },
          { id: "accordion",        label: "Accordion",  sectionId: "overlays" },
          { id: "overlays-tokens",  label: "Tokens",     sectionId: "overlays" },
          { id: "janelas-e-cabecalho", label: "Janela e busca de comandos", sectionId: "overlays" },
        ],
      },
      { id: "site", label: "Site patterns", icon: Globe,
        items: [
          { id: "site-rodape",     label: "Footer",            sectionId: "site" },
          { id: "site-flutuantes", label: "Floating elements", sectionId: "site" },
          { id: "site-cookies",    label: "Cookie notice",     sectionId: "site" },
          { id: "site-entrada",    label: "Reveal on scroll",  sectionId: "site" },
          { id: "site-frentes",    label: "Card with light",   sectionId: "site" },
          { id: "site-curvas",     label: "Curved dividers",   sectionId: "site" },
        ],
      },
      { id: "molduras", label: "Frames & states", icon: Frame,
        items: [
          { id: "molduras-rodape",     label: "Site footer",       sectionId: "molduras" },
          { id: "molduras-conta",      label: "Account frame",     sectionId: "molduras" },
          { id: "molduras-estados",    label: "Empty, final and error", sectionId: "molduras" },
          { id: "molduras-erro",       label: "Error page (404)",  sectionId: "molduras" },
          { id: "molduras-alerta-tom", label: "Alert by tone",     sectionId: "molduras" },
          { id: "molduras-logo",       label: "Logo component",    sectionId: "molduras" },
        ],
      },
      { id: "campos", label: "Fields", icon: TextCursorInput,
        items: [
          { id: "campos-campo",   label: "Field and masks",     sectionId: "campos" },
          { id: "campos-formatos", label: "Phone, LinkedIn and website", sectionId: "campos" },
          { id: "campos-cep",     label: "CEP and address",     sectionId: "campos" },
          { id: "campos-busca",   label: "Search and copy",     sectionId: "campos" },
          { id: "campos-horario", label: "Time field",          sectionId: "campos" },
          { id: "campos-emails",  label: "Several e-mails",     sectionId: "campos" },
          { id: "campos-chips",   label: "Filter chips",        sectionId: "campos" },
          { id: "campos-escolha", label: "Choice cards",        sectionId: "campos" },
          { id: "campos-lista-opcoes", label: "Option list",    sectionId: "campos" },
          { id: "campos-botoes",  label: "Send and delete buttons", sectionId: "campos" },
          { id: "campos-consentimento", label: "Consent box",   sectionId: "campos" },
          { id: "campo-com-botao", label: "Field with button", sectionId: "campos" },
          { id: "campos-tabela",  label: "Adaptive table",      sectionId: "campos" },
          { id: "campo-com-prefixo", label: "Prefixo, sufixo e desabilitado", sectionId: "campos" },
          { id: "escolha-ordenada", label: "Escolha ordenada", sectionId: "campos" },
          { id: "escala-de-notas", label: "Escala de notas", sectionId: "campos" },
          { id: "item-marcavel", label: "Item marcável", sectionId: "campos" },
          { id: "tabela-linha-atual", label: "Tabela com linha atual", sectionId: "campos" },
        ],
      },
      { id: "pecas-admin", label: "Admin area pieces", icon: Inbox,
        items: [
          { id: "admin-caixa",    label: "Inbox",               sectionId: "pecas-admin" },
          { id: "admin-conversa", label: "Conversation",        sectionId: "pecas-admin" },
          { id: "admin-agenda",   label: "Month agenda",        sectionId: "pecas-admin" },
          { id: "admin-etapas",   label: "Steps and sign-up",   sectionId: "pecas-admin" },
          { id: "admin-quadro",   label: "Board",               sectionId: "pecas-admin" },
          { id: "quadro-link-esticado", label: "Quadro com link esticado", sectionId: "pecas-admin" },
        ],
      },
      { id: "secoes-site", label: "Site sections", icon: Newspaper,
        items: [
          { id: "secoes-depoimentos", label: "Testimonial card",  sectionId: "secoes-site" },
          { id: "secoes-carrossel-depoimentos", label: "Testimonial carousel", sectionId: "secoes-site" },
          { id: "secoes-artigos",     label: "Article card",      sectionId: "secoes-site" },
          { id: "secoes-logos",       label: "Logo strip",        sectionId: "secoes-site" },
          { id: "secoes-citacao",     label: "Quote",             sectionId: "secoes-site" },
          { id: "secoes-pilares",     label: "Pillars",           sectionId: "secoes-site" },
          { id: "secoes-beneficios",  label: "Benefits for both sides", sectionId: "secoes-site" },
          { id: "secoes-convite",     label: "Invitation card",   sectionId: "secoes-site" },
          { id: "secoes-flutuantes",  label: "Floating card and lights", sectionId: "secoes-site" },
          { id: "secoes-simulacao",   label: "Step simulation",   sectionId: "secoes-site" },
          { id: "secoes-numeros",     label: "Numbers and navigation cards", sectionId: "secoes-site" },
          { id: "secoes-saiba-prosa", label: "Learn more and long text", sectionId: "secoes-site" },
          { id: "secoes-ecossistema", label: "Diagrama do ecossistema", sectionId: "secoes-site" },
          { id: "secoes-redes-sociais", label: "Social media links", sectionId: "secoes-site" },
          { id: "secoes-card-rede-social", label: "Social network card", sectionId: "secoes-site" },
          { id: "secoes-botao-whatsapp", label: "WhatsApp button", sectionId: "secoes-site" },
          { id: "secoes-pilulas-destaque", label: "Highlight pills", sectionId: "secoes-site" },
        ],
      },
      { id: "navegacao-landing", label: "Landing page navigation", icon: IconeNavegacaoLanding,
        items: [
          { id: "nav-exemplo",       label: "Example page",                 sectionId: "navegacao-landing" },
          { id: "nav-curva",         label: "Curve between sections",       sectionId: "navegacao-landing" },
          { id: "nav-parallax",      label: "Parallax",                     sectionId: "navegacao-landing" },
          { id: "nav-menu-ancoras",  label: "Anchor menu",                  sectionId: "navegacao-landing" },
          { id: "nav-progresso",     label: "Reading progress",             sectionId: "navegacao-landing" },
          { id: "nav-secao-fixa",    label: "Sticky section",               sectionId: "navegacao-landing" },
          { id: "nav-surgir",        label: "Reveal and back to top",       sectionId: "navegacao-landing" },
          { id: "nav-classes",       label: "Plain CSS classes",            sectionId: "navegacao-landing" },
        ],
      },
      { id: "navegacao", label: "Navigation", icon: PanelTop,
        items: [
          { id: "header-global", label: "Global header", sectionId: "header-global" },
          { id: "menu-lateral",  label: "Side menu",     sectionId: "menu-lateral" },
        ],
      },
      { id: "estrutura-de-pagina", label: "Page structure", icon: LayoutPanelTop,
        items: [
          { id: "cabecalho-interno", label: "Page header", sectionId: "cabecalho-interno" },
          { id: "hero",              label: "Hero",        sectionId: "hero" },
        ],
      },
      { id: "sobreposicoes", label: "Dialogs and sheets", icon: AppWindow,
        items: [
          { id: "sobreposicoes", label: "Dialogs and sheets", sectionId: "sobreposicoes" },
        ],
      },
      { id: "sidepanel", label: "Side Panel", icon: PanelRight,
        items: [
          { id: "sidepanel-anatomy",  label: "Anatomy",                 sectionId: "sidepanel" },
          { id: "sidepanel-behavior", label: "Behavior",                sectionId: "sidepanel" },
          { id: "sidepanel-contact",  label: "Contact form",            sectionId: "sidepanel" },
          { id: "sidepanel-faixas",   label: "Header and action bands", sectionId: "sidepanel" },
          { id: "sidepanel-qual-usar", label: "Which panel to use",     sectionId: "sidepanel" },
          { id: "sidepanel-a11y",     label: "Accessibility checklist", sectionId: "sidepanel" },
          { id: "sidepanel-usage",    label: "Usage",                   sectionId: "sidepanel" },
          { id: "sidepanel-tokens",   label: "Tokens",                  sectionId: "sidepanel" },
        ],
      },
      { id: "stepper", label: "Steps (Stepper)", icon: ListOrdered,
        items: [
          { id: "stepper-demo",       label: "Overview",            sectionId: "stepper" },
          { id: "stepper-estados",    label: "Step states",         sectionId: "stepper" },
          { id: "stepper-modelos",    label: "Models",              sectionId: "stepper" },
          { id: "stepper-modelo-abas",     label: "Standard: numbered tabs",   sectionId: "stepper" },
          { id: "stepper-modelo-icones",   label: "Model 1: icon trail",       sectionId: "stepper" },
          { id: "stepper-modelo-barra",    label: "Model 2: progress bar",     sectionId: "stepper" },
          { id: "stepper-modelo-lateral",  label: "Model 3: side list",        sectionId: "stepper" },
          { id: "stepper-modelo-acordeao", label: "Model 4: accordion",        sectionId: "stepper" },
          { id: "stepper-controles",  label: "Back and Continue",   sectionId: "stepper" },
          { id: "stepper-conteudo",   label: "Content area",        sectionId: "stepper" },
          { id: "stepper-a11y",       label: "Accessibility checklist", sectionId: "stepper" },
          { id: "stepper-usage",      label: "Usage",               sectionId: "stepper" },
        ],
      },
      { id: "timeline", label: "Timeline", icon: Milestone,
        items: [
          { id: "timeline-demo",    label: "Demo",                   sectionId: "timeline" },
          { id: "timeline-anatomy", label: "Anatomy",                sectionId: "timeline" },
          { id: "timeline-motion",  label: "Motion: Step Indicator", sectionId: "timeline" },
          { id: "timeline-usage",   label: "Usage",                  sectionId: "timeline" },
          { id: "lista-de-passos", label: "Lista de passos", sectionId: "timeline" },
          { id: "seletor-de-etapa", label: "Seletor de etapa", sectionId: "timeline" },
        ],
      },
      { id: "upload", label: "Upload", icon: UploadCloud,
        items: [
          { id: "upload-dropzone", label: "Drop area",               sectionId: "upload" },
          { id: "upload-list",     label: "File list",               sectionId: "upload" },
          { id: "upload-image",    label: "Single image",            sectionId: "upload" },
          { id: "upload-gallery",  label: "Gallery",                 sectionId: "upload" },
          { id: "upload-sheet",    label: "Spreadsheet import",      sectionId: "upload" },
          { id: "upload-states",   label: "States",                  sectionId: "upload" },
          { id: "upload-a11y",     label: "Accessibility checklist", sectionId: "upload" },
          { id: "upload-usage",    label: "Usage",                   sectionId: "upload" },
          { id: "recorte-de-foto", label: "Recorte de foto", sectionId: "upload" },
          { id: "upload-tokens",   label: "Tokens",                  sectionId: "upload" },
          { id: "imagem-enviando", label: "Imagem enviando e iniciais", sectionId: "upload" },
        ],
      },
    ],
  },
];

const groupIcons: Record<string, React.ElementType> = {
  Start: Rocket,
  Concepts: Lightbulb,
  Guidelines: Compass,
  Components: Layers,
};

const sectionComponents: Record<string, React.ReactNode> = {
  usability:     <UsabilityShowcase />,
  voice:         <VoiceShowcase />,
  accessibility: <AccessibilityShowcase />,
  brand:     <BrandShowcase />,
  colors:    <FoundationShowcase />,
  tokens:      <TokensShowcase />,
  integration: <IntegrationShowcase />,
  catalogo:  <CatalogoShowcase />,
  buttons:   <FormShowcase />,
  cards:     <CardShowcase />,
  data:      <DataShowcase />,
  graficos:  <GraficosShowcase />,
  feedback:  <FeedbackShowcase parte="feedback" />,
  badges:    <FeedbackShowcase parte="rotulos" />,
  icons:     <IconsShowcase />,
  overlays:  <OverlaysShowcase />,
  site:      <SitePatternsShowcase />,
  molduras:  <MoldurasShowcase />,
  campos:    <CamposShowcase />,
  "pecas-admin": <PecasAdminShowcase />,
  "secoes-site": <SecoesDoSiteShowcase />,
  "navegacao-landing": <NavegacaoLandingShowcase />,
  "menu-lateral": <MenuLateralShowcase />,
  "cabecalho-interno": <CabecalhoInternoShowcase />,
  hero: <HeroShowcase />,
  grid:      <GridShowcase />,
  sobreposicoes: <SobreposicoesShowcase />,
  sidepanel: <SidePanelShowcase />,
  stepper:   <StepperShowcase />,
  timeline:  <TimelineShowcase />,
  upload:    <UploadShowcase />,
  motion:      <MotionShowcase />,
  backgrounds: <BackgroundsShowcase />,
  templates:   <TemplatesShowcase />,
};

const sectionLabels: Record<string, string> = {
  overview:  "Home",
  "get-started": "Get Started",
  principles: "Design Principles",
  develop:   "Develop",
  usability:     "Usability",
  voice:         "Voice & UX writing",
  accessibility: "Accessibility",
  brand:     "Brand Identity",
  colors:    "Foundation",
  tokens:    "Design Tokens",
  integration: "Integration",
  catalogo:  "Component catalog",
  buttons:   "Buttons",
  cards:     "Cards",
  data:      "Data Display",
  graficos:  "Charts",
  feedback:  "Feedback",
  badges:    "Labels",
  icons:     "Icons",
  overlays:  "Overlays",
  "header-global": "Global header",
  "menu-lateral": "Side menu",
  "cabecalho-interno": "Page header",
  hero: "Hero",
  site:      "Site patterns",
  molduras:  "Frames & states",
  campos:    "Fields",
  "pecas-admin": "Admin area pieces",
  "secoes-site": "Site sections",
  "navegacao-landing": "Landing page navigation",
  grid:      "Grid & Spacing",
  sobreposicoes: "Dialogs and sheets",
  sidepanel: "Side Panel",
  stepper:   "Steps (Stepper)",
  timeline:  "Timeline",
  upload:    "Upload",
  motion:      "Motion Design",
  backgrounds: "Backgrounds",
  templates:   "Templates",
};

/**
 * Seções que mudaram de página: um link antigo (página + âncora) continua levando ao lugar certo. Os cabeçalhos e os
 * menus ficam nas páginas de Navegação (Header global, Menu lateral) e de Estrutura de página (Cabeçalho interno, Hero),
 * com as mesmas âncoras (a tabela fica em shared/RotasDaNavegacao.ts); "Mais ações" fica em Botões e o menu de âncoras,
 * em Navegação de landing page.
 */
function destinoAtual(pagina: string, ancora?: string): { pagina: string; ancora?: string } {
  if (ancora === "mais-acoes" && pagina !== "buttons") return { pagina: "buttons", ancora };
  if (ancora === "nav-menu-ancoras" && pagina !== "navegacao-landing") return { pagina: "navegacao-landing", ancora };
  // Âncora que é o nome de uma página antiga: vale a página nova, do topo.
  const ancoraValida = ancora && PAGINAS_ANTIGAS[ancora] ? undefined : ancora;
  const daAncora = paginaDaAncoraDeNavegacao(ancoraValida);
  if (daAncora && pagina !== daAncora) return { pagina: daAncora, ancora: ancoraValida };
  if (PAGINAS_ANTIGAS[pagina]) return { pagina: PAGINAS_ANTIGAS[pagina], ancora: ancoraValida };
  return { pagina, ancora };
}

function AppShell() {
  const { lang, setLang, t } = useI18n();
  const tl = (label: string) => (lang === "pt" ? ptLabels[label] ?? label : label);
  const [dark, setDark] = useState(false); // O modo claro é o padrão: o DS abre no claro
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarExpanded, setSidebarExpanded] = useState<Record<string, boolean>>({
    brand:     false,
    usability: false,
    voice:     false,
    accessibility: false,
    tokens:    false,
    templates: false,
    colors:    false,
    buttons:   false,
    cards:     false,
    data:      false,
    graficos:  false,
    feedback:  false,
    badges:    false,
    icons:     false,
    overlays:  false,
    site:      false,
    molduras:  false,
    campos:    false,
    "pecas-admin": false,
    "secoes-site": false,
    grid:      false,
    sobreposicoes: false,
    sidepanel: false,
    stepper:   false,
    upload:    false,
    motion:      false,
    backgrounds: false,
  });
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Menu lateral no computador: expandido ou recolhido pelo botão "Menu" no topo; a escolha fica no aparelho.
  // Expandido, ele empurra a coluna de conteúdo (nunca a cobre); só o celular usa a gaveta por cima.
  const [menuAberto, setMenuAberto] = useState<boolean>(() => {
    try { return localStorage.getItem("ds-menu-recolhido") !== "1"; } catch { return true; }
  });
  useEffect(() => {
    try { localStorage.setItem("ds-menu-recolhido", menuAberto ? "0" : "1"); } catch { /* armazenamento indisponível */ }
  }, [menuAberto]);
  const noComputador = () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;
  const collapsed = !menuAberto;
  // Anchor to scroll to after a section switch
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(open => !open);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };

    document.addEventListener("keydown", handleSearchShortcut);
    return () => document.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  // After activeSection changes and the new content renders, scroll to the pending anchor
  useEffect(() => {
    if (!pendingAnchor) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(pendingAnchor);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setPendingAnchor(null);
    }, 60);
    return () => clearTimeout(timer);
  }, [pendingAnchor, activeSection]);

  // Click on a parent nav item: toggle expand + switch section
  const handleParentClick = (id: string) => {
    if (collapsed && noComputador()) setMenuAberto(true);
    setSidebarExpanded(prev => ({ [id]: !prev[id] }));
    const owner = navGroups.find(g => g.items.some(i => i.id === id));
    if (owner && owner.items.length === 1) setOpenGroups({});
    // Item que só agrupa páginas (Navegação, Estrutura de página): abre a primeira delas.
    const item = owner?.items.find(i => i.id === id);
    const temPaginaPropria = id in sectionLabels;
    setActiveSection(temPaginaPropria ? id : item?.items?.[0]?.sectionId ?? id);
    setPendingAnchor(null);
    setMobileSidebarOpen(false);
    // Scroll main area back to top when switching sections
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Click on a sub-item: switch to its parent section then scroll to anchor
  const handleSubItemClick = (secaoPedida: string, ancoraPedida: string) => {
    const { pagina: sectionId, ancora } = destinoAtual(secaoPedida, ancoraPedida);
    const anchorId = ancora ?? ancoraPedida;
    setMobileSidebarOpen(false);
    // Subitem que é uma página inteira (o id é o da própria página): abre do topo, sem âncora.
    if (anchorId === sectionId) {
      setActiveSection(sectionId);
      setPendingAnchor(null);
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      return;
    }
    if (activeSection !== sectionId) {
      // Section needs to switch first; scroll happens via useEffect
      setActiveSection(sectionId);
      setPendingAnchor(anchorId);
    } else {
      // Already on the right section: the page may need to show the part first (Header global), so the scroll
      // also goes through the pending anchor.
      setPendingAnchor(anchorId);
    }
  };

  const navigateTo = (idPedido: string, ancoraPedida?: string) => {
    const { pagina: id, ancora: anchor } = destinoAtual(idPedido, ancoraPedida);
    // A página pode ser um item do menu ou um subitem que é página inteira (Header global, Hero…).
    const ehPaginaDoSubitem = (i: NavItem) => !!i.items?.some(s => s.id === id && s.sectionId === id);
    const owner = navGroups.find(g => g.items.some(i => i.id === id || ehPaginaDoSubitem(i)));
    const target = owner?.items.find(i => i.id === id) ?? owner?.items.find(ehPaginaDoSubitem);
    setOpenGroups(owner && owner.items.length > 1 ? { [owner.group]: true } : {});
    setSidebarExpanded(target?.items ? { [target.id]: true } : {});
    setActiveSection(id);
    setPendingAnchor(anchor ?? null);
    setMobileSidebarOpen(false);
    if (!anchor) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Trilha do topo. A marca: a página inicial do DS (Ctrl/Cmd + clique abre em outra aba, como um link comum).
  // A página atual: volta ao topo dela. Nos dois casos o foco vai para o começo do conteúdo, para o teclado e o
  // leitor de tela continuarem dali.
  const conteudoRef = useRef<HTMLDivElement>(null);
  const focarConteudo = () => setTimeout(() => conteudoRef.current?.focus({ preventScroll: true }), 0);
  // Página inicial do DS, pelo logo do cabeçalho e pela marca da trilha: a mesma navegação do menu lateral (navigateTo,
  // que troca a página, fecha a gaveta do celular e marca o item "Início"), volta ao topo e põe o foco no começo do
  // conteúdo. São links de verdade (href da raiz do site): Ctrl/Cmd + clique, clique do meio e Shift abrem como um
  // link comum, em outra aba ou janela.
  const irParaInicio = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateTo("overview");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    focarConteudo();
  };
  const irAoTopo = () => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    focarConteudo();
  };

  // Links entre páginas (ex.: "Ver em Cards"): os showcases pedem a navegação por evento
  useEffect(() => {
    const ouvir = (e: Event) => {
      const d = (e as CustomEvent<{ secao: string; ancora?: string }>).detail;
      if (d?.secao) navigateTo(d.secao, d.ancora);
    };
    window.addEventListener("ds:navegar", ouvir);
    return () => window.removeEventListener("ds:navegar", ouvir);
  });

  const currentContent =
    activeSection === "get-started"
      ? <GetStartedShowcase onNavigate={navigateTo} />
      : activeSection === "principles"
      ? <PrinciplesShowcase onNavigate={navigateTo} />
      : activeSection === "develop"
      ? <DevelopShowcase onNavigate={navigateTo} />
      : activeSection === "overview"
        ? <HomeShowcase onNavigate={navigateTo} />
      : activeSection === "header-global"
        ? <HeaderGlobalShowcase ancora={pendingAnchor} />
        : sectionComponents[activeSection];
  const currentLabel = tl(sectionLabels[activeSection]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── TOP NAV ── */}
      <header className="fixed top-0 inset-x-0 z-40 h-16 bg-card/80 backdrop-blur-xl border-b border-border flex items-center px-3 min-[360px]:px-4 gap-2 min-[360px]:gap-3" style={{ boxShadow: "var(--shadow-sm)" }}>
        {/* Menu toggle: collapses the sidebar on desktop, opens the drawer on mobile */}
        <button
          type="button"
          className="lg:hidden h-9 w-9 rounded-sm flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors shrink-0"
          onClick={() => setMobileSidebarOpen(v => !v)}
          aria-label={t("Toggle menu", "Abrir/fechar menu")}
          title={t("Toggle menu", "Abrir/fechar menu")}
        >
          <svg style={{ height: "18px", width: "18px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
        </button>

        {/* Logo + wordmark */}
        <style>{`
          @keyframes ds-shimmer {
            from { background-position: 0% 50%; }
            to   { background-position: 200% 50%; }
          }
          .ds-wordmark { color: var(--graphite-900); }
          .dark .ds-wordmark { color: #ffffff; }
          .ds-shimmer {
            display: inline-block;
            line-height: 1.4;
            padding-bottom: 0.12em;
            background-image: linear-gradient(
              90deg,
              #627288 0%,
              #8898B0 25%,
              #C8D2E0 50%,
              #8898B0 75%,
              #627288 100%
            );
            background-size: 200% 100%;
            background-repeat: repeat-x;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            animation: ds-shimmer 5.5s linear infinite;
          }
          html:not(.dark) .ds-shimmer {
            background-image: linear-gradient(90deg, #495669 0%, #495669 30%, var(--primary) 50%, #495669 70%, #495669 100%);
          }
          @media (prefers-reduced-motion: reduce) { .ds-shimmer { animation: none; } }
          /* Busca e menu (30/11/2026): a seção aberta por âncora para abaixo do cabeçalho e da trilha fixos (como o scroll-mt-32 das seções novas) */
          main section[id] { scroll-margin-top: 8rem; }
        `}</style>
        {/* Logo do cabeçalho: link para a página inicial do DS (a mesma navegação da marca da trilha). 44 px de altura para o
            toque, sem mudar o cabeçalho (64 px); anel de foco do DS. */}
        <a
          href={import.meta.env.BASE_URL}
          onClick={irParaInicio}
          aria-label={t("Dani Moscatelli Design System, home page", "Dani Moscatelli Design System, página inicial")}
          className="flex min-h-11 items-center gap-2 min-w-0 shrink-0 text-left rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <img src={logoIconRed} alt="" className="h-[34px] w-[34px] object-contain shrink-0" />
          {/* Celular: só o símbolo abaixo de 640 px (os seletores de idioma e tema têm 44 px no toque); "| Design System" a partir de 1280 px (antes disso encostava na busca), para nunca encostar nos seletores */}
          <div className="hidden sm:flex items-center gap-0 min-w-0">
            <span
              className="ds-wordmark text-body-lg font-semibold tracking-tight whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Dani Moscatelli
            </span>
            <span
              aria-hidden
              className="hidden xl:inline mx-2 text-body-lg font-light"
              style={{ color: "#627288", opacity: 0.4 }}
            >
              |
            </span>
            <span
              className="hidden xl:inline text-body-lg font-normal tracking-tight whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <span className="ds-shimmer">Design System</span>
            </span>
          </div>
        </a>

        <div className="flex-1" />

        {/* Global search */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label={t("Search the design system", "Buscar no design system")}
          className="hidden md:flex items-center gap-2 h-7 px-3 rounded-sm border border-border bg-background/60 text-muted-foreground text-label hover:border-[var(--border-strong)] hover:bg-background transition-colors"
        >
          <Search className="h-3 w-3" />
          <span>{t("Search", "Buscar")}</span>
          <kbd className="ml-1 px-1 py-1 text-caption rounded-sm bg-muted font-medium border border-border tracking-wide">⌘K</kbd>
        </button>


        {/* Idioma e tema: o AlternadorCompacto do DS, o mesmo desenho dos seletores feitos à mão antes */}
        <AlternadorCompacto
          aria-label={t("Language", "Idioma")}
          value={lang}
          onValueChange={setLang}
          options={[
            { value: "en", label: "EN", nome: "EN, English" },
            { value: "pt", label: "PT", nome: "PT, Português (BR)" },
          ]}
        />
        <AlternadorCompacto
          aria-label={t("Theme", "Tema")}
          value={dark ? "escuro" : "claro"}
          onValueChange={(v) => setDark(v === "escuro")}
          rotuloVisivel="sm"
          options={[
            { value: "claro", label: t("Light", "Claro"), icon: <Sun /> },
            { value: "escuro", label: t("Dark", "Escuro"), icon: <Moon /> },
          ]}
        />
      </header>

      <div className="flex flex-1 pt-16">
        {/* ── SIDEBAR ── */}
        <>
          {/* Mobile overlay */}
          {mobileSidebarOpen && (
            <div
              className="fixed inset-0 z-30 bg-foreground/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
          )}

          <aside
            id="ds-menu-lateral"
            className={`fixed top-16 bottom-0 z-40 w-60 ${collapsed ? "lg:w-16" : ""} border-r border-border bg-sidebar flex flex-col transition-[transform,width] duration-[var(--duration-normal)] ease-[var(--ease-snappy)] motion-reduce:transition-none
              ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
          >
            <div className={`hidden lg:flex h-12 shrink-0 items-center px-3 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}>
              <button
                type="button"
                onClick={() => setMenuAberto(v => !v)}
                aria-expanded={menuAberto}
                aria-controls="ds-menu-lateral"
                aria-label={menuAberto ? t("Collapse menu", "Recolher menu") : t("Expand menu", "Expandir menu")}
                title={menuAberto ? t("Collapse menu", "Recolher menu") : t("Expand menu", "Expandir menu")}
                className={`flex items-center gap-2 rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${collapsed ? "" : "w-full pr-2"}`}
              >
                <span className="h-9 w-9 flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" style={{ height: "18px", width: "18px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
                </span>
                <span aria-hidden="true" className={`text-xs font-medium uppercase tracking-wider whitespace-nowrap ${collapsed ? "lg:hidden" : ""}`}>{t("Menu", "Menu")}</span>
              </button>
            </div>
            {/* Celular (30/11/2026): abaixo de 768 px o cabeçalho não tem espaço para a busca; ela abre do topo do menu */}
            <div className="md:hidden shrink-0 px-3 pt-4">
              <Button
                variant="secondary"
                aria-label={t("Search the design system", "Buscar no design system")}
                className="w-full justify-start font-medium text-muted-foreground"
                onClick={() => { setMobileSidebarOpen(false); setSearchOpen(true); }}
              >
                <Search aria-hidden />
                {t("Search", "Buscar")}
              </Button>
            </div>
            <div className={`flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 ${collapsed ? "lg:px-2" : ""}`}>
              {navGroups.map(group => {
                const single = group.items.length === 1;
                const GroupIcon = groupIcons[group.group] ?? Layers;
                const groupOpen = !!openGroups[group.group];
                const groupActive = group.items.some(i => i.id === activeSection || i.items?.some(s => s.sectionId === activeSection));
                const renderItem = (item: NavItem, label: string, nested: boolean) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id || !!item.items?.some(s => s.id === s.sectionId && s.sectionId === activeSection && s.id !== item.id);
                  const isExpanded = sidebarExpanded[item.id];
                  return (
                    <div key={item.id}>
                      <button
                        onClick={() => handleParentClick(item.id)}
                        title={collapsed ? tl(label) : undefined}
                        aria-label={tl(label)}
                        aria-expanded={item.items ? !!isExpanded : undefined}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-body-sm font-medium transition-all duration-150 mb-1
                          ${collapsed ? "lg:justify-center lg:px-0" : ""}
                          ${isActive ? "bg-[var(--primary-suave)] text-primary-text" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className={`whitespace-nowrap truncate ${collapsed ? "lg:hidden" : ""}`}>{tl(label)}</span>
                        </span>
                        {item.items && (
                          <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${isExpanded ? "rotate-90" : ""} ${collapsed ? "lg:hidden" : ""}`} />
                        )}
                      </button>

                      {item.items && isExpanded && (
                        <div className={`mb-1 space-y-1 ${nested ? "ml-9" : "ml-3 pl-2 border-l border-border"} ${collapsed ? "lg:hidden" : ""}`}>
                          {item.items.map(sub => {
                            const isSubActive =
                              activeSection === sub.sectionId &&
                              (pendingAnchor === sub.id || (!pendingAnchor && (sub.id === item.id || sub.id === sub.sectionId)));
                            return (
                              <button
                                key={sub.id}
                                onClick={() => handleSubItemClick(sub.sectionId, sub.id)}
                                className={`w-full text-left px-3 py-1 rounded-sm text-body-sm transition-colors
                                  ${isSubActive
                                    ? "text-primary-text font-medium bg-[var(--primary-suave)]"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent font-normal"
                                  }`}
                              >
                                {tl(sub.label)}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                };

                if (single) {
                  return <div key={group.group} className="mb-1">{renderItem(group.items[0], group.group, false)}</div>;
                }

                return (
                  <div key={group.group} className="mb-1">
                    <button
                      onClick={() => {
                        // Recolhido no computador, o clique no ícone do grupo expande o menu e abre o grupo.
                        if (collapsed && noComputador()) { setMenuAberto(true); setOpenGroups({ [group.group]: true }); setSidebarExpanded({}); return; }
                        setOpenGroups(prev => ({ [group.group]: !prev[group.group] }));
                        setSidebarExpanded({});
                      }}
                      title={collapsed ? tl(group.group) : undefined}
                      aria-label={tl(group.group)}
                      aria-expanded={groupOpen}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-body-sm font-medium transition-all duration-150 mb-1
                        ${collapsed ? "lg:justify-center lg:px-0" : ""}
                        ${groupActive && !groupOpen ? "bg-[var(--primary-suave)] text-primary-text" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <GroupIcon className="h-4 w-4 shrink-0" />
                        <span className={`whitespace-nowrap truncate ${collapsed ? "lg:hidden" : ""}`}>{tl(group.group)}</span>
                      </span>
                      <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${groupOpen ? "rotate-90" : ""} ${collapsed ? "lg:hidden" : ""}`} />
                    </button>
                    {groupOpen && (
                      <div className={`ml-3 pl-2 border-l border-border ${collapsed ? "lg:hidden" : ""}`}>
                        {group.items.map(item => renderItem(item, item.label, true))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </aside>
        </>

        {/* ── MAIN CONTENT ── */}
        <main className={`flex-1 ${collapsed ? "lg:ml-16" : "lg:ml-60"} min-w-0 flex flex-col transition-[margin] duration-[var(--duration-normal)] ease-[var(--ease-snappy)] motion-reduce:transition-none`}>
          {/* Section header bar */}
          <div className="sticky top-16 z-20 bg-background border-b border-border px-6 md:px-10 py-3 toque:py-0">
            {/* Trilha do topo: a marca leva à página inicial do DS e a página atual volta ao topo dela. Peças do
                Breadcrumb do DS; no toque, cada item tem 44 px de altura e a faixa mantém a mesma altura. */}
            <Breadcrumb className="max-w-5xl mx-auto w-full">
              <BreadcrumbList className="flex-nowrap">
                <BreadcrumbItem className="shrink-0">
                  <BreadcrumbLink asChild>
                    <a href={import.meta.env.BASE_URL} onClick={irParaInicio} className="inline-flex items-center gap-1 hover:underline underline-offset-4 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                      <img src={logoVermelho} alt="" className="h-4 w-4 object-contain opacity-70" />
                      Dani Moscatelli
                    </a>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbLink asChild>
                    <button type="button" aria-current="page" onClick={irAoTopo} title={t("Back to the top of this page", "Voltar ao topo desta página")} className="min-w-0 max-w-full font-medium text-foreground hover:underline underline-offset-4 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                      <span className="block truncate">{currentLabel}</span>
                    </button>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="px-6 md:px-10 py-10 w-full flex-1">
            <div ref={conteudoRef} tabIndex={-1} className="max-w-5xl mx-auto w-full outline-none">
              {currentContent}
            </div>
          </div>

          <footer className="relative z-10 border-t border-border px-6 md:px-10 py-6">
            <div className="max-w-5xl mx-auto flex items-center justify-center text-center">
              <p className="text-body-sm leading-relaxed text-muted-foreground">
                © 2026{" "}
                <a
                  href="https://www.danimoscatelli.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-text hover:decoration-primary"
                >
                  Dani Moscatelli <span aria-hidden className="mx-1 text-muted-foreground/60">•</span> Experience Design Studio
                </a>
                . {t("All rights reserved.", "Todos os direitos reservados.")}
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* Busca do site (30/11/2026): mesma busca nos dois DS, em BuscaDoSite.tsx (janela e paleta de comandos do DS) */}
      <BuscaDoSite
        aberta={searchOpen}
        aoMudar={setSearchOpen}
        menu={navGroups}
        tl={tl}
        ptLabels={ptLabels}
        aoEscolher={(secao, ancora) => navigateTo(secao, ancora)}
      />

      {/* ── DARK MODE BG EFFECT ── */}
      {dark && (
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
          <div
            className="absolute top-0 right-1/4 w-[600px] h-[400px] rounded-full opacity-[0.03]"
            style={{ background: "var(--primary)", filter: "blur(80px)" }}
          />
          <div
            className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full opacity-[0.02]"
            style={{ background: "var(--graphite-400)", filter: "blur(100px)" }}
          />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
      <Toaster />
    </I18nProvider>
  );
}
