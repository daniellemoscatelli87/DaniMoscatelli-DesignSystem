/**
 * ligarFaixasDaJanela (as faixas do cabeçalho e das ações de uma janela só aparecem quando há rolagem)
 *
 * O desenho fica no CSS (theme.css, bloco "@ds-css-puro:painel-lateral"): a faixa clara com degradê do cabeçalho
 * (.ds-painel-lateral__topo) e a da barra de ações (.ds-painel-lateral__acoes, com a nota .ds-painel-lateral__rodape).
 * Este arquivo só conta à caixa da janela o que está acontecendo na rolagem do corpo (.ds-painel-lateral__corpo):
 * - data-faixas="rolagem" na caixa: as faixas passam a depender da rolagem (sem isto, ficam sempre visíveis);
 * - data-faixa-topo: o corpo foi rolado para baixo do topo, então há conteúdo passando por baixo do cabeçalho;
 * - data-faixa-base: ainda há conteúdo abaixo, passando por baixo das ações.
 * Sem rolagem, o cabeçalho e as ações ficam limpos, sem faixa nem degradê. Acompanha também a mudança de tamanho do
 * conteúdo (uma mensagem de erro que aparece, uma etapa nova).
 *
 * Sem React: as páginas em HTML puro importam daqui, e a Sobreposição (ui/sobreposicao.tsx, também o SidePanel) usa a
 * mesma função.
 *
 * Uso numa página de HTML puro:
 *   import { ligarFaixasDaJanela } from ".../ui/ligar-faixas-da-janela";
 *   const desligar = ligarFaixasDaJanela(document.querySelector(".ds-painel-lateral__corpo"));
 *   // ao fechar a janela: desligar();
 */
export function ligarFaixasDaJanela(corpo: HTMLElement | null | undefined): () => void {
  const caixa = corpo?.parentElement;
  if (!corpo || !caixa) return () => {};
  caixa.setAttribute("data-faixas", "rolagem");

  const atualizar = () => {
    const resto = corpo.scrollHeight - corpo.clientHeight - corpo.scrollTop;
    caixa.toggleAttribute("data-faixa-topo", corpo.scrollTop > 1);
    caixa.toggleAttribute("data-faixa-base", resto > 1);
  };

  const tamanho = typeof ResizeObserver !== "undefined" ? new ResizeObserver(atualizar) : null;
  const observarFilhos = () => {
    if (!tamanho) return;
    tamanho.disconnect();
    tamanho.observe(corpo);
    Array.from(corpo.children).forEach((filho) => tamanho.observe(filho));
  };
  const filhos = typeof MutationObserver !== "undefined" ? new MutationObserver(() => { observarFilhos(); atualizar(); }) : null;

  atualizar();
  observarFilhos();
  filhos?.observe(corpo, { childList: true });
  corpo.addEventListener("scroll", atualizar, { passive: true });

  return () => {
    corpo.removeEventListener("scroll", atualizar);
    tamanho?.disconnect();
    filhos?.disconnect();
    caixa.removeAttribute("data-faixas");
    caixa.removeAttribute("data-faixa-topo");
    caixa.removeAttribute("data-faixa-base");
  };
}
