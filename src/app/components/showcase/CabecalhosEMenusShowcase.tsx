import React from "react";
import { PaginaCabecalhosEMenus } from "./shared/CabecalhosEMenus";
import { SecaoCabecalhoDoSite } from "./MoldurasShowcase";
import { HeaderShowcase } from "./HeaderShowcase";
import { SecaoCabecalhoSemItens } from "./shared/PecasDoProdutoDocs";
import { SecaoCascaDoPainel } from "./PainelTemplates";
import { MenuDaContaDocs } from "./shared/MenuDaContaDocs";
import { SecaoCabecalhoDaPagina } from "./shared/CabecalhoDaPaginaDocs";

/**
 * Página Componentes › Cabeçalhos e menus › Tipos. Sites e landing pages: cabeçalho do site, os modelos e a rolagem e
 * o cabeçalho sem itens. Painel administrativo: barra superior e menu lateral, menu da conta e cabeçalho da página.
 */
export function CabecalhosEMenusShowcase({ ancora }: { ancora?: string | null }) {
  return (
    <PaginaCabecalhosEMenus
      ancora={ancora}
      site={
        <>
          <SecaoCabecalhoDoSite />
          <HeaderShowcase />
          <SecaoCabecalhoSemItens />
        </>
      }
      areaLogada={
        <>
          <SecaoCascaDoPainel />
          <MenuDaContaDocs />
          <SecaoCabecalhoDaPagina marca="dm" />
        </>
      }
    />
  );
}
