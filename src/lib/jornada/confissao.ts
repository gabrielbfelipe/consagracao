import { TOTAL_DIAS } from "./etapas";

/**
 * Os últimos dias antes da consagração, em que se pede a confissão.
 *
 * Montfort manda que a consagração se faça depois de confessar e comungar
 * (§ 231). Dez dias dão tempo de achar horário na paróquia — muitas só
 * atendem em dias certos da semana — sem deixar para a véspera, quando a
 * fila do confessionário costuma ser a das festas.
 */
export const DIAS_DE_CONFISSAO = 10;

/**
 * Se o dia pede a confissão.
 *
 * Vale o que estiver mais perto: o dia da preparação (24 a 33) ou o
 * calendário. Quem está atrasado no caminho pode estar no dia 18 da leitura
 * a uma semana da festa — e a confissão é pela festa, não pela leitura.
 */
export function pedeConfissao(dia: number, faltamNoCalendario: number): boolean {
  return (
    dia > TOTAL_DIAS - DIAS_DE_CONFISSAO ||
    (faltamNoCalendario > 0 && faltamNoCalendario <= DIAS_DE_CONFISSAO)
  );
}
