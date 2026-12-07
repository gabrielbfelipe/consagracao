import Link from "next/link";
import { Logo } from "@/components/marca/Logo";

/**
 * O lembrete da confissão, nos dez dias que antecedem a consagração.
 *
 * Fica acima do dia, e não dentro de um passo: é a única coisa da
 * preparação que depende de outra pessoa — um sacerdote, um horário de
 * paróquia — e por isso precisa ser vista cedo, não depois da meditação.
 */
export function AvisoDeConfissao({ faltam }: { faltam: number }) {
  const quando =
    faltam === 1
      ? "A consagração é amanhã"
      : faltam > 1
        ? `Faltam ${faltam} dias para a consagração`
        : "A consagração se aproxima";

  return (
    <aside
      role="note"
      className="superficie-pergaminho mx-auto flex max-w-[64ch] gap-5 px-6 py-6 sm:px-8"
    >
      <Logo tamanho={30} titulo="" className="mt-1 shrink-0 text-[#8a6b2e]" />
      <div>
        <p className="font-[family-name:var(--font-livro)] text-sm tracking-[0.18em] text-[#6b4f2e] uppercase">
          {quando}
        </p>
        <p className="mt-2 font-[family-name:var(--font-livro)] text-[1.2rem] leading-snug text-[#2a1d12]">
          Procure a sua paróquia e faça a sua confissão.
        </p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-[#4a3524]">
          A confissão é exigência para a consagração: São Luís Maria pede que
          ela se faça depois de confessar e comungar (§ 231). Veja os horários
          de atendimento da paróquia e não deixe para a véspera.
        </p>
        <Link
          href="/confissao"
          className="mt-4 inline-block font-[family-name:var(--font-livro)] text-[#7a5a32] underline
            decoration-[color-mix(in_oklab,#7a5a32_45%,transparent)] underline-offset-[6px] transition-opacity hover:opacity-75"
        >
          Fazer o exame de consciência
        </Link>
      </div>
    </aside>
  );
}
