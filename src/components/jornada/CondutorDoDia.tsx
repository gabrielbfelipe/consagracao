"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PASSOS,
  TOTAL_PASSOS,
  passoAlcancavel,
  type PassoId,
} from "@/lib/jornada/passos";
import type { Etapa } from "@/lib/jornada/etapas";
import { marcarPassos, salvarTexto } from "@/lib/jornada/acoes";
import { criarFila } from "@/lib/jornada/fila";
import { faixaDeLeitura, tamanhoDaLeitura, type Dia } from "@/content/jornada";
import type { Oracao } from "@/content/oracoes";
import { TextoDaOracao } from "@/components/oracao/TextoDaOracao";

type Props = {
  dia: Dia;
  etapa: Etapa;
  jornadaId: string;
  passosFeitos: PassoId[];
  textos: { reflexao: string; registro: string };
  /** As orações da etapa, que se rezam todas, todos os dias. */
  oracoes: { nome: string; oracao: Oracao }[];
};

/**
 * Conduz a pessoa pelos sete passos do dia, um de cada vez.
 *
 * Cada passo é marcado ao ser deixado para trás, e o que se escreve é
 * guardado sozinho pouco depois de a digitação parar — não há botão de
 * salvar a esquecer no meio de uma oração.
 *
 * AS GRAVAÇÕES VÃO EM FILA, E LEVAM A LISTA INTEIRA
 * Antes, cada passo era mandado ao servidor sem esperar o anterior, e duas
 * gravações simultâneas apagavam uma o passo da outra: um dia percorrido do
 * começo ao fim podia ficar com seis de sete passos e nunca fechar. Agora
 * uma gravação só parte depois da anterior, e cada uma leva todos os passos
 * que a tela sabe feitos — se uma se perder, a seguinte a repõe.
 *
 * "Concluir o dia" espera a gravação chegar antes de sair da tela. Antes era
 * um link que mandava gravar e saía no mesmo instante, e o "Meu caminho"
 * podia abrir antes de o banco saber que o dia tinha acabado.
 */
