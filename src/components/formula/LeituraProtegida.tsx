"use client";

import { useEffect, useRef } from "react";

/**
 * Uma área de texto que se lê e não se copia.
 *
 * A carta é para ser copiada à mão, palavra por palavra — é parte do gesto.
 * Aqui se impede o que uma página consegue impedir: selecionar, copiar,
 * recortar, arrastar, o menu do botão direito, os atalhos de copiar,
 * selecionar tudo, salvar e imprimir, e o "copiar" do toque longo no
 * celular. A impressão sai com um aviso no lugar do texto.
 *
 * Isto não é cofre: uma captura de tela ou as ferramentas do navegador
 * passam por cima de tudo. É uma porta fechada, não uma fechadura — e é o
 * suficiente para que a cópia à mão seja o caminho natural.
 */
export function LeituraProtegida({ children }: { children: React.ReactNode }) {
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const barrar = (e: Event) => e.preventDefault();
    const atalhos = (e: KeyboardEvent) => {
      const tecla = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["c", "x", "a", "s", "p", "u"].includes(tecla)) {
        e.preventDefault();
      }
    };

    const eventos = ["copy", "cut", "contextmenu", "selectstart", "dragstart"];
    for (const ev of eventos) document.addEventListener(ev, barrar);
    document.addEventListener("keydown", atalhos);

    return () => {
      for (const ev of eventos) document.removeEventListener(ev, barrar);
      document.removeEventListener("keydown", atalhos);
    };
  }, []);

  return (
    <div ref={area} className="so-leitura nao-imprimir">
      {children}
    </div>
  );
}
