import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { Logo } from "@/components/marca/Logo";
import { LeituraProtegida } from "@/components/formula/LeituraProtegida";
import { TextoDaFormula } from "@/components/formula/TextoDaFormula";
import { FORMULA_DA_CONSAGRACAO as F } from "@/content/formula";
import { jornadaAtual } from "@/lib/jornada/repositorio";
import { porExtenso } from "@/lib/agenda/dataSimples";

export const metadata: Metadata = {
  title: "Copiar a carta à mão",
  robots: { index: false, follow: false },
};

/**
 * A carta para ser copiada à mão.
 *
 * Página só dela, sem pórtico nem menu: a pessoa está com o papel e a
 * caneta na mesa, e a tela serve apenas de original. O texto não se
 * seleciona nem se copia (ver LeituraProtegida), e não se imprime.
 */
export default async function TranscreverCarta() {
  const jornada = await jornadaAtual();
  if (!jornada) redirect("/calendario");

  return (
    <div data-sala="pedra" className="min-h-dvh bg-[var(--fundo)]">
      <main className="mx-auto max-w-[68ch] px-6 py-14 sm:px-10">
        <Link
          href="/grande-dia/formula"
          className="text-sm text-[var(--texto-suave)] underline decoration-[color-mix(in_oklab,var(--realce)_40%,transparent)]
            underline-offset-[6px] transition-colors hover:text-[var(--realce)]"
        >
          Voltar
        </Link>

        <LeituraProtegida>
          <article className="superficie-pergaminho mt-8 px-7 py-12 sm:px-14">
            <header className="text-center">
              <Logo tamanho={52} titulo="" className="mx-auto text-[#8a6b2e]" />
              <h1 className="mt-6 font-[family-name:var(--font-livro)] text-[clamp(1.25rem,1rem+1vw,1.6rem)] leading-snug font-bold text-[#2a1d12] uppercase">
                {F.titulo}
              </h1>
            </header>

            <div className="mt-10 space-y-6 font-[family-name:var(--font-livro)] text-[clamp(1.2rem,1.05rem+0.6vw,1.45rem)] leading-[1.95] text-[#2a1d12]">
              <TextoDaFormula
                nome={
                  <span className="mx-1 inline-block min-w-[9em] border-b border-[#2a1d12] text-center text-[0.8em] text-[#8a6f52] italic">
                    seu nome
                  </span>
                }
              />
            </div>

            <footer className="mt-14 border-t border-[#c9b48a] pt-8 text-[1.05rem] leading-relaxed text-[#4a3524]">
              <p>Ao terminar de copiar, deixe no fim da folha:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>uma linha para a sua assinatura, com a palavra “Consagrado”;</li>
                <li>uma linha para a assinatura do padre, com a palavra “Pároco”;</li>
                <li>
                  o lugar e a data: “__________, {porExtenso(jornada.consagracao)}”.
                </li>
              </ul>
            </footer>
          </article>
        </LeituraProtegida>
      </main>
    </div>
  );
}
