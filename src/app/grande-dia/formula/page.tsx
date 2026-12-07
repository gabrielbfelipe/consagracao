import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { PorticoDaSala } from "@/components/navegacao/PorticoDaSala";
import { Logo } from "@/components/marca/Logo";
import { ImprimirCarta } from "@/components/formula/ImprimirCarta";
import { jornadaAtual } from "@/lib/jornada/repositorio";
import { porExtenso } from "@/lib/agenda/dataSimples";

export const metadata: Metadata = {
  title: "A carta da consagração",
  robots: { index: false, follow: false },
};

/**
 * A carta da consagração: imprimir, ou copiar à mão.
 *
 * Quem decide é o sacerdote que vai receber a consagração — há os que
 * pedem a carta escrita pelo próprio punho, e os que aceitam impressa. Por
 * isso as duas portas ficam lado a lado, com o mesmo peso.
 */
export default async function CartaDaConsagracao() {
  const jornada = await jornadaAtual();
  if (!jornada) redirect("/calendario");

  return (
    <div data-sala="altar" className="luz-alta min-h-dvh">
      <PorticoDaSala />

      <main className="px-6 pt-10 pb-28 sm:px-10">
        <header className="mx-auto max-w-[62ch] text-center">
          <Logo tamanho={60} className="mx-auto text-[var(--color-ouro-luz)]" />
          <h1 className="mt-8 font-[family-name:var(--font-livro)] text-[clamp(2rem,1.5rem+2.4vw,3.25rem)] leading-tight text-[var(--color-marfim)]">
            A carta da consagração
          </h1>
          <p className="voz-livro mx-auto mt-8 text-[var(--texto-suave)]">
            No dia {porExtenso(jornada.consagracao)}, você lê esta carta diante
            do altar, assina e a entrega ao sacerdote. Pergunte a ele como
            prefere recebê-la: impressa, ou copiada à mão por você.
          </p>
          <div
            aria-hidden
            className="mx-auto mt-10 h-px w-28 bg-[linear-gradient(to_right,transparent,var(--color-ouro-luz),transparent)]"
          />
        </header>

        <div className="mx-auto mt-16 grid max-w-5xl gap-px md:grid-cols-2">
          <section className="superficie-vidro px-8 py-10">
            <p className="font-[family-name:var(--font-livro)] text-sm tracking-[0.18em] text-[var(--color-ouro)] uppercase">
              Se o padre aceita impressa
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-livro)] text-2xl text-[var(--color-marfim)]">
              Imprimir
            </h2>
            <p className="voz-livro mt-4 text-[var(--texto-suave)]">
              A carta sai numa folha A4, com moldura, os espaços para as
              assinaturas do consagrado e do pároco, e a data da sua festa.
            </p>
            <div className="mt-8">
              <ImprimirCarta data={porExtenso(jornada.consagracao)} />
            </div>
          </section>

          <section className="superficie-vidro px-8 py-10">
            <p className="font-[family-name:var(--font-livro)] text-sm tracking-[0.18em] text-[var(--color-ouro)] uppercase">
              Se o padre pede escrita à mão
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-livro)] text-2xl text-[var(--color-marfim)]">
              Copiar à mão
            </h2>
            <p className="voz-livro mt-4 text-[var(--texto-suave)]">
              A carta abre numa página só dela, em letra grande, para você
              copiar com calma numa folha de papel. Separe a folha e uma caneta
              antes de abrir.
            </p>
            <Link
              href="/grande-dia/formula/transcrever"
              className="brilho-borda superficie-vidro mt-8 inline-flex items-center px-10 py-4
                font-[family-name:var(--font-livro)] text-base tracking-[0.24em] uppercase
                text-[var(--color-marfim)] transition-[box-shadow,color] duration-500
                hover:text-[var(--color-ouro-luz)] hover:shadow-[inset_0_0_0_1px_var(--color-ouro)]"
            >
              Abrir para copiar
            </Link>
          </section>
        </div>

        <p className="mx-auto mt-14 max-w-[62ch] text-center">
          <Link
            href="/grande-dia"
            className="text-sm text-[var(--texto-suave)] underline decoration-[color-mix(in_oklab,var(--color-ouro)_35%,transparent)]
              underline-offset-[6px] transition-colors hover:text-[var(--color-pergaminho)]"
          >
            Voltar ao guia do Grande Dia
          </Link>
        </p>
      </main>
    </div>
  );
}
