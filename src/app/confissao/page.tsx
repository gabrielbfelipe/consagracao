import type { Metadata } from "next";
import { PorticoDaSala } from "@/components/navegacao/PorticoDaSala";
import { Rodape } from "@/components/vitrine/Rodape";
import { Passagem } from "@/components/atmosphere/Passagem";
import { Logo } from "@/components/marca/Logo";
import { ExameDeConsciencia } from "@/components/confissao/ExameDeConsciencia";
import {
  ANTES_DE_COMECAR,
  ATO_DE_CONTRICAO,
  COMO_SE_CONFESSAR,
  DEPOIS_DA_CONFISSAO,
  ORACAO_ANTES_DO_EXAME,
} from "@/content/confissao";
import { cartao } from "@/lib/seo/cartao";

const DESCRICAO =
  "Exame de consciência completo, pelos mandamentos, para marcar e imprimir a sua lista antes da confissão. Nada do que você marca é enviado ou guardado.";

export const metadata: Metadata = {
  title: "Exame de consciência para a confissão",
  description: DESCRICAO,
  keywords: [
    "exame de consciência",
    "confissão",
    "como se confessar",
    "ato de contrição",
    "consagração a Nossa Senhora",
  ],
  ...cartao({
    titulo: "Exame de consciência para a confissão",
    descricao: DESCRICAO,
    caminho: "/confissao",
  }),
};

/**
 * A preparação para a confissão.
 *
 * Montfort pede, no § 231, que a consagração seja feita depois de uma boa
 * confissão. Esta página existe para que ninguém chegue ao confessionário
 * de mãos vazias: o exame para marcar, a folha para levar, e o rito
 * explicado para quem não se confessa há muito tempo.
 *
 * Sala sem publicidade: é a lista de pecados de alguém. Ver
 * content/anuncios.ts.
 */
export default function Confissao() {
  return (
    <Passagem>
      <div className="min-h-dvh">
        <PorticoDaSala />

        <main data-sala="pedra" className="bg-[var(--fundo)]">
          <div className="mx-auto max-w-[70ch] px-6 py-20 sm:px-10">
            <header className="text-center">
              <Logo tamanho={56} className="mx-auto text-[var(--realce)]" />
              <p className="mt-6 font-[family-name:var(--font-livro)] tracking-[0.24em] text-[var(--realce)] uppercase">
                Sacramento da Reconciliação
              </p>
              <h1 className="mt-4 font-[family-name:var(--font-livro)] text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] leading-[1.08] text-balance text-[var(--texto)]">
                Exame de consciência
              </h1>
              <div
                aria-hidden
                className="mx-auto mt-8 h-px w-24 bg-[linear-gradient(to_right,transparent,var(--realce),transparent)]"
              />
              <p className="voz-livro mx-auto mt-8 text-[var(--texto-suave)]">
                A consagração se faz depois de uma boa confissão. Marque abaixo
                o que reconhecer em si, imprima a sua lista e leve-a ao
                confessionário.
              </p>
            </header>

            <section className="mt-16">
              <h2 className="font-[family-name:var(--font-livro)] text-[1.6rem] text-[var(--texto)]">
                Antes de começar
              </h2>
              <div className="voz-livro mt-5 text-[var(--texto-suave)]">
                {ANTES_DE_COMECAR.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <blockquote className="mt-8 border-l-2 border-[var(--realce)] pl-6 font-[family-name:var(--font-livro)] text-[1.15rem] leading-[1.8] text-[var(--texto)] italic">
                {ORACAO_ANTES_DO_EXAME}
              </blockquote>
            </section>

            <section className="mt-16">
              <h2 className="mb-6 font-[family-name:var(--font-livro)] text-[1.6rem] text-[var(--texto)]">
                O exame
              </h2>
              <ExameDeConsciencia />
            </section>

            <section className="mt-20">
              <h2 className="font-[family-name:var(--font-livro)] text-[1.6rem] text-[var(--texto)]">
                Como se confessar
              </h2>
              <ol className="mt-6 space-y-6">
                {COMO_SE_CONFESSAR.map((p, i) => (
                  <li key={i} className="flex gap-4">
                    <span
                      aria-hidden
                      className="font-[family-name:var(--font-livro)] text-[1.3rem] text-[var(--realce)] tabular-nums"
                    >
                      {i + 1}.
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-livro)] text-[1.25rem] text-[var(--texto)]">
                        {p.passo}
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--texto-suave)]">
                        {p.detalhe}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-16">
              <h2 className="font-[family-name:var(--font-livro)] text-[1.6rem] text-[var(--texto)]">
                Ato de contrição
              </h2>
              <p className="mt-5 font-[family-name:var(--font-livro)] text-[1.2rem] leading-[1.85] text-[var(--texto)]">
                {ATO_DE_CONTRICAO}
              </p>
              <p className="mt-10 text-center text-sm text-[color-mix(in_oklab,var(--texto)_55%,transparent)] italic">
                {DEPOIS_DA_CONFISSAO}
              </p>
            </section>
          </div>
        </main>

        <div className="print:hidden">
          <Rodape />
        </div>
      </div>
    </Passagem>
  );
}
