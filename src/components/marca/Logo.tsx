import { SITE_NOME } from "@/lib/seo/site";

/**
 * A marca da casa: o arco com a estrela do mar dentro do vão.
 *
 * É o mesmo desenho de public/icone.svg, sem o fundo quadrado, para
 * pousar sobre qualquer sala — e sobre o papel branco da impressão. A cor
 * vem de `currentColor`, de modo que quem usa decide pelo `text-*`.
 */
export function Logo({
  tamanho = 48,
  className = "",
  titulo = SITE_NOME,
}: {
  tamanho?: number;
  className?: string;
  /** Lido pelo leitor de tela. Vazio quando a logo é só ornamento. */
  titulo?: string;
}) {
  return (
    <svg
      viewBox="140 160 232 262"
      width={tamanho}
      height={(tamanho * 262) / 232}
      className={className}
      role={titulo ? "img" : undefined}
      aria-label={titulo || undefined}
      aria-hidden={titulo ? undefined : true}
    >
      <path
        d="M 158 404 L 158 268 A 98 98 0 0 1 354 268 L 354 404"
        fill="none"
        stroke="currentColor"
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path
        d="M 256 232 Q 263 290 306 300 Q 263 310 256 368 Q 249 310 206 300 Q 249 290 256 232 Z"
        fill="currentColor"
      />
    </svg>
  );
}
