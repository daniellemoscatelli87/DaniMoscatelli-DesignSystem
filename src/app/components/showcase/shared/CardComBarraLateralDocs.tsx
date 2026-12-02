import React from "react";
import { Building2, MapPin, Phone } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock } from "./SectionBlock";
import { CardComBarraLateral } from "../../ui/card-com-barra-lateral";
import { DetalhesDaLinha } from "../../ui/tabela-adaptavel";

/* Card com barra lateral: a documentação (igual nos dois DS; no DS FindLook, o en de t() repete o português). */
export function SecaoCardComBarraLateral() {
  const { t } = useI18n();
  const tons = [
    { tom: "marca" as const, rotulo: t("Brand (default)", "Marca (padrão)"), texto: t("The details of an open table row.", "Os detalhes de uma linha aberta da tabela.") },
    { tom: "neutro" as const, rotulo: t("Neutral", "Neutro"), texto: t("A quoted passage or a note.", "Um trecho citado ou uma nota.") },
    { tom: "sucesso" as const, rotulo: t("Success", "Sucesso"), texto: t("Something that went well, with the words that say so.", "Algo que deu certo, com as palavras que dizem isso.") },
    { tom: "aviso" as const, rotulo: t("Warning", "Aviso"), texto: t("Something that needs attention soon.", "Algo que pede atenção em breve.") },
    { tom: "erro" as const, rotulo: t("Error", "Erro"), texto: t("Something that went wrong and how to fix it.", "Algo que deu errado e como resolver.") },
    { tom: "info" as const, rotulo: t("Information", "Informação"), texto: t("Extra context, no action needed.", "Contexto a mais, sem ação.") },
  ];
  return (
    <SectionBlock
      id="card-barra-lateral"
      titulo={t("Card with a side bar", "Card com barra lateral")}
      quando={t(
        "A card that belongs to something else or highlights it: the details of an open table row, a note inside a record, a quoted passage. A 4 px vertical bar in the tone's colour runs down the left side; the corners are rounded only on the right, and the left side is straight so the bar fits the card snugly. The bar is never the only signal: the content says what it is.",
        "Um card que pertence a outra coisa ou a destaca: os detalhes de uma linha aberta da tabela, uma nota dentro de uma ficha, um trecho citado. Uma barra vertical de 4 px na cor do tom desce pelo lado esquerdo; os cantos são arredondados só do lado direito, e o lado esquerdo é reto, para a barra se encaixar justa no card. A barra nunca é o único sinal: o conteúdo diz o que ele é.",
      )}
      arquivo="ui/card-com-barra-lateral.tsx"
      nomes={["CardComBarraLateral"]}
      api={`<CardComBarraLateral tom="marca" className="p-4">
  <DetalhesDaLinha variante="blocos" itens={[{ rotulo: "Cidade", valor: "Recife", icone: <MapPin /> }]} />
</CardComBarraLateral>
/* tom: "marca" (padrão) | "neutro" | "sucesso" | "aviso" | "erro" | "info"; as: o elemento (padrão div). */

/* Aviso com ícone: ícone grande à esquerda, alinhado ao topo do título; título e texto à direita, sem divisória */
<CardComBarraLateral icone={<Building2 />} titulo="Base de dados de exemplo" descricao="1.234 registros vieram de uma fonte pública." />`}
      faca={[
        t("Use it for content that hangs from something above it, like an open row.", "Use para um conteúdo que pende de algo acima dele, como uma linha aberta."),
        t("Write what the card is: the colour of the bar only adds to the words.", "Escreva o que o card é: a cor da barra só soma às palavras."),
        t("For a notice, use the icon option (icone, titulo, descricao): the icon at the size of the title block, no divider.", "Para um aviso, use a opção com ícone (icone, titulo, descricao): o ícone na altura do bloco do título, sem divisória."),
      ]}
      naoFaca={[
        t("Round the left corners or add a border on the left: the bar takes that side.", "Arredondar os cantos da esquerda ou pôr borda à esquerda: a barra ocupa esse lado."),
        t("Use it as a status alert: for that, use the Alert.", "Usar como alerta de estado: para isso, use o Alerta."),
        t("Put a tag and a vertical divider before the title of a notice: the icon already says what it is.", "Pôr etiqueta e divisória vertical antes do título de um aviso: o ícone já diz o que é."),
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2" data-demo-card-barra>
        {tons.map((x) => (
          <CardComBarraLateral key={x.tom} tom={x.tom} className="p-4">
            <p className="m-0 text-body-sm font-semibold text-foreground">{x.rotulo}</p>
            <p className="m-0 mt-1 text-body-sm text-muted-foreground">{x.texto}</p>
          </CardComBarraLateral>
        ))}
      </div>
      <CardComBarraLateral className="p-4">
        <DetalhesDaLinha
          variante="blocos"
          itens={[
            { rotulo: t("City", "Cidade"), valor: "Recife", icone: <MapPin /> },
            { rotulo: t("Phone", "Telefone"), valor: <span className="tabular-nums">(00) 91037-2053</span>, icone: <Phone /> },
          ]}
        />
      </CardComBarraLateral>
      <div className="space-y-2" data-demo-aviso-com-icone>
        <p className="m-0 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Notice with an icon: where the data comes from", "Aviso com ícone: de onde vêm os dados")}</p>
        <CardComBarraLateral
          icone={<Building2 />}
          titulo={t("Example data base", "Base de dados de exemplo")}
          descricao={t("1,234 fictional records came from a public source. The base is updated every month.", "1.234 registros fictícios vieram de uma fonte pública. A base é atualizada todo mês.")}
        />
      </div>
      <ul className="m-0 list-none space-y-1 p-0 text-body-sm text-muted-foreground">
        <li>• {t("Accessibility: the bar is decorative; the tone also shows in the words. Background --card, thin --border on the other three sides.", "Acessibilidade: a barra é decorativa; o tom também aparece nas palavras. Fundo --card, borda fina --border nos outros três lados.")}</li>
        <li>• {t("Icon of a notice that only informs: brand-coloured icon on the stronger grey base (--secondary), so the base shows on the white card.", "Ícone do aviso que só informa: ícone na cor da marca sobre o cinza um tom mais forte (--secondary), para a base aparecer no branco do card.")}</li>
        <li>• {t("States: no hover or click of its own; inside a clickable area, the area takes the hover.", "Estados: sem hover nem clique próprios; dentro de uma área clicável, a área leva o hover.")}</li>
        <li>• {t("Phones (below 640 px): the bar moves to the top of the card, across the whole width; the top side is straight and the rounded corners go to the bottom. The icon of a notice stays beside the title. This applies to standalone cards; in the master table on phones, the opened row details do not use this card: they open in an accordion inside the record itself.", "Celular (abaixo de 640 px): a barra vai para o topo do card, na largura toda; o lado de cima fica reto e os cantos arredondados vão para baixo. O ícone do aviso continua ao lado do título. Vale para os cards soltos; na tabela mestre, no celular, os detalhes da linha aberta não usam este card: abrem numa sanfona dentro do próprio registro.")}</li>
      </ul>
    </SectionBlock>
  );
}
