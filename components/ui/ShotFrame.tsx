import Image from "next/image";

/**
 * Screenshot dentro de uma "janela" de app, com chrome de barra de título,
 * brilho de borda e leve elevação no hover (CSS puro — sem JS).
 * `accent` tinge o halo e o ponto da barra.
 */
export default function ShotFrame({
  src,
  alt,
  title,
  accent = "var(--accent)",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  title?: string;
  accent?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`group relative ${className}`}>
      {/* halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[32px] opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
        style={{ background: `radial-gradient(60% 60% at 50% 30%, ${accent}33, transparent 70%)` }}
      />
      <div className="relative overflow-hidden rounded-2xl border border-bone/15 bg-[#0b0f16] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        {/* barra de título */}
        <div className="flex items-center gap-2 border-b border-bone/10 bg-black/30 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
          {title && (
            <span className="ml-3 truncate font-mono text-[11px] text-bone/55">
              {title}
            </span>
          )}
          <span
            className="ml-auto h-2.5 w-14 rounded-full"
            style={{ background: `${accent}66` }}
            aria-hidden
          />
        </div>
        {/* imagem */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 768px) 92vw, 48vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
