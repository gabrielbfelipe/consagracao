"use client";

import { useState } from "react";
import { IconeImpressora } from "@/components/marca/IconeImpressora";
import { NaImpressao } from "@/components/marca/NaImpressao";
import { FolhaDaConsagracao } from "./FolhaDaConsagracao";

/**
 * O caminho da impressora.
 *
 * Não há botão de baixar: o pedido foi que a carta fosse impressa, e não
 * guardada como arquivo. O botão abre a impressão do navegador com a folha
 * já montada. (O próprio diálogo do sistema ainda oferece "salvar como
 * PDF" — isso é do navegador, e nenhuma página consegue tirar.)
 *
 * O nome é opcional e não é guardado: quem preferir escreve à caneta, na
 * linha que fica em branco.
 */
export function ImprimirCarta({ data }: { data: string }) {
  const [nome, setNome] = useState("");

  return (
    <div>
      <label className="block">
        <span className="text-sm text-[var(--texto-suave)]">
          Seu nome completo, para sair impresso (opcional)
        </span>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          maxLength={80}
          autoComplete="name"
          placeholder="Deixe em branco para escrever à mão"
          className="mt-2 block w-full border-b border-[color-mix(in_oklab,var(--color-ouro)_50%,transparent)] bg-transparent
            py-2 font-[family-name:var(--font-livro)] text-xl text-[var(--color-marfim)]
            placeholder:text-[color-mix(in_oklab,var(--color-marfim)_40%,transparent)] focus:outline-none"
        />
      </label>

      <button
        type="button"
        onClick={() => window.print()}
        className="brilho-borda superficie-vidro mt-8 inline-flex items-center gap-4 px-10 py-4
          font-[family-name:var(--font-livro)] text-base tracking-[0.24em] uppercase
          text-[var(--color-marfim)] transition-[box-shadow,color] duration-500
          hover:text-[var(--color-ouro-luz)] hover:shadow-[inset_0_0_0_1px_var(--color-ouro)]"
      >
        <IconeImpressora className="size-6" />
        Imprimir a carta
      </button>

      <NaImpressao>
        <FolhaDaConsagracao nome={nome} data={data} />
      </NaImpressao>
    </div>
  );
}
