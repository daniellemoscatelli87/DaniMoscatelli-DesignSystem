/**
 * ligarContornoSoNoTeclado (o contorno de foco só aparece para quem navega pelo teclado)
 *
 * Quem toca ou clica num elemento (botão, link, card, linha de lista, aba, interruptor, caixa de marcar) não vê contorno
 * nenhum, nem no elemento que recebe o foco quando uma janela abre. O
 * contorno grafite (--anel-de-foco) aparece só para quem anda pela página com o teclado (Tab, setas, Enter).
 *
 * Como funciona: o navegador nem sempre sabe se um foco movido pela página (ao abrir uma janela, por exemplo) veio de
 * um toque ou do teclado; alguns mostram o contorno mesmo depois de um toque. Por isso a página guarda o último jeito
 * de usar: este arquivo põe data-ds-entrada="ponteiro" no <html> a cada toque ou clique e data-ds-entrada="teclado" a
 * cada tecla. O desenho fica no CSS (theme.css, regra "Contorno só no teclado"): com "ponteiro", nenhum elemento mostra
 * contorno de foco. Os campos de digitar e de escolher não mudam: a borda grafite do campo selecionado continua.
 *
 * O Button, os links, o CardDeNavegacao e a LinhaDeLista do DS ligam isto sozinhos ao serem importados; páginas sem
 * React chamam ligarContornoSoNoTeclado() uma vez.
 * focarSemContornoAoClicar(el) é para quem move o foco pelo código (ao abrir uma janela): o contorno só aparece se a
 * pessoa estiver usando o teclado.
 */
let ligado = false;

export function ligarContornoSoNoTeclado(): void {
  if (ligado || typeof window === "undefined" || typeof document === "undefined") return;
  ligado = true;
  const raiz = document.documentElement;
  const marcar = (modo: "ponteiro" | "teclado") => {
    if (raiz.getAttribute("data-ds-entrada") !== modo) raiz.setAttribute("data-ds-entrada", modo);
  };
  // Captura: roda antes do foco do próprio toque ou clique.
  window.addEventListener("pointerdown", () => marcar("ponteiro"), { capture: true, passive: true });
  window.addEventListener(
    "keydown",
    (e) => {
      // Atalhos com Ctrl, Alt ou Cmd (copiar, colar, trocar de aba) não são navegação pela página.
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      marcar("teclado");
    },
    { capture: true },
  );
}

/** A última interação foi um toque ou clique (e não o teclado). */
export function entradaPorPonteiro(): boolean {
  return typeof document !== "undefined" && document.documentElement.getAttribute("data-ds-entrada") === "ponteiro";
}

/** Põe o foco no elemento; o contorno só aparece se a pessoa estiver usando o teclado. */
export function focarSemContornoAoClicar(el: HTMLElement | null | undefined): void {
  if (!el) return;
  // focusVisible: o navegador que entende a opção já não desenha o contorno; os outros seguem a regra do CSS.
  el.focus({ focusVisible: !entradaPorPonteiro() } as FocusOptions);
}
