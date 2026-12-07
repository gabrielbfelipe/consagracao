"use client";

import { useState } from "react";
import {
  ATO_DE_CONTRICAO,
  DEPOIS_DA_CONFISSAO,
  EXAME,
  type SecaoDoExame,
} from "@/content/confissao";
import { Logo } from "@/components/marca/Logo";
import { IconeImpressora } from "@/components/marca/IconeImpressora";
import { NaImpressao } from "@/components/marca/NaImpressao";

/**
 * O exame de consciência para marcar, e a folha para levar ao confessionário.
 *
 * NADA DISTO SAI DO APARELHO
 * O que se marca vive só no estado desta tela. Não vai ao servidor, não vai
 * ao localStorage, não vai a cookie: é a lista de pecados de alguém, e o
 * único lugar onde ela deve existir além da consciência é o papel que a
 * pessoa leva na mão. Fechou a aba, sumiu — e isso é dito na tela, para que
 * ninguém conte com o contrário.
 *
 * A FOLHA
 * "Imprimir ou salvar em PDF" abre o diálogo de impressão do navegador, que
 * em qualquer sistema oferece as duas saídas. O que sai no papel é a
 * `.folha-impressa`: só os itens marcados, com as anotações, e nada da tela.
 * Ver a seção "Impressão" de globals.css.
 */
export function ExameDeConsciencia() {
  /** id do item → anotação ("3 vezes"). Presente no mapa = marcado. */
  const [marcados, setMarcados] = useState<Map<string, string>>(new Map());
  /** id da seção → o que a pessoa escreveu em "outro". */
  const [outros, setOutros] = useState<Record<string, string>>({});

  function alternar(id: string) {
    setMarcados((atual) => {
      const novo = new Map(atual);
      if (novo.has(id)) novo.delete(id);
      else novo.set(id, "");
      return novo;
    });
  }

  function anotar(id: string, nota: string) {
    setMarcados((atual) => new Map(atual).set(id, nota));
  }

  function limpar() {
    if (!window.confirm("Desmarcar tudo e apagar as anotações?")) return;
    setMarcados(new Map());
    setOutros({});
  }

  const escolhidos = EXAME.map((s) => ({
    secao: s,
    itens: s.itens
      .filter((i) => marcados.has(i.id))
      .map((i) => ({ ...i, nota: marcados.get(i.id)!.trim() })),
    outro: (outros[s.id] ?? "").trim(),
  })).filter((g) => g.itens.length > 0 || g.outro);

  const total = escolhidos.reduce(
    (n, g) => n + g.itens.length + (g.outro ? 1 : 0),
    0,
  );

  return (
    <>
      <div className="space-y-px">
        {EXAME.map((s) => (
          <Secao
            key={s.id}
            secao={s}
            marcados={marcados}
            outro={outros[s.id] ?? ""}
            aoAlternar={alternar}
            aoAnotar={anotar}
            aoEscreverOutro={(v) => setOutros((o) => ({ ...o, [s.id]: v }))}
          />
        ))}
      </div>

      {/* A barra que acompanha a rolagem: quantos, e a saída para o papel. */}
      <div
        className="sticky bottom-0 z-40 -mx-6 mt-10 border-t border-[color-mix(in_oklab,var(--realce)_30%,transparent)]
          bg-[color-mix(in_oklab,var(--fundo)_94%,transparent)] px-6 py-4 backdrop-blur sm:-mx-10 sm:px-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[var(--texto-suave)]" aria-live="polite">
            {total === 0
              ? "Nada marcado ainda."
              : `${total} ${total === 1 ? "item marcado" : "itens marcados"}.`}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {total > 0 && (
              <button
                type="button"
                onClick={limpar}
                className="text-sm text-[var(--texto-suave)] underline underline-offset-[6px] hover:text-[var(--realce)]"
              >
                Limpar
              </button>
            )}
            <button
              type="button"
              disabled={total === 0}
              onClick={() => window.print()}
              className="inline-flex items-center gap-3 px-6 py-3 font-[family-name:var(--font-livro)] text-sm tracking-[0.18em] uppercase
                text-[var(--texto)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--realce)_60%,transparent)]
                transition-[box-shadow,color,opacity] duration-500 hover:text-[var(--realce)] hover:shadow-[inset_0_0_0_1px_var(--realce)]
                disabled:cursor-not-allowed disabled:opacity-45"
            >
              <IconeImpressora />
              Imprimir ou salvar em PDF
            </button>
          </div>
        </div>
        <p className="mt-2 text-xs text-[color-mix(in_oklab,var(--texto)_50%,transparent)]">
          O que você marca fica só neste aparelho e desaparece ao fechar a
          página. Nada é enviado nem guardado.
        </p>
      </div>

      <NaImpressao>
        <FolhaDaConfissao grupos={escolhidos} />
      </NaImpressao>
    </>
  );
}

