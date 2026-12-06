/**
 * Textos colados à mão, a partir do livro que a pessoa tem em casa.
 *
 * COMO PREENCHER
 * Cole o texto entre as duas crases, do jeito que está no livro. Deixe uma
 * linha em branco entre um parágrafo e outro: cada bloco vira um parágrafo
 * na tela. Não é preciso aspas nem vírgulas.
 *
 * Enquanto um texto estiver vazio, o site mostra o original latino e diz em
 * que parágrafo do Tratado a pessoa encontra a tradução.
 */

/** Oração de Santo Agostinho, em português — Tratado, § 67. */
export const SANTO_AGOSTINHO_PORTUGUES = `

`;

/** Divide um texto colado em parágrafos, pelas linhas em branco. */
export function paragrafos(texto: string): string[] {
  return texto
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim())
    .filter(Boolean);
}
