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
Vós sois, ó Jesus, o Cristo, meu Pai santo, meu Deus misericordioso, meu Rei infinitamente grande; sois meu bom pastor, meu único mestre, meu auxílio cheio de bondade, meu pão vivo, meu sacerdote eterno, meu guia para a pátria, minha verdadeira luz, minha santa doçura, meu reto caminho, sapiência minha preclara, minha pura simplicidade, minha paz e concórdia; sois, enfim, toda a minha salvaguarda, minha herança preciosa, minha eterna salvação...

Ó Jesus Cristo, amável Senhor, por que, em toda a minha vida, amei, por que desejei outra coisa senão vós?

Onde estava eu quando não pensava em vós? Ah! que, pelo menos, a partir deste momento meu coração só deseje a vós e por vós se abrase, Senhor Jesus!

Desejos de minha alma, correi, que já bastante tardastes; apressai-vos para o fim a que aspirais; procurai em verdade aquele procurais. Ó Jesus anátema seja quem não vos ama.

Aquele que não vos ama seja repleto de amarguras. Ó doce Jesus, sede o amor, as delícias, a admiração de todo coração dignamente consagrado à vossa glória. Deus de meu coração e minha partilha, Jesus Cristo, que em vós meu coração desfaleça, e sede vós mesmo a minha vida. Acenda-se em minha alma a brasa ardente de vosso amor e se converta num incêndio todo divino, a arder para sempre no altar de meu coração; que inflame o âmago de minha alma; para que no dia de minha morte eu apareça diante de vós inteiramente consumido em vosso amor...

Amém.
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
