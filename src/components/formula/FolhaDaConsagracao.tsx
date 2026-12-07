import { FORMULA_DA_CONSAGRACAO as F } from "@/content/formula";
import { Logo } from "@/components/marca/Logo";
import { TextoDaFormula } from "./TextoDaFormula";

/**
 * A carta da consagração em folha A4, para imprimir e assinar.
 *
 * Segue a carta que o santuário usa: a moldura, a marca no alto, o texto
 * corrido, as duas assinaturas — do consagrado e do pároco — e a linha do
 * lugar e da data. A data é a da festa escolhida.
 *
 * Só aparece na impressão, dentro de NaImpressao. Não há arquivo para
 * baixar; o caminho é a impressora.
 */
export function FolhaDaConsagracao({
  nome,
  data,
}: {
  nome: string;
  /** "8 de dezembro de 2026". */
  data: string;
}) {
  const linhaDoNome = nome.trim() ? (
    <span className="font-semibold"> {nome.trim()}</span>
  ) : (
    <span className="inline-block w-[62mm] border-b border-[#1d140c] align-baseline" />
  );

  return (
    <div>
      <div
        className="relative flex h-[268mm] flex-col overflow-hidden border-[3px] border-double border-[#b89a5e] px-[10mm] py-[7mm]
          font-[family-name:var(--font-livro)] text-[10pt] leading-[1.36] text-[#1d140c]"
      >
        {/* Os cantos, como uma iluminura discreta. */}
        {["top-1 left-1", "top-1 right-1", "bottom-1 left-1", "bottom-1 right-1"].map(
          (pos) => (
            <span
              key={pos}
              aria-hidden
              className={`absolute ${pos} size-[5mm] rotate-45 border border-[#b89a5e]`}
            />
          ),
        )}

        <header className="flex items-center gap-[6mm]">
          <Logo tamanho={46} className="shrink-0 text-[#8a6b2e]" />
          <h1 className="flex-1 text-center text-[12.5pt] leading-snug font-bold tracking-[0.02em] uppercase">
            {F.titulo}
          </h1>
          <span className="w-[46px] shrink-0" aria-hidden />
        </header>

        <div className="mt-[4mm] space-y-[1.2mm] text-justify hyphens-auto">
          <TextoDaFormula nome={linhaDoNome} />
        </div>

        <footer className="mt-auto pt-[9mm]">
          <div className="flex justify-between gap-[14mm] text-center text-[9.5pt]">
            <div className="flex-1">
              <div className="border-b border-[#1d140c]" />
              <p className="mt-1">Consagrado</p>
            </div>
            <div className="flex-1">
              <div className="border-b border-[#1d140c]" />
              <p className="mt-1">Pároco</p>
            </div>
          </div>
          <p className="mt-[7mm] text-center text-[10pt]">
            <span className="inline-block w-[85mm] border-b border-[#1d140c] align-baseline" />
            , {data}
          </p>
        </footer>
      </div>
    </div>
  );
}