function Secao({
  secao,
  marcados,
  outro,
  aoAlternar,
  aoAnotar,
  aoEscreverOutro,
}: {
  secao: SecaoDoExame;
  marcados: Map<string, string>;
  outro: string;
  aoAlternar: (id: string) => void;
  aoAnotar: (id: string, nota: string) => void;
  aoEscreverOutro: (v: string) => void;
}) {
  const quantos = secao.itens.filter((i) => marcados.has(i.id)).length;

  const corpo = (
    <div className="px-6 pb-7 sm:px-8">
      <ul className="space-y-1">
        {secao.itens.map((item) => {
          const marcado = marcados.has(item.id);
          return (
            <li key={item.id}>
              <label className="flex cursor-pointer gap-4 py-2.5">
                <input
                  type="checkbox"
                  checked={marcado}
                  onChange={() => aoAlternar(item.id)}
                  className="mt-1.5 size-[1.1rem] shrink-0 cursor-pointer accent-[var(--realce)]"
                />
                <span className="font-[family-name:var(--font-livro)] text-[1.1rem] leading-[1.6] text-[var(--texto)]">
                  {item.texto}
                </span>
              </label>
              {marcado && (
                <input
                  type="text"
                  value={marcados.get(item.id)}
                  onChange={(e) => aoAnotar(item.id, e.target.value)}
                  placeholder="Quantas vezes, ou uma circunstância (opcional)"
                  aria-label={`Anotação para: ${item.texto}`}
                  maxLength={120}
                  className="mb-2 ml-[2.1rem] block w-[calc(100%-2.1rem)] border-b border-[color-mix(in_oklab,var(--realce)_40%,transparent)]
                    bg-transparent py-1.5 text-[0.95rem] text-[var(--texto)] placeholder:text-[color-mix(in_oklab,var(--texto)_45%,transparent)]
                    focus:outline-none"
                />
              )}
            </li>
          );
        })}
      </ul>
      <label className="mt-4 block">
        <span className="text-sm text-[var(--texto-suave)]">
          Outro pecado desta seção (opcional)
        </span>
        <textarea
          value={outro}
          onChange={(e) => aoEscreverOutro(e.target.value)}
          rows={2}
          maxLength={400}
          className="mt-1.5 block w-full resize-y border border-[color-mix(in_oklab,var(--realce)_30%,transparent)] bg-transparent
            px-3 py-2 font-[family-name:var(--font-livro)] text-[1.05rem] text-[var(--texto)] focus:outline-none"
        />
      </label>
    </div>
  );

  const cabeca = (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <span className="font-[family-name:var(--font-livro)] text-[1.45rem] text-[var(--texto)]">
        {secao.titulo}
      </span>
      <span className="text-sm text-[var(--realce)]">
        {quantos > 0 ? `${quantos} marcado${quantos > 1 ? "s" : ""}` : ""}
      </span>
      <span className="basis-full font-[family-name:var(--font-livro)] text-[1.02rem] text-[var(--texto-suave)] italic">
        {secao.resumo}
      </span>
    </div>
  );

  const moldura =
    "border-t border-[color-mix(in_oklab,var(--realce)_25%,transparent)]";

  // As seções de estado de vida dizem respeito só a alguns: vêm fechadas.
  if (secao.opcional) {
    return (
      <details className={`group ${moldura}`}>
        <summary className="cursor-pointer list-none px-6 py-6 sm:px-8">
          {cabeca}
          <span className="mt-2 block text-xs tracking-[0.14em] text-[var(--realce)] uppercase group-open:hidden">
            Abrir, se for o seu caso
          </span>
        </summary>
        {corpo}
      </details>
    );
  }

  return (
    <section className={moldura}>
      <h2 className="px-6 pt-6 pb-3 sm:px-8">{cabeca}</h2>
      {corpo}
    </section>
  );
}

/** O que vai para o papel. Invisível na tela; ver globals.css. */
function FolhaDaConfissao({
  grupos,
}: {
  grupos: {
    secao: SecaoDoExame;
    itens: { id: string; texto: string; nota: string }[];
    outro: string;
  }[];
}) {
  return (
    <div className="font-[family-name:var(--font-livro)]">
      <header className="flex items-center gap-5 border-b border-[#b89a5e] pb-4">
        <Logo tamanho={38} className="text-[#8a6b2e]" />
        <div>
          <p className="text-[9pt] tracking-[0.2em] text-[#8a6b2e] uppercase">
            Consagração a Nossa Senhora
          </p>
          <h1 className="text-[18pt] leading-tight">
            Para a minha confissão
          </h1>
        </div>
      </header>

      {grupos.map((g) => (
        <section key={g.secao.id} className="mt-5 break-inside-avoid">
          <h2 className="text-[11pt] font-semibold tracking-[0.06em] text-[#6b4f2e] uppercase">
            {g.secao.titulo}
          </h2>
          <ul className="mt-1.5 space-y-1">
            {g.itens.map((i) => (
              <li key={i.id} className="flex gap-2.5 text-[11.5pt] leading-snug">
                <span aria-hidden>☐</span>
                <span>
                  {i.texto}
                  {i.nota && <em className="text-[#6b4f2e]"> — {i.nota}</em>}
                </span>
              </li>
            ))}
            {g.outro && (
              <li className="flex gap-2.5 text-[11.5pt] leading-snug">
                <span aria-hidden>☐</span>
                <span className="whitespace-pre-line">{g.outro}</span>
              </li>
            )}
          </ul>
        </section>
      ))}

      <section className="mt-7 break-inside-avoid border-t border-[#d8c6a0] pt-4">
        <h2 className="text-[11pt] font-semibold tracking-[0.06em] text-[#6b4f2e] uppercase">
          Ato de contrição
        </h2>
        <p className="mt-1.5 text-[11pt] leading-relaxed">{ATO_DE_CONTRICAO}</p>
      </section>

      <p className="mt-6 text-center text-[9pt] text-[#6b4f2e] italic">
        {DEPOIS_DA_CONFISSAO}
      </p>
    </div>
  );
}
