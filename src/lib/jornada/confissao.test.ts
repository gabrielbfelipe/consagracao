import { describe, expect, it } from "vitest";
import { DIAS_DE_CONFISSAO, pedeConfissao } from "./confissao";
import { TOTAL_DIAS } from "./etapas";

describe("pedeConfissao", () => {
  it("os dez últimos dias da preparação pedem a confissão, e só eles", () => {
    const dias = Array.from({ length: TOTAL_DIAS }, (_, i) => i + 1).filter(
      (d) => pedeConfissao(d, 99),
    );
    expect(dias).toEqual([24, 25, 26, 27, 28, 29, 30, 31, 32, 33]);
    expect(dias).toHaveLength(DIAS_DE_CONFISSAO);
  });

  it("quem está atrasado na leitura também é avisado, pelo calendário", () => {
    expect(pedeConfissao(18, 7)).toBe(true);
    expect(pedeConfissao(18, 11)).toBe(false);
  });

  it("no dia da festa e depois dela não há mais aviso pelo calendário", () => {
    expect(pedeConfissao(10, 0)).toBe(false);
    expect(pedeConfissao(10, -3)).toBe(false);
  });
});
