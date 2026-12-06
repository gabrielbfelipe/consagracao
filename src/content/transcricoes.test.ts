import { describe, expect, it } from "vitest";
import { paragrafos } from "./transcricoes";

describe("paragrafos", () => {
  it("separa pelas linhas em branco e junta as quebras de dentro", () => {
    expect(paragrafos("\n\nUm,\ndois.\n\n  Três.  \r\n\r\nQuatro\n\n")).toEqual(
      ["Um, dois.", "Três.", "Quatro"],
    );
  });

  it("um texto vazio não dá parágrafo nenhum", () => {
    expect(paragrafos("\n\n")).toEqual([]);
  });
});
