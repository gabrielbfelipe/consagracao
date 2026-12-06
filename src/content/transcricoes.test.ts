import { describe, expect, it } from "vitest";
import { lerMisterios, paragrafos } from "./transcricoes";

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

describe("lerMisterios", () => {
  const colado = `
MISTÉRIOS GOZOSOS

I

Nós vos oferecemos a primeira,
quebrada em duas linhas. Assim seja.

Pai-nosso, dez Ave-Marias, Glória-ao-Pai.

Graças ao mistério primeiro, descei. Assim
seja.

II

Nós vos oferecemos a segunda.

Pai-nosso, dez Ave-Marias, Glória-ao-Pai.
`;

  it("lê cada mistério pelo seu número, juntando as linhas quebradas", () => {
    const lidos = lerMisterios(colado);
    expect(lidos.get("I")).toEqual({
      oferecimento: "Nós vos oferecemos a primeira, quebrada em duas linhas. Assim seja.",
      graca: "Graças ao mistério primeiro, descei. Assim seja.",
    });
  });

  it("não aceita um mistério a que falta o fim, nem confunde título com número", () => {
    const lidos = lerMisterios(colado);
    expect(lidos.has("II")).toBe(false);
    expect([...lidos.keys()]).toEqual(["I"]);
  });

  it("vazio, não lê nada", () => {
    expect(lerMisterios("\n\n").size).toBe(0);
  });
});
