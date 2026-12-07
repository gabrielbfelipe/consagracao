import { describe, expect, it } from "vitest";
import { EXAME, TOTAL_DE_ITENS } from "./confissao";
import { FORMULA_DA_CONSAGRACAO as F } from "./formula";

describe("o exame de consciência", () => {
  it("cobre os dez mandamentos, os da Igreja e os pecados capitais", () => {
    const titulos = EXAME.map((s) => s.titulo).join(" | ");
    for (const n of ["1º", "2º", "3º", "4º", "5º", "6º", "7º", "8º", "9º", "10º"]) {
      expect(titulos).toContain(n);
    }
    expect(titulos).toContain("Mandamentos da Igreja");
    expect(titulos).toContain("Pecados capitais");
  });

  it("cada item tem um id único, para que marcar um não marque outro", () => {
    const ids = EXAME.flatMap((s) => s.itens.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(TOTAL_DE_ITENS);
  });
});

describe("a fórmula da consagração", () => {
  it("tem os catorze parágrafos da carta e uma só linha para o nome", () => {
    expect(F.paragrafos).toHaveLength(14);
    expect(F.paragrafos.filter((p) => p.includes("{nome}"))).toHaveLength(1);
  });

  it("os destaques e a abertura existem no texto, para serem marcados", () => {
    expect(F.paragrafos[0].startsWith(F.abertura)).toBe(true);
    for (const d of F.destaques) {
      expect(F.paragrafos.some((p) => p.includes(d)), d).toBe(true);
    }
  });

  it("nenhuma palavra ficou partida pela quebra de linha do PDF", () => {
    expect(F.paragrafos.join(" ")).not.toMatch(/\w- \w/);
  });
});
