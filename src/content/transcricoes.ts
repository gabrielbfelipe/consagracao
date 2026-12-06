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

/**
 * Os mistérios do rosário pelo método de São Luís Maria, em português.
 *
 * Cole do jeito que está no livro: o número romano sozinho numa linha
 * (I, II, III…), depois o "Nós vos oferecemos…", o "Pai-nosso, dez
 * Ave-Marias, Glória-ao-Pai." e o "Graças ao mistério…", separados por
 * linhas em branco. Os títulos (MISTÉRIOS GOZOSOS etc.) podem ficar: são
 * ignorados. Os mistérios que faltarem continuam mostrados em resumo.
 */
export const MISTERIOS_DO_ROSARIO = `

`;

/** O que o livro diz em cada dezena. */
export type DezenaTranscrita = { oferecimento: string; graca: string };

/** Lê os mistérios colados, pelo número romano de cada um. */
export function lerMisterios(texto: string): Map<string, DezenaTranscrita> {
  const lidos = new Map<string, DezenaTranscrita>();
  let numero: string | null = null;
  let oferecimento = "";

  for (const p of paragrafos(texto)) {
    if (/^[IVXL]+$/.test(p)) {
      numero = p;
      oferecimento = "";
    } else if (numero && p.startsWith("Nós vos oferecemos")) {
      oferecimento = p;
    } else if (numero && oferecimento && p.startsWith("Graças ao mistério")) {
      lidos.set(numero, { oferecimento, graca: p });
      numero = null;
    }
  }
  return lidos;
}

/** Divide um texto colado em parágrafos, pelas linhas em branco. */
export function paragrafos(texto: string): string[] {
  return texto
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim())
    .filter(Boolean);
}