export function CondutorDoDia({
  dia,
  etapa,
  jornadaId,
  passosFeitos,
  textos,
  oracoes,
}: Props) {
  const router = useRouter();
  const [indice, setIndice] = useState(0);
  const [feitos, setFeitos] = useState<Set<PassoId>>(new Set(passosFeitos));
  const passo = PASSOS[indice];

  const [reflexao, setReflexao] = useState(textos.reflexao);
  const [registro, setRegistro] = useState(textos.registro);

  const [falhou, setFalhou] = useState(false);
  const [concluindo, setConcluindo] = useState(false);

  // Uma fila por tela de dia: as gravações saem uma de cada vez.
  const [enfileirar] = useState(criarFila);

  // A lista mais recente, fora do ciclo de renderização: dois cliques antes
  // de a tela redesenhar não podem partir de uma lista já ultrapassada.
  const feitosAgora = useRef(feitos);

  /** Acrescenta um passo e manda guardar a lista inteira, na fila. */
  function guardar(novo: PassoId) {
    const todos = new Set(feitosAgora.current).add(novo);
    feitosAgora.current = todos;
    setFeitos(todos);
    return enfileirar(() => marcarPassos(jornadaId, dia.numero, [...todos]));
  }

  function irPara(novo: number) {
    if (!passoAlcancavel(novo, indice, feitos)) return;

    const deixado = PASSOS[indice].id;
    if (!feitosAgora.current.has(deixado)) {
      guardar(deixado).then(
        () => setFalhou(false),
        () => setFalhou(true),
      );
    }
    setIndice(novo);
  }

  async function concluir() {
    setConcluindo(true);
    try {
      // Sempre pede ao servidor, mesmo com o "registre" já marcado: é o que
      // repara um dia que ficou aberto por causa do defeito antigo.
      await guardar("registre");
      router.push("/caminho");
    } catch {
      setFalhou(true);
      setConcluindo(false);
    }
  }

  const transicao = { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] as const };

  return (
    <div className="mx-auto w-full max-w-[64ch]">
      <ol className="flex items-center gap-2" aria-label="Passos de hoje">
        {PASSOS.map((p, i) => {
          const alcancavel = passoAlcancavel(i, indice, feitos);
          return (
            <li key={p.id} className="flex-1">
              <button
                type="button"
                onClick={() => irPara(i)}
                disabled={!alcancavel}
                aria-current={i === indice ? "step" : undefined}
                className="group block w-full py-3 disabled:cursor-not-allowed"
              >
                <span className="sr-only">
                  {p.nome}
                  {i === indice ? " (passo atual)" : ""}
                  {feitos.has(p.id) ? " — cumprido" : ""}
                  {!alcancavel ? " — abre depois dos anteriores" : ""}
                </span>
                <span
                  aria-hidden
                  data-estado={
                    i === indice
                      ? "atual"
                      : feitos.has(p.id)
                        ? "feito"
                        : "adiante"
                  }
                  className="block h-px w-full transition-all duration-500 ease-[var(--ease-santuario)]
                  group-hover:h-[2px]
                  data-[estado=adiante]:bg-[color-mix(in_oklab,var(--color-bronze)_45%,transparent)]
                  data-[estado=feito]:bg-[color-mix(in_oklab,var(--color-ouro)_70%,transparent)]
                  data-[estado=atual]:h-[2px] data-[estado=atual]:bg-[var(--color-ouro-luz)]
                  data-[estado=atual]:shadow-[0_0_10px_color-mix(in_oklab,var(--color-ouro-luz)_70%,transparent)]"
                />
              </button>
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait">
        <motion.section
          key={passo.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={transicao}
          className="pt-10"
        >
          <h2 className="font-[family-name:var(--font-livro)] text-[clamp(2rem,1.5rem+2vw,3rem)] leading-tight text-[var(--color-marfim)]">
            {passo.nome}
          </h2>
          <p className="mt-3 font-[family-name:var(--font-livro)] text-lg text-[var(--color-ouro)] italic">
            {passo.instrucao}
          </p>

          <div className="mt-10">
            {passo.id === "prepare" && (
              <div className="voz-livro text-[var(--texto-suave)]">
                <p>{dia.introducao}</p>
                <p>
                  Antes de seguir, fique um momento em silêncio. Sem pedir nada,
                  sem preparar palavra nenhuma. Quando estiver pronto, continue.
                </p>
              </div>
            )}

            {passo.id === "leia" && (
              <div>
                {/* A leitura do dia, que continua exatamente onde a de
                    ontem parou. Ver content/jornada.ts. */}
                <div className="superficie-pergaminho px-7 py-7">
                  <p className="font-[family-name:var(--font-livro)] text-sm tracking-wide text-[#6b4f2e]">
                    No seu exemplar do Tratado da Verdadeira Devoção
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-livro)] text-3xl text-[#2a1d12]">
                    {faixaDeLeitura(dia.leitura)}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4a3524]">
                    {tamanhoDaLeitura(dia.leitura)}{" "}
                    {tamanhoDaLeitura(dia.leitura) === 1
                      ? "parágrafo"
                      : "parágrafos"}
                    . Leia devagar. Quando terminar, volte aqui para a
                    explicação.
                  </p>
                </div>

                <div className="voz-livro mt-9 text-[var(--texto-suave)]">
                  {dia.leitura.comentario.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            )}

            {passo.id === "medite" && (
              <ol className="space-y-px">
                {dia.meditacao.map((q, i) => (
                  <li
                    key={i}
                    className="superficie-madeira px-6 py-6 font-[family-name:var(--font-livro)] text-xl leading-relaxed text-[var(--color-marfim)]"
                  >
                    {q}
                  </li>
                ))}
              </ol>
            )}

            {passo.id === "reze" && (
              <div>
                <p className="voz-livro text-[var(--texto-suave)]">
                  {oracoes.length === 2
                    ? "Estas duas orações"
                    : `Estas ${NUMERAIS[oracoes.length] ?? oracoes.length} orações`}{" "}
                  se rezam todos os dias desta etapa. Abra cada uma, reze-a, e
                  passe à seguinte.
                </p>

                <ol className="mt-8 space-y-px">
                  {oracoes.map(({ nome, oracao }, i) => (
                    <li key={oracao.id}>
                      <details className="group superficie-madeira">
                        <summary className="flex cursor-pointer list-none items-baseline gap-4 px-6 py-5">
                          <span
                            aria-hidden
                            className="font-[family-name:var(--font-livro)] text-[var(--color-ouro)] tabular-nums"
                          >
                            {i + 1}.
                          </span>
                          <span className="flex-1 font-[family-name:var(--font-livro)] text-xl leading-snug text-[var(--color-marfim)]">
                            {nome}
                          </span>
                          <span
                            aria-hidden
                            className="text-sm text-[var(--color-ouro)] transition-transform duration-500 group-open:rotate-45"
                          >
                            +
                          </span>
                        </summary>
                        <div className="px-6 pb-10">
                          <p className="voz-livro text-[var(--texto-suave)]">
                            {oracao.proposito}
                          </p>
                          <TextoDaOracao oracao={oracao} />
                          <Link
                            href={`/biblioteca/${oracao.id}`}
                            className="mt-10 inline-block text-sm text-[var(--color-ouro)] underline
                              decoration-[color-mix(in_oklab,var(--color-ouro)_45%,transparent)] underline-offset-[7px]
                              transition-colors duration-500 hover:text-[var(--color-ouro-luz)]"
                          >
                            Abrir na biblioteca
                          </Link>
                        </div>
                      </details>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {passo.id === "reflita" && (
              <Escrita
                rotulo="O que ficou da leitura de hoje?"
                ajuda="Escreva livremente. Não precisa ter forma, nem conclusão."
                valor={reflexao}
                aoMudar={setReflexao}
                gravar={(v) =>
                  salvarTexto(jornadaId, dia.numero, "reflexao", v)
                }
              />
            )}

            {passo.id === "pratique" && (
              <div className="space-y-px">
                <div className="superficie-madeira px-6 py-6">
                  <p className="text-sm text-[var(--texto-suave)]">
                    Exercício de hoje
                  </p>
                  <p className="voz-livro mt-2 text-[var(--color-marfim)]">
                    {dia.exercicio}
                  </p>
                </div>
                <div className="superficie-madeira px-6 py-6">
                  <p className="text-sm text-[var(--texto-suave)]">
                    Jaculatória — repita ao longo do dia
                  </p>
                  <p className="ouro mt-2 font-[family-name:var(--font-livro)] text-2xl">
                    {dia.jaculatoria}
                  </p>
                </div>
                <div className="superficie-madeira px-6 py-6">
                  <p className="text-sm text-[var(--texto-suave)]">Resolução</p>
                  <p className="voz-livro mt-2 text-[var(--color-marfim)]">
                    {dia.resolucao}
                  </p>
                </div>
              </div>
            )}

            {passo.id === "registre" && (
              <Escrita
                rotulo="O que você quer guardar deste dia?"
                ajuda="Uma frase basta. Este texto vai para o seu diário."
                valor={registro}
                aoMudar={setRegistro}
                gravar={(v) =>
                  salvarTexto(jornadaId, dia.numero, "registro", v)
                }
              />
            )}
          </div>
        </motion.section>
      </AnimatePresence>

      <nav className="mt-14 flex items-center justify-between gap-6">
        {indice > 0 ? (
          <button
            type="button"
            onClick={() => irPara(indice - 1)}
            className="text-sm text-[var(--texto-suave)] underline
              decoration-[color-mix(in_oklab,var(--color-ouro)_35%,transparent)] underline-offset-[6px]
              transition-colors hover:text-[var(--color-pergaminho)]"
          >
            Voltar a {PASSOS[indice - 1].nome.toLowerCase()}
          </button>
        ) : (
          <span />
        )}

        {indice < TOTAL_PASSOS - 1 ? (
          <button
            type="button"
            onClick={() => irPara(indice + 1)}
            className={ESTILO_BOTAO}
          >
            Continuar
          </button>
        ) : (
          <button
            type="button"
            onClick={concluir}
            disabled={concluindo}
            className={`${ESTILO_BOTAO} disabled:cursor-wait disabled:opacity-70`}
          >
            {concluindo ? "Guardando…" : `Concluir o dia ${dia.numero}`}
          </button>
        )}
      </nav>

      {falhou && (
        <p
          role="alert"
          className="mt-6 text-center text-sm text-[var(--color-ouro-luz)]"
        >
          Não consegui guardar o último passo — confira a conexão. Ele será
          guardado de novo no passo seguinte, ou ao concluir o dia.
        </p>
      )}

      <p className="mt-10 text-center text-xs text-[color-mix(in_oklab,var(--color-pergaminho)_40%,transparent)]">
        {etapa.nome} · dia {dia.numero}
      </p>
    </div>
  );
}

const NUMERAIS: Record<number, string> = { 3: "três", 4: "quatro", 5: "cinco" };

const ESTILO_BOTAO = `brilho-borda superficie-vidro inline-flex items-center px-10 py-3.5
  font-[family-name:var(--font-livro)] text-base tracking-[0.26em] indent-[0.26em] uppercase
  text-[var(--color-marfim)] transition-[box-shadow,color] duration-500 ease-[var(--ease-santuario)]
  hover:text-[var(--color-ouro-luz)]
  hover:shadow-[inset_0_0_0_1px_var(--color-ouro),0_0_28px_-10px_color-mix(in_oklab,var(--color-ouro)_70%,transparent)]`;

/** Campo de escrita que se guarda sozinho quando a digitação para. */
function Escrita({
  rotulo,
  ajuda,
  valor,
  aoMudar,
  gravar,
}: {
  rotulo: string;
  ajuda: string;
  valor: string;
  aoMudar: (v: string) => void;
  gravar: (v: string) => Promise<void>;
}) {
  const [estado, setEstado] = useState<"parado" | "gravando" | "guardado">(
    "parado",
  );
  const tempo = useRef<ReturnType<typeof setTimeout> | null>(null);
  // O texto que espera os 900ms para ser gravado, se houver.
  const pendente = useRef<string | null>(null);
  // A gravação é adiada 900ms, e nesse intervalo a prop pode mudar. Guardá-la
  // numa ref deixa `agendar` estável sem que o temporizador dispare a versão
  // velha. A escrita vai num efeito: durante o render o React pode descartar
  // o resultado, e uma ref escrita num render descartado fica errada.
  const gravarRef = useRef(gravar);
  useEffect(() => {
    gravarRef.current = gravar;
  }, [gravar]);

  const agendar = useCallback((texto: string) => {
    if (tempo.current) clearTimeout(tempo.current);
    pendente.current = texto;
    setEstado("gravando");
    tempo.current = setTimeout(async () => {
      pendente.current = null;
      try {
        await gravarRef.current(texto);
        setEstado("guardado");
      } catch {
        setEstado("parado");
      }
    }, 900);
  }, []);

  // Ao sair do passo ou da tela, o que ainda esperava é gravado agora. Antes
  // o temporizador era só cancelado: quem escrevia e clicava "Concluir" em
  // menos de um segundo perdia as últimas palavras do diário.
  useEffect(
    () => () => {
      if (tempo.current) clearTimeout(tempo.current);
      if (pendente.current !== null) {
        void gravarRef.current(pendente.current).catch(() => {});
      }
    },
    [],
  );

  return (
    <label className="block">
      <span className="font-[family-name:var(--font-livro)] text-xl text-[var(--color-marfim)]">
        {rotulo}
      </span>
      <span className="mt-1 block text-sm text-[var(--texto-suave)]">
        {ajuda}
      </span>
      <textarea
        value={valor}
        onChange={(e) => {
          aoMudar(e.target.value);
          agendar(e.target.value);
        }}
        rows={9}
        className="superficie-pergaminho mt-5 block w-full resize-y px-6 py-5
          font-[family-name:var(--font-livro)] text-lg leading-[1.75] text-[#2a1d12]
          placeholder:text-[#8a6f52] focus:outline-none"
        placeholder="…"
      />
      <span
        aria-live="polite"
        className="mt-2 block h-5 text-sm text-[var(--texto-suave)]"
      >
        {estado === "gravando" && "Guardando…"}
        {estado === "guardado" && "Guardado"}
      </span>
    </label>
  );
}
