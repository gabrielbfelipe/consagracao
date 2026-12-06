import type {
  BlocoDeLadainha,
  Fecho,
  Oracao,
  Rosario,
} from "@/content/oracoes";

/**
 * O corpo de uma oração, como o devocionário o traz: as estrofes ou as
 * invocações, o fecho e, recolhido, o latim.
 *
 * Vive fora da página da biblioteca porque o passo "Reze" de cada dia mostra
 * os mesmos textos sem tirar a pessoa do dia. As cores vêm das variáveis da
 * sala (--texto, --realce), de modo que o mesmo texto se lê no papel claro
 * da biblioteca e no escuro da capela.
 */
export function TextoDaOracao({ oracao: o }: { oracao: Oracao }) {
  return (
    <>
      {/* O texto para rezar: centrado, largo de entrelinha, sem ruído. */}
      {o.portugues && (
        <div className="mx-auto mt-16 max-w-[62ch] text-center">
          {o.portugues.map((estrofe, i) => (
            <p
              key={i}
              className={`font-[family-name:var(--font-livro)] text-[clamp(1.2rem,1.05rem+0.6vw,1.45rem)] leading-[1.9] whitespace-pre-line text-[var(--texto)] ${
                i > 0 ? "mt-9" : ""
              }`}
            >
              {estrofe}
            </p>
          ))}
        </div>
      )}

      {o.ladainha && <Ladainha blocos={o.ladainha} />}

      {o.rosario && <MisteriosDoRosario rosario={o.rosario} />}

      {o.ondeEncontrar && (
        <p className="mx-auto mt-12 max-w-[62ch] text-center font-[family-name:var(--font-livro)] text-[1.1rem] leading-[1.8] text-[var(--texto-suave)] italic">
          {o.ondeEncontrar}
        </p>
      )}

      {/* O fecho do hino vai só em português: o latim dele espera
      dentro do recolhido, junto com as estrofes latinas. */}
      {o.fecho && !o.ladainha && <FechoEmPortugues fecho={o.fecho} />}

      {o.fecho && o.ladainha && <FechoBilingue fecho={o.fecho} />}

      {o.latim && (
        <details
          open={!o.portugues && !o.ladainha}
          className="mx-auto mt-16 max-w-[62ch] border-t border-[color-mix(in_oklab,var(--realce)_30%,transparent)] pt-9"
        >
          <summary className="cursor-pointer list-none text-center font-[family-name:var(--font-livro)] text-lg tracking-[0.1em] text-[var(--realce)] uppercase transition-opacity hover:opacity-75">
            Ver o original em latim
          </summary>
          <div className="mt-9 text-center">
            {o.latim.map((estrofe, i) => (
              <p
                key={i}
                className={`font-[family-name:var(--font-livro)] text-[1.05rem] leading-[1.85] whitespace-pre-line text-[color-mix(in_oklab,var(--texto)_68%,transparent)] italic ${
                  i > 0 ? "mt-7" : ""
                }`}
              >
                {estrofe}
              </p>
            ))}

            {o.fecho && <FechoEmLatim fecho={o.fecho} />}
          </div>
        </details>
      )}
    </>
  );
}

/**
 * O ℣ e o ℟ do devocionário.
 *
 * Os caracteres prontos (U+2123 e U+211F) ficam fora do recorte latino que
 * o Google Fonts entrega, de modo que o navegador os pediria a outra fonte
 * — ou mostraria um quadrado vazio. Aqui a letra é a do livro e o traço é
 * desenhado por cima, que é exactamente o que a página impressa mostra.
 */
function Sinal({ letra, leitura }: { letra: "V" | "R"; leitura: string }) {
  return (
    <span className="mr-2 inline-flex shrink-0 items-baseline">
      <span className="sr-only">{leitura}</span>
      <span aria-hidden className="relative inline-block">
        {letra}
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 h-px w-[0.9em] -translate-x-1/2 -translate-y-1/2 -rotate-[62deg] bg-current"
        />
      </span>
      <span aria-hidden>.</span>
    </span>
  );
}

