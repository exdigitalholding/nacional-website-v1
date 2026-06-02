type SennaHelmetProps = {
  className?: string;
  color?: string; // casco
  stripe?: string; // faixa
};

/**
 * Capacete de corrida minimalista — referência discreta à pintura
 * verde/amarela do Ayrton Senna. Motivo decorativo reutilizado na
 * seção do time e nas páginas de biografia.
 */
export default function SennaHelmet({
  className,
  color = "#00e676",
  stripe = "#ffd900",
}: SennaHelmetProps) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <g transform="translate(100 108)">
        {/* casco — silhueta limpa */}
        <path
          d="M-76 -8 C-76 -80 -42 -110 2 -110 C48 -110 82 -78 82 -16 C82 30 66 62 30 76 L-30 76 C-62 62 -76 30 -76 -8 Z"
          fill={color}
        />
        {/* visor — uma única abertura */}
        <path
          d="M-64 -20 C-58 -46 -28 -60 8 -60 C46 -60 72 -44 74 -22 C75 -8 60 4 30 5 L-44 5 C-60 0 -67 -8 -64 -20 Z"
          fill="#05140c"
        />
        {/* faixa única no topo */}
        <path
          d="M-58 -28 C-50 -52 -20 -66 8 -66 C40 -66 66 -50 70 -28"
          fill="none"
          stroke={stripe}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
