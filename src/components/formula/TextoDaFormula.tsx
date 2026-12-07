import { Fragment } from "react";
import { FORMULA_DA_CONSAGRACAO as F } from "@/content/formula";

/**
 * Os parágrafos da fórmula, com o que o original destaca.
 *
 * A abertura vai em negrito e os atos da vontade — renuncio, dou-me,
 * escolho-Vos, entrego-Vos — em itálico, como na carta impressa. `{nome}`
 * vira o que `nome` disser: uma linha para escrever, ou o nome já escrito.
 */
export function TextoDaFormula({
  nome,
  classeParagrafo = "",
}: {
  nome: React.ReactNode;
  classeParagrafo?: string;
}) {
  return (
    <>
      {F.paragrafos.map((p, i) => (
        <p key={i} className={classeParagrafo}>
          {destacar(p, nome)}
        </p>
      ))}
    </>
  );
}

function destacar(paragrafo: string, nome: React.ReactNode): React.ReactNode[] {
  // Partes em ordem: abertura, nome, e os trechos em itálico.
  const marcas = [F.abertura, "{nome}", ...F.destaques];
  const padrao = new RegExp(`(${marcas.map(escapar).join("|")})`);

  return paragrafo.split(padrao).map((parte, i) => {
    if (parte === F.abertura) return <strong key={i}>{parte}</strong>;
    if (parte === "{nome}") return <Fragment key={i}>{nome}</Fragment>;
    if ((F.destaques as readonly string[]).includes(parte)) {
      return <em key={i}>{parte}</em>;
    }
    return <Fragment key={i}>{parte}</Fragment>;
  });
}

/** Escapa o que a expressão regular leria como comando. */
function escapar(texto: string): string {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
