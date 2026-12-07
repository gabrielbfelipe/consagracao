"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

/**
 * O que só existe no papel.
 *
 * Os filhos vão direto para o <body>, numa `.folha-impressa`. Na tela ela
 * não aparece; na impressão, é a única coisa que aparece — o resto do
 * <body> sai do fluxo (ver "Impressão" em globals.css). Estar no <body>, e
 * não no meio da página, é o que impede que a altura da tela vire folhas
 * em branco antes da folha de verdade.
 */
export function NaImpressao({ children }: { children: React.ReactNode }) {
  // No servidor não há <body> para onde levar a folha; no navegador, há.
  const noNavegador = useSyncExternalStore(
    nadaMuda,
    () => true,
    () => false,
  );
  if (!noNavegador) return null;

  return createPortal(<div className="folha-impressa">{children}</div>, document.body);
}

/** Nada a observar: só se quer saber se já se está no navegador. */
function nadaMuda() {
  return () => {};
}
