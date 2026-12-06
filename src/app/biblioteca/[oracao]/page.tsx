import Link from "next/link";
import { PorticoDaSala } from "@/components/navegacao/PorticoDaSala";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ORACOES, oracaoPorId } from "@/content/oracoes";
import { TextoDaOracao } from "@/components/oracao/TextoDaOracao";
import { Rodape } from "@/components/vitrine/Rodape";
import { Passagem } from "@/components/atmosphere/Passagem";
import { DadosEstruturados } from "@/components/seo/DadosEstruturados";
import { grafoDeMigalhas } from "@/lib/seo/dadosEstruturados";
import { cartao } from "@/lib/seo/cartao";

export function generateStaticParams() {
  return ORACOES.map((o) => ({ oracao: o.id }));
}

type Props = { params: Promise<{ oracao: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { oracao } = await params;
  const o = oracaoPorId(oracao);
  if (!o) return {};

  const caminho = `/biblioteca/${o.id}`;
  return {
    title: o.nome,
    description: o.proposito,
    keywords: [o.nome, "oração", "consagração a Nossa Senhora"],
    ...cartao({
      titulo: o.nome,
      descricao: o.proposito,
      caminho,
      tipo: "article",
    }),
  };
}

export default async function PaginaDaOracao({ params }: Props) {
  const { oracao } = await params;
  const o = oracaoPorId(oracao);
  if (!o) notFound();

  // A ladainha é bilíngue em duas colunas, como no devocionário; o hino
  // cabe na medida estreita de sempre.
  const largura = o.ladainha ? "max-w-[76rem]" : "max-w-[62ch]";

  return (
    <Passagem>
      <div className="min-h-dvh">
        <DadosEstruturados
          dados={grafoDeMigalhas([
            { nome: "Biblioteca", caminho: "/biblioteca" },
            { nome: o.nome, caminho: `/biblioteca/${o.id}` },
          ])}
        />

        <PorticoDaSala />

        {/* Uma oração se reza sobre papel claro, não no escuro. */}
        <main data-sala="pedra" className="bg-[var(--fundo)]">
          <div className={`mx-auto ${largura} px-6 py-20 sm:px-10`}>
            <Link
              href="/biblioteca"
              className="text-sm text-[var(--texto-suave)] underline
                decoration-[color-mix(in_oklab,var(--realce)_40%,transparent)] underline-offset-[6px]
                transition-colors hover:text-[var(--realce)]"
            >
              Biblioteca
            </Link>

            <header className="mt-12 text-center">
              {o.origem && (
                <p className="font-[family-name:var(--font-livro)] text-[var(--realce)] italic">
                  {o.origem}
                </p>
              )}

              <h1 className="mt-3 font-[family-name:var(--font-livro)] text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] leading-[1.08] text-balance text-[var(--texto)] uppercase">
                {o.nome}
              </h1>

              <div
                aria-hidden
                className="mx-auto mt-8 h-px w-24 bg-[linear-gradient(to_right,transparent,var(--realce),transparent)]"
              />

              <p className="voz-livro mx-auto mt-8 max-w-[62ch] text-[var(--texto-suave)]">
                {o.proposito}
              </p>
            </header>

            <TextoDaOracao oracao={o} />

            <p className="mx-auto mt-14 max-w-[62ch] border-t border-[color-mix(in_oklab,var(--realce)_25%,transparent)] pt-7 text-sm leading-relaxed text-[color-mix(in_oklab,var(--texto)_55%,transparent)]">
              {o.procedencia}
              {!o.revisada && " Esta tradução ainda não passou por revisão."}
            </p>
          </div>
        </main>

        <Rodape />
      </div>
    </Passagem>
  );
}
