import React from "react";
import { ArrowUpDown } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { FolhaDeOpcoes } from "../../ui/folha-de-opcoes";
import { Button } from "../../ui/button";

/* Folha de opções: a documentação (igual nos dois DS; no DS FindLook, o en de t() repete o português). */
export function SecaoFolhaDeOpcoes() {
  const { t } = useI18n();
  const opcoes = [
    { id: "nome", titulo: t("Name (A to Z)", "Nome (A a Z)") },
    { id: "valor", titulo: t("Amount (highest first)", "Valor (maior primeiro)") },
    { id: "recente", titulo: t("Added (newest first)", "Cadastro (mais recente)"), descricao: t("The newest records come first.", "Os registros novos vêm primeiro.") },
  ];
  const [aberta, setAberta] = React.useState(false);
  const [escolhida, setEscolhida] = React.useState("nome");
  return (
    <SectionBlock
      id="folha-de-opcoes"
      titulo={t("Options sheet", "Folha de opções")}
      quando={t(
        "A single choice on phones, in a sheet that rises from the bottom: the title at the top, the options in 56 px rows and the current one marked with a tick. Tapping an option chooses it and closes the sheet; the dimmed background, the X, Esc and dragging down close it without choosing. It is the Sort button of the table on phones.",
        "Uma escolha única no celular, numa folha que sobe da base: o título no alto, as opções em linhas de 56 px e a atual marcada com o visto. Tocar numa opção escolhe e fecha a folha; o fundo escurecido, o X, a tecla Esc e arrastar para baixo fecham sem escolher. É o botão Ordenar da tabela no celular.",
      )}
      arquivo="ui/folha-de-opcoes.tsx"
      nomes={["FolhaDeOpcoes"]}
      api={`<FolhaDeOpcoes
  moldura="tela"            /* "tela": a folha da tela inteira (arrasta para fechar); "contida" (padrão): dentro de uma moldura */
  titulo="Ordenar por"
  opcoes={[{ id: "nome", titulo: "Nome (A a Z)" }, { id: "valor", titulo: "Valor (maior primeiro)" }]}
  selecionada={ordem}       /* a opção atual, marcada com o visto */
  aberta={aberta} onFechar={() => setAberta(false)}
  onEscolher={(o) => { setOrdem(o.id); setAberta(false); }}
/>`}
      faca={[
        t("Use it for one choice among a few options on phones (sort, period, view).", "Use para uma escolha entre poucas opções no celular (ordem, período, visualização)."),
        t("Mark the current option and close the sheet as soon as one is chosen.", "Marque a opção atual e feche a folha assim que uma for escolhida."),
      ]}
      naoFaca={[
        t("Use it for several choices at once: use checkboxes in a side panel.", "Usar para várias escolhas ao mesmo tempo: use caixas de seleção num painel lateral."),
        t("Use it on wide screens where a menu fits: use the DropdownMenu there.", "Usar em telas largas, onde cabe um menu: lá, use o DropdownMenu."),
      ]}
    >
      <ShowcaseCard rotulo={t("Try it", "Experimente")}>
        <div className="flex flex-wrap items-center gap-4" data-demo-folha>
          <Button variant="outline" onClick={() => setAberta(true)} aria-haspopup="dialog"><ArrowUpDown aria-hidden /> {t("Sort", "Ordenar")}</Button>
          <p className="m-0 text-body-sm text-muted-foreground">{t("Current:", "Atual:")} <strong className="text-foreground">{opcoes.find((o) => o.id === escolhida)?.titulo}</strong></p>
        </div>
        <FolhaDeOpcoes
          moldura="tela"
          titulo={t("Sort by", "Ordenar por")}
          opcoes={opcoes}
          selecionada={escolhida}
          aberta={aberta}
          onFechar={() => setAberta(false)}
          onEscolher={(o) => { setEscolhida(o.id); setAberta(false); }}
          textos={{ fechar: t("Close", "Fechar"), atual: t("current", "atual") }}
        />
      </ShowcaseCard>
      <ul className="m-0 list-none space-y-1 p-0 text-body-sm text-muted-foreground">
        <li>• {t("States: closed, open, current option marked, option pressed (grey background), focus by keyboard (inset ring).", "Estados: fechada, aberta, opção atual marcada, opção tocada (fundo cinza), foco pelo teclado (anel por dentro).")}</li>
        <li>• {t("Accessibility: a dialog with a name (the title); focus stays inside while it is open and returns to the button that opened it; the current option is read as current; Esc closes. Reduced motion: it appears without sliding.", "Acessibilidade: uma janela com nome (o título); o foco fica dentro enquanto está aberta e volta ao botão que a abriu; a opção atual é lida como atual; Esc fecha. Com menos movimento, aparece sem deslizar.")}</li>
      </ul>
    </SectionBlock>
  );
}
