"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import RollingNumber from "@/components/motion/RollingNumber";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { stats, partners } from "@/content/sections";

/** Ícone da Apple App Store. */
function AppleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.536c-.026-2.66 2.17-3.935 2.27-3.997-1.236-1.81-3.16-2.057-3.843-2.085-1.636-.166-3.193.964-4.022.964-.828 0-2.106-.94-3.466-.914-1.783.026-3.428 1.037-4.346 2.635-1.854 3.213-.474 7.964 1.33 10.57.88 1.276 1.93 2.71 3.31 2.658 1.328-.053 1.829-.858 3.434-.858 1.605 0 2.056.858 3.46.832 1.428-.026 2.336-1.303 3.21-2.585 1.012-1.484 1.43-2.92 1.456-2.994-.032-.014-2.794-1.072-2.82-4.255zM14.69 4.62c.733-.889 1.228-2.124 1.092-3.354-1.056.043-2.336.703-3.094 1.59-.68.787-1.275 2.044-1.115 3.25 1.178.09 2.383-.599 3.117-1.486z" />
    </svg>
  );
}

/** Ícone colorido do Google Play. */
function GooglePlayIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.6 1.3C3.4 1.5 3.3 1.9 3.3 2.4v19.2c0 .5.1.9.3 1.1l.1.1L14.5 12v-.1L3.7 1.2l-.1.1z" fill="#00D2FF" />
      <path d="M18.2 15.6 14.5 12v-.1l3.7-3.6.1.1 4.3 2.4c1.2.7 1.2 1.8 0 2.5l-4.3 2.4-.1-.1z" fill="#FFCE00" />
      <path d="m18.3 15.5-3.8-3.6L3.6 22.7c.4.4 1 .5 1.8.1l12.9-7.3z" fill="#FF3D44" />
      <path d="M18.3 8.4 5.4 1.1C4.6.7 4 .8 3.6 1.2l10.9 10.8 3.8-3.6z" fill="#00F076" />
    </svg>
  );
}

function StoreBadges() {
  const badges = [
    { icon: <AppleIcon />, sub: "Disponível na", main: "App Store" },
    { icon: <GooglePlayIcon />, sub: "Disponível no", main: "Google Play" },
  ];
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {badges.map((b) => (
        <div
          key={b.main}
          className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[var(--fg)] transition-colors duration-200 hover:border-[var(--accent)]"
        >
          {b.icon}
          <span className="flex flex-col leading-tight text-left">
            <span className="font-sans text-[9px] uppercase tracking-wide text-[var(--muted)]">
              {b.sub}
            </span>
            <span className="font-sans text-sm font-semibold">{b.main}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Logomarca do parceiro: PNG exibido direto (sem card).
 * Limites em px definidos (não %) para o navegador respeitar e não cortar no overflow do slider.
 */
function PartnerLogo({ name, src }: { name: string; src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-auto w-auto max-h-[72px] max-w-full select-none object-contain md:max-h-[104px]"
    />
  );
}

/**
 * Carrossel de parceiros: scroll horizontal nativo (arraste no touch) + arraste
 * com o mouse (pointer events) + auto-scroll contínuo que pausa no hover/arraste.
 * Loop infinito: 3 cópias dos itens; o scroll "rebobina" 1/3 sem salto visível.
 */
function PartnersMarquee() {
  const loop = [...partners.items, ...partners.items, ...partners.items];

  const vp = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const paused = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  useEffect(() => {
    const el = vp.current;
    if (!el) return;

    const oneThird = () => el.scrollWidth / 3;
    // começa no terço do meio: dá folga para arrastar nos dois sentidos
    el.scrollLeft = oneThird();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    // Só anima quando o carrossel está visível na tela — evita recalcular
    // layout a cada frame enquanto o usuário rola outras seções.
    let onScreen = true;
    const io = new IntersectionObserver(
      ([entry]) => (onScreen = entry.isIntersecting),
      { rootMargin: "200px" },
    );
    io.observe(el);

    const tick = () => {
      if (onScreen && !dragging.current && !paused.current && !reduce) {
        const one = oneThird();
        el.scrollLeft += 1.4; // velocidade do auto-scroll (maior = mais rápido)
        // rebobina mantendo o conteúdo idêntico → sem salto
        if (el.scrollLeft >= one * 2) el.scrollLeft -= one;
        else if (el.scrollLeft <= 0) el.scrollLeft += one;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // Arraste com o mouse. No touch, o scroll nativo já resolve.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = vp.current;
    if (!el) return;
    dragging.current = true;
    startX.current = e.clientX;
    startScroll.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const el = vp.current;
    if (!el) return;
    el.scrollLeft = startScroll.current - (e.clientX - startX.current);
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    vp.current?.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="relative mt-9">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 md:w-40"
        style={{ background: "linear-gradient(to right, var(--bg), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 md:w-40"
        style={{ background: "linear-gradient(to left, var(--bg), transparent)" }}
      />
      <div
        ref={vp}
        className="no-scrollbar cursor-grab overflow-x-auto select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        <ul className="flex w-max items-center" aria-label="Parceiros e tecnologias">
          {loop.map((p, i) => (
            <li
              key={`${p.name}-${i}`}
              className="flex w-[32vw] shrink-0 items-center justify-center px-3 opacity-90 transition-opacity duration-300 hover:opacity-100 md:w-[22vw] md:px-5"
            >
              <PartnerLogo name={p.name} src={p.src} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function StatsPartners() {
  return (
    <section id="parceiros" className="relative scroll-mt-20 overflow-hidden py-28 md:py-36">
      {/* ── Fundo: blur animado nas cores da marca ── */}
      <div className="absolute inset-0 bg-[var(--bg)]" />
      <div className="absolute inset-0 bg-grid opacity-[0.10]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[8%] h-[42vh] w-[48vw] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: 0.1,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[6%] right-[-12%] h-[44vh] w-[50vw] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--accent-2) 0%, transparent 70%)",
          opacity: 0.1,
        }}
      />

      {/* hairlines em gradiente da marca delimitando a band */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--accent) 35%, var(--accent-2) 65%, transparent)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--accent) 35%, var(--accent-2) 65%, transparent)",
        }}
      />

      <Container className="relative z-[1]">
        {/* ── Números ── */}
        <div className="flex justify-center">
          <Reveal>
            <Eyebrow>{stats.eyebrow}</Eyebrow>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer(0.16, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          className="mx-auto mt-14 grid max-w-[900px] gap-12 sm:grid-cols-2"
        >
          {stats.items.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className={`flex flex-col items-center text-center sm:items-start sm:text-left ${
                i === 1
                  ? "sm:border-l sm:border-[var(--border)] sm:pl-12"
                  : ""
              }`}
            >
              <RollingNumber
                value={s.value}
                prefix={s.prefix}
                className="font-sans text-[clamp(3.25rem,8vw,6rem)] font-extrabold leading-none tracking-[-0.03em] text-[var(--accent)]"
              />
              <p className="mt-5 max-w-[22ch] text-lg leading-snug text-[var(--muted)]">
                {s.label}
              </p>
              {s.stores && <StoreBadges />}
            </motion.div>
          ))}
        </motion.div>
      </Container>

      {/* ── Parceiros · slider minimalista, de fora a fora ── */}
      <div className="relative z-[1] mt-24 border-t border-[var(--border)] pt-12 md:mt-28">
        <Container>
          <div className="flex justify-center">
            <Reveal>
              <Eyebrow>{partners.eyebrow}</Eyebrow>
            </Reveal>
          </div>
        </Container>

        <PartnersMarquee />
      </div>
    </section>
  );
}
