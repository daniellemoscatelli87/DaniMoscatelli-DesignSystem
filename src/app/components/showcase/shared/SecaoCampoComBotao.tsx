import React, { useState } from "react";
import { Bell } from "lucide-react";
import { useI18n } from "../../../i18n";
import { CampoComBotao, htmlDoCampoComBotao, type EstadoDoCampoComBotao } from "../../ui/campo-com-botao";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/* Documentação do CampoComBotao (29/11/2026, "Opção B" da dona do produto: o bloco "Em breve" da página inicial). */

const SVG_SINO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>';

/** Exemplo vivo: envio simulado (1,6 s). Um e-mail com "erro" simula a falha do envio. */
function useMensagens() {
  const { t } = useI18n();
  return {
    enviando: t("Sending…", "Enviando…"),
    sucesso: t("Thank you! See you soon!", "Obrigado! Até breve!"),
    invalido: t("Enter a valid e-mail.", "Informe um e-mail válido."),
    erro: t("Couldn't send it. Please try again.", "Não foi possível enviar. Tente novamente."),
  };
}

/** Palco cinza das demonstrações: a cápsula branca flutua sobre o fundo da página, como no site. */
function Palco({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg bg-background p-4 sm:p-6"><div className="max-w-lg">{children}</div></div>;
}

function DemoAoVivo() {
  const { t } = useI18n();
  const mensagens = useMensagens();
  const [estado, setEstado] = useState<EstadoDoCampoComBotao>("ocioso");
  const enviar = (email: string) => {
    setEstado("enviando");
    window.setTimeout(() => setEstado(email.includes("erro") ? "erro" : "sucesso"), 1600);
  };
  return (
    <Palco>
      <CampoComBotao
        id="demo-campo-com-botao"
        mensagens={mensagens}
        rotulo={t("Your work e-mail", "Seu e-mail corporativo")}
        textoDoBotao={t("Notify me at launch", "Notificar lançamento")}
        icone={<Bell aria-hidden />}
        estado={estado}
        onEnviar={enviar}
        onVoltar={() => setEstado("ocioso")}
        onValorChange={() => { if (estado === "erro") setEstado("ocioso"); }}
        ajuda={t("We promise value and zero spam. Only the invitation to the first access.", "Prometemos valor e zero spam. Apenas o convite para o primeiro acesso.")}
      />
    </Palco>
  );
}

export function SecaoCampoComBotao() {
  const { t } = useI18n();
  const rotulo = t("Your work e-mail", "Seu e-mail corporativo");
  const botao = t("Notify me at launch", "Notificar lançamento");
  const sino = <Bell aria-hidden />;
  const mensagens = useMensagens();
  const estados: { rotulo: string; no: React.ReactNode }[] = [
    {
      rotulo: t("Idle", "Ocioso"),
      no: <CampoComBotao rotulo={rotulo} textoDoBotao={botao} icone={sino} mensagens={mensagens} ajuda={t("We promise value and zero spam.", "Prometemos valor e zero spam.")} />,
    },
    {
      rotulo: t("Sending", "Enviando"),
      no: <CampoComBotao rotulo={rotulo} textoDoBotao={botao} icone={sino} mensagens={mensagens} estado="enviando" valorInicial="ana@empresa.com.br" />,
    },
    {
      rotulo: t("Success", "Sucesso"),
      no: <CampoComBotao rotulo={rotulo} textoDoBotao={botao} icone={sino} mensagens={mensagens} estado="sucesso" />,
    },
    {
      rotulo: t("Invalid e-mail", "E-mail inválido"),
      no: <CampoComBotao rotulo={rotulo} textoDoBotao={botao} icone={sino} mensagens={mensagens} valorInicial="ana@empresa" erro={mensagens.invalido} campoInvalido />,
    },
    {
      rotulo: t("Sending failed", "Erro no envio"),
      no: <CampoComBotao rotulo={rotulo} textoDoBotao={botao} icone={sino} mensagens={mensagens} estado="erro" valorInicial="ana@empresa.com.br" />,
    },
    {
      rotulo: t("Main action of the page (variante=\"default\")", "Ação principal da página (variante=\"default\")"),
      no: <CampoComBotao rotulo={rotulo} textoDoBotao={botao} mensagens={mensagens} variante="default" />,
    },
  ];
  return (
    <SectionBlock
      id="campo-com-botao"
      titulo={t("Field with button (e-mail sign-up)", "Campo com botão (inscrição por e-mail)")}
      quando={t(
        "One field and one action in a floating white capsule, like the launch notification of the home page (\"Notificar lançamento\") or a newsletter. On a computer the field and the button share one pill; on a phone the field is on top and the button below, full width. The button is the soft variant (light pink) by default: an action that matters but is not the main one of the page. Owner's choice of 29/11/2026: \"Opção B\".",
        "Um campo e uma ação numa cápsula branca flutuante, como o aviso de lançamento da página inicial (\"Notificar lançamento\") ou uma lista de novidades. No computador, o campo e o botão dividem uma pílula; no celular, o campo fica em cima e o botão embaixo, na largura inteira. O botão é a variante suave (rosa clarinho) por padrão: uma ação que importa, mas não é a principal da página. Escolha da dona do produto de 29/11/2026: \"Opção B\".",
      )}
      arquivo="ui/campo-com-botao.tsx · ui/button.tsx · styles/theme.css (@ds-css-puro)"
      nomes={["CampoComBotao", "htmlDoCampoComBotao", 'Button variant="suave"', ".ds-campo-com-botao", ".ds-botao-suave"]}
      api={`import { Bell } from "lucide-react";
import { CampoComBotao, type EstadoDoCampoComBotao } from "@/app/components/ui/campo-com-botao";

const [estado, setEstado] = useState<EstadoDoCampoComBotao>("ocioso");

<CampoComBotao
  rotulo="Seu e-mail corporativo"
  textoDoBotao="Notificar lançamento"
  icone={<Bell />}
  estado={estado}
  ajuda="Prometemos valor e zero spam. Apenas o convite para o primeiro acesso."
  onEnviar={async (email) => {
    setEstado("enviando");
    try { await salvar(email); setEstado("sucesso"); } catch { setEstado("erro"); }
  }}
  onVoltar={() => setEstado("ocioso")}
/>`}
      faca={[
        t("Use for one field and one action (sign up, notify me).", "Use para um campo e uma ação só (inscrever, avisar)."),
        t("Keep the soft variant when another action of the page is the main one.", "Mantenha a variante suave quando outra ação da página é a principal."),
        t("Write the help below the capsule (what the person receives, no spam).", "Escreva a ajuda embaixo da cápsula (o que a pessoa vai receber, sem spam)."),
      ]}
      naoFaca={[
        t("Don't use the soft variant for the main action of the page: that is the filled button.", "Não use a variante suave para a ação principal da página: essa é o botão cheio."),
        t("Don't put more than one field in the capsule: a longer form uses Campo.", "Não ponha mais de um campo na cápsula: um formulário maior usa o Campo."),
        t("Don't rely on the placeholder as the label: the label is read by screen readers.", "Não conte com o placeholder como rótulo: o rótulo é o que os leitores de tela leem."),
      ]}
    >
      <ShowcaseCard rotulo={t("Try it (simulated send; an e-mail with \"erro\" simulates a failure)", "Experimente (envio simulado; um e-mail com \"erro\" simula a falha)")}>
        <DemoAoVivo />
      </ShowcaseCard>

      <div className="space-y-4">
        <h3 className="text-body-sm font-semibold text-foreground">{t("States", "Estados")}</h3>
        <GradeDeCards className="gap-4">
          {estados.map((e) => (
            <ItemDaGrade key={e.rotulo}>
              <ShowcaseCard className="h-full" rotulo={e.rotulo}><Palco>{e.no}</Palco></ShowcaseCard>
            </ItemDaGrade>
          ))}
        </GradeDeCards>
      </div>

      <div className="space-y-4">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Variations and states", "Variações e estados")}</h3>
        <DataTable
          head={[t("Prop / state", "Prop / estado"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>estado="ocioso"</Mono>, t("Ready to send: the field, the button with its icon and the help below.", "Pronto para enviar: o campo, o botão com o ícone e a ajuda embaixo.")],
            [<Mono>estado="enviando"</Mono>, t("The button keeps its colour at 80%, spins and says \"Enviando…\" (aria-busy, no click); the field is read-only.", "O botão mantém a cor a 80%, gira e diz \"Enviando…\" (ocupado, sem clique); o campo fica só de leitura.")],
            [<Mono>estado="sucesso"</Mono>, t("Success green with the check and \"Obrigado! Até breve!\"; the field is emptied and, after voltarApos (4 s), onVoltar.", "Verde de sucesso com o check e \"Obrigado! Até breve!\"; o campo se esvazia e, depois de voltarApos (4 s), onVoltar.")],
            [<Mono>estado="erro"</Mono>, t("\"Não foi possível enviar. Tente novamente.\" below the capsule, with the error icon; the button goes back to its text to try again.", "\"Não foi possível enviar. Tente novamente.\" embaixo da cápsula, com o ícone de erro; o botão volta ao texto de sempre para tentar de novo.")],
            [t("Invalid e-mail", "E-mail inválido"), t("Checked before onEnviar (validar): \"Informe um e-mail válido.\", field marked invalid (aria-invalid, error border; on the computer the capsule border) and focus back on it. Typing clears it.", "Conferido antes do onEnviar (validar): \"Informe um e-mail válido.\", campo marcado como inválido (aria-invalid, borda de erro; no computador, a borda da cápsula) e o foco volta para ele. Some ao digitar.")],
            [<Mono>variante</Mono>, t("\"suave\" (default, light pink) or \"default\" (filled, when this is the main action of the page).", "\"suave\" (padrão, rosa clarinho) ou \"default\" (cheio, quando esta é a ação principal da página).")],
            [<Mono>icone · ajuda · mensagens · erro · campoInvalido</Mono>, t("Optional icon of the button; help below; texts of the states; an error from the server (with campoInvalido when the field is the problem).", "Ícone opcional do botão; ajuda embaixo; textos dos estados; um erro vindo do servidor (com campoInvalido quando o problema é o campo).")],
          ]}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Accessibility", "Acessibilidade")}</h3>
        <DataTable
          head={[t("Item", "Item"), t("How", "Como")]}
          rows={[
            [t("Label", "Rótulo"), t("rotulo is a real <label> for screen readers (hidden on screen); the placeholder repeats it but never replaces it.", "rotulo é um <label> de verdade para os leitores de tela (escondido na tela); o placeholder repete, mas nunca substitui.")],
            [t("Messages", "Mensagens"), t("The help and the errors sit in an aria-live region linked to the field (aria-describedby); the button announces \"Enviando…\" and the success.", "A ajuda e os erros ficam numa região aria-live ligada ao campo (aria-describedby); o botão anuncia \"Enviando…\" e o sucesso.")],
            [t("Error", "Erro"), t("aria-invalid on the field, error border, XCircle icon and text in --error-text: never colour alone.", "aria-invalid no campo, borda de erro, ícone XCircle e texto em --error-text: nunca só a cor.")],
            [t("Contrast", "Contraste"), t("Soft button 5.1:1 (#B82828 on #FAE4E4), hover 4.6:1; dark 5.8:1, hover 5.3:1. Success: white on #388459 4.6:1; dark, graphite on #22C55E 7.6:1. Help --muted-foreground 4.8:1 or more.", "Botão suave 5,1:1 (#B82828 sobre #FAE4E4), hover 4,6:1; escuro 5,8:1, hover 5,3:1. Sucesso: branco sobre #388459 4,6:1; no escuro, grafite sobre #22C55E 7,6:1. Ajuda --muted-foreground 4,8:1 ou mais.")],
            [t("Touch and phone", "Toque e celular"), t("Button 44 px always; field 44 px on phones (40 px on a computer with a mouse); 16 px text in the field, so the iPhone doesn't zoom.", "Botão de 44 px sempre; campo de 44 px no celular (40 px no computador com mouse); texto de 16 px no campo, para o iPhone não dar zoom.")],
            [t("Keyboard and motion", "Teclado e movimento"), t("Tab goes to the field and then to the button; Enter sends. Focus ring on the capsule (computer) or on the field (phone). With reduced motion, no spin or entrance.", "Tab vai ao campo e depois ao botão; Enter envia. Anel de foco na cápsula (computador) ou no campo (celular). Com \"menos movimento\", sem giro nem entrada.")],
          ]}
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-body-sm font-semibold text-foreground">{t("In plain HTML (pages without React)", "Em HTML puro (páginas sem React)")}</h3>
        <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
          {t(
            "The same capsule with the classes of theme.css (block \"@ds-css-puro\"). The page script changes data-estado of the button (ocioso, enviando, sucesso, erro), the text of .ds-campo-com-botao__rotulo, aria-invalid of the field and the message. Ready HTML from htmlDoCampoComBotao:",
            "A mesma cápsula com as classes do theme.css (bloco \"@ds-css-puro\"). O script da página troca data-estado do botão (ocioso, enviando, sucesso, erro), o texto de .ds-campo-com-botao__rotulo, aria-invalid do campo e a mensagem. HTML pronto em htmlDoCampoComBotao:",
          )}
        </p>
        <CodeBlock>{htmlDoCampoComBotao({ id: "notify-form", rotulo: "Seu e-mail corporativo", textoDoBotao: "Notificar lançamento", svgDoIcone: SVG_SINO, ajuda: "Prometemos valor e zero spam. Apenas o convite para o primeiro acesso." })}</CodeBlock>
      </div>
    </SectionBlock>
  );
}