/** As invocações em duas colunas, latim à esquerda, como no livro. */
function Ladainha({ blocos }: { blocos: readonly BlocoDeLadainha[] }) {
  return (
    <div className="mt-16">
      {blocos.map((bloco, b) => (
        <div key={b} className={b > 0 ? "mt-10" : ""}>
          {bloco.invocacoes.map((inv, i) => (
            // Sem espaço entre as linhas da grade: o filete que separa as
            // colunas vive na borda da coluna portuguesa, e só corre
            // inteiro, como no livro, se uma linha encostar na seguinte.
            <div key={i} className="grid gap-x-10 sm:grid-cols-2">
              <p
                className="py-[0.35rem] font-[family-name:var(--font-livro)] text-[1.08rem] leading-[1.6] text-[var(--texto)]
                  sm:order-2 sm:border-l sm:border-[color-mix(in_oklab,var(--realce)_22%,transparent)] sm:pl-10"
              >
                {inv.portugues}
                {bloco.resposta && i === 0 && (
                  <strong className="font-semibold text-[var(--realce)]">
                    {" "}
                    {bloco.resposta.portugues}.
                  </strong>
                )}
              </p>

              {inv.latim && (
                <p className="py-[0.35rem] font-[family-name:var(--font-livro)] text-[0.98rem] leading-[1.6] text-[color-mix(in_oklab,var(--texto)_60%,transparent)] italic sm:order-1">
                  {inv.latim}
                  {bloco.resposta?.latim && i === 0 && (
                    <strong className="font-semibold not-italic text-[color-mix(in_oklab,var(--realce)_80%,transparent)]">
                      {" "}
                      {bloco.resposta.latim}.
                    </strong>
                  )}
                </p>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** O fecho da ladainha, nas mesmas duas colunas das invocações. */
function FechoBilingue({ fecho }: { fecho: Fecho }) {
  const linhas: {
    sinal: "V" | "R";
    leitura: string;
    dito: typeof fecho.versiculo;
  }[] = [
    { sinal: "V", leitura: "Versículo.", dito: fecho.versiculo },
    { sinal: "R", leitura: "Resposta.", dito: fecho.responsorio },
  ];

  return (
    <div className="mt-12 border-t border-[color-mix(in_oklab,var(--realce)_25%,transparent)] pt-10">
      {linhas.map(({ sinal, leitura, dito }) => (
        <div key={sinal} className="grid gap-x-10 sm:grid-cols-2">
          <p className="py-[0.35rem] font-[family-name:var(--font-livro)] text-[1.08rem] leading-[1.6] text-[var(--texto)] sm:order-2 sm:border-l sm:border-[color-mix(in_oklab,var(--realce)_22%,transparent)] sm:pl-10">
            <Sinal letra={sinal} leitura={leitura} />
            {dito.portugues}
          </p>
          {dito.latim && (
            <p className="py-[0.35rem] font-[family-name:var(--font-livro)] text-[0.98rem] leading-[1.6] text-[color-mix(in_oklab,var(--texto)_60%,transparent)] italic sm:order-1">
              <Sinal letra={sinal} leitura={leitura} />
              {dito.latim}
            </p>
          )}
        </div>
      ))}

      <div className="mt-8 grid gap-x-10 sm:grid-cols-2">
        <p className="font-[family-name:var(--font-livro)] text-[1.08rem] leading-[1.75] text-[var(--texto)] sm:order-2 sm:border-l sm:border-[color-mix(in_oklab,var(--realce)_22%,transparent)] sm:pl-10">
          {fecho.oracao.portugues}
        </p>
        {fecho.oracao.latim && (
          <p className="mt-4 font-[family-name:var(--font-livro)] text-[0.98rem] leading-[1.75] text-[color-mix(in_oklab,var(--texto)_60%,transparent)] italic sm:order-1 sm:mt-0">
            {fecho.oracao.latim}
          </p>
        )}
      </div>
    </div>
  );
}

/** O fecho do hino: centrado, sob as estrofes. */
function FechoEmPortugues({ fecho }: { fecho: Fecho }) {
  return (
    <div className="mx-auto mt-12 max-w-[62ch] border-t border-[color-mix(in_oklab,var(--realce)_25%,transparent)] pt-10 text-center">
      <p className="font-[family-name:var(--font-livro)] text-[1.12rem] leading-[1.8] text-[var(--texto)]">
        <Sinal letra="V" leitura="Versículo." />
        {fecho.versiculo.portugues}
      </p>
      <p className="mt-2 font-[family-name:var(--font-livro)] text-[1.12rem] leading-[1.8] text-[var(--texto)]">
        <Sinal letra="R" leitura="Resposta." />
        {fecho.responsorio.portugues}
      </p>
      <p className="mt-8 font-[family-name:var(--font-livro)] text-[1.12rem] leading-[1.8] text-[var(--texto)]">
        {fecho.oracao.portugues}
      </p>
    </div>
  );
}

/** O mesmo fecho em latim, dentro do recolhido. */
function FechoEmLatim({ fecho }: { fecho: Fecho }) {
  if (!fecho.versiculo.latim) return null;

  return (
    <div className="mt-9 border-t border-[color-mix(in_oklab,var(--realce)_18%,transparent)] pt-7">
      <p className="font-[family-name:var(--font-livro)] text-[1.05rem] leading-[1.85] text-[color-mix(in_oklab,var(--texto)_68%,transparent)] italic">
        <Sinal letra="V" leitura="Versículo." />
        {fecho.versiculo.latim}
      </p>
      {fecho.responsorio.latim && (
        <p className="mt-2 font-[family-name:var(--font-livro)] text-[1.05rem] leading-[1.85] text-[color-mix(in_oklab,var(--texto)_68%,transparent)] italic">
          <Sinal letra="R" leitura="Resposta." />
          {fecho.responsorio.latim}
        </p>
      )}
      {fecho.oracao.latim && (
        <p className="mt-7 font-[family-name:var(--font-livro)] text-[1.05rem] leading-[1.85] text-[color-mix(in_oklab,var(--texto)_68%,transparent)] italic">
          {fecho.oracao.latim}
        </p>
      )}
    </div>
  );
}

/** O roteiro do rosário: a abertura, a dezena, e os quinze mistérios. */
function MisteriosDoRosario({ rosario }: { rosario: Rosario }) {
  return (
    <div className="mx-auto mt-16 max-w-[62ch]">
      <div className="text-center">
        {rosario.abertura.map((p, i) => (
          <p
            key={i}
            className={`font-[family-name:var(--font-livro)] text-[1.12rem] leading-[1.8] text-[var(--texto)] ${i > 0 ? "mt-5" : ""}`}
          >
            {p}
          </p>
        ))}
      </div>

      <p className="mt-10 border-y border-[color-mix(in_oklab,var(--realce)_25%,transparent)] py-6 text-center font-[family-name:var(--font-livro)] text-[1.05rem] leading-[1.75] text-[var(--texto-suave)] italic">
        {rosario.dezena}
      </p>

      {rosario.grupos.map((grupo) => (
        <section key={grupo.nome} className="mt-12">
          <h3 className="text-center font-[family-name:var(--font-livro)] text-lg tracking-[0.1em] text-[var(--realce)] uppercase">
            {grupo.nome}
          </h3>
          <ol className="mt-6 space-y-5">
            {grupo.misterios.map((m) => (
              <li key={m.numero} className="flex gap-4">
                <span
                  aria-hidden
                  className="w-10 shrink-0 text-right font-[family-name:var(--font-livro)] text-[var(--realce)]"
                >
                  {m.numero}
                </span>
                {m.oferecimento ? (
                  <div className="font-[family-name:var(--font-livro)] text-[1.08rem] leading-[1.7] text-[var(--texto)]">
                    <p className="sr-only">Mistério {m.numero}</p>
                    <p>{m.oferecimento}</p>
                    <p className="mt-3 text-[var(--texto-suave)] italic">
                      Pai-nosso, dez Ave-Marias, Glória-ao-Pai.
                    </p>
                    <p className="mt-3">{m.graca}</p>
                  </div>
                ) : (
                  <span className="font-[family-name:var(--font-livro)] text-[1.08rem] leading-[1.6] text-[var(--texto)]">
                    <span className="sr-only">Mistério {m.numero}: </span>
                    {m.misterio}
                    <span className="block text-[0.98rem] text-[var(--texto-suave)] italic">
                      Fruto: {m.fruto}
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
