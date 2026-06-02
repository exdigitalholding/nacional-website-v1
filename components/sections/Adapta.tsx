"use client";

/**
 * Adapta — Hub de Inovação.
 *
 * Seção dedicada (antes era a tab "O espaço"/"Adapta" dentro de Contato).
 * Layout em bento grid: o logo GIF do Adapta ancora o card principal, as
 * frentes de solução (Tecnologia, Finanças, Logística + diversas) preenchem
 * a grade, e uma faixa de fotos mostra o espaço real.
 *
 * Paleta local: laranja Adapta como cor primária + tons de verde como
 * secundária, sobre o fundo escuro do site. Tokens em `--adp-*` ficam
 * escopados na própria <section> via style inline.
 */

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  Cpu,
  Wallet,
  Truck,
  Scale,
  Stethoscope,
  Sparkles,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { staggerContainer, easeOutExpo } from "@/lib/motion";
import { adapta } from "@/content/sections";

const ICONS: Record<string, LucideIcon> = {
  tech: Cpu,
  fin: Wallet,
  log: Truck,
  legal: Scale,
  health: Stethoscope,
  more: Sparkles,
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

// posições do mosaico de fotos (1ª em destaque)
const photoSpans = [
  "col-span-2 md:row-span-2",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-2",
];

export default function Adapta() {
  return (
    <section
      id="adapta"
      className="relative overflow-hidden border-t border-[var(--border)] py-28 md:py-40"
      style={
        {
          // paleta local — laranja Adapta + verdes
          "--adp-orange": "#e2682c",
          "--adp-orange-soft": "#f0945c",
          "--adp-green": "#1f9d6b",
          "--adp-green-bright": "var(--accent-green)",
          "--adp-cream": "#f3efe7",
        } as React.CSSProperties
      }
    >
      {/* halos de cor — laranja dominante, verde de apoio */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[12%] top-[-8%] h-[60vh] w-[60vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--adp-orange) 26%, transparent) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[14%] bottom-[-12%] h-[55vh] w-[55vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--adp-green) 22%, transparent) 0%, transparent 70%)",
        }}
      />
      {/* grade sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--adp-orange) 60%, transparent) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <Container>
        {/* cabeçalho */}
        <div className="relative max-w-[52ch]">
          <Reveal>
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]"
              style={{
                borderColor: "color-mix(in srgb, var(--adp-orange) 45%, transparent)",
                color: "var(--adp-orange-soft)",
                background: "color-mix(in srgb, var(--adp-orange) 12%, transparent)",
              }}
            >
              <BadgeCheck size={13} />
              {adapta.badge}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <Eyebrow>{adapta.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[var(--bone)]">
              Dentro do Adapta, um{" "}
              <span
                className="italic"
                style={{
                  background:
                    "linear-gradient(100deg, var(--adp-orange-soft) 0%, var(--adp-orange) 45%, var(--adp-green-bright) 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                hub de inovação
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
              {adapta.lead}
            </p>
          </Reveal>
        </div>

        {/* bento grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {/* card principal — logo GIF */}
          <motion.div
            variants={cardIn}
            className="group relative flex flex-col overflow-hidden rounded-3xl border p-6 sm:col-span-2 sm:row-span-2"
            style={{
              borderColor: "color-mix(in srgb, var(--adp-orange) 30%, transparent)",
              background:
                "linear-gradient(155deg, color-mix(in srgb, var(--adp-orange) 14%, var(--bg)) 0%, var(--bg) 60%)",
            }}
          >
            {/* tile cream com o logo animado */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl p-8"
              style={{ background: "var(--adp-cream)" }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(120% 120% at 50% 0%, color-mix(in srgb, var(--adp-orange) 18%, transparent), transparent 60%)",
                }}
              />
              <Image
                src={adapta.logo.src}
                alt={adapta.logo.alt}
                width={500}
                height={634}
                unoptimized
                priority
                draggable={false}
                className="relative h-auto w-[clamp(150px,42%,230px)] select-none transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-[var(--bone)]">
                  Adapta
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Hub de inovação • soluções específicas por setor
                </p>
              </div>
              <span
                className="h-px w-12 shrink-0"
                style={{
                  background:
                    "linear-gradient(90deg, var(--adp-orange), var(--adp-green-bright))",
                }}
              />
            </div>
          </motion.div>

          {/* cards de frentes de solução */}
          {adapta.solutions.map((s) => {
            const Icon = ICONS[s.icon] ?? Sparkles;
            const isMore = s.key === "more";
            return (
              <motion.div
                key={s.key}
                variants={cardIn}
                className="group relative flex flex-col gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1"
                style={{ cursor: "default" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = isMore
                    ? "color-mix(in srgb, var(--adp-green) 55%, transparent)"
                    : "color-mix(in srgb, var(--adp-orange) 55%, transparent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300"
                  style={{
                    background: isMore
                      ? "color-mix(in srgb, var(--adp-green) 16%, transparent)"
                      : "color-mix(in srgb, var(--adp-orange) 16%, transparent)",
                    color: isMore ? "var(--adp-green-bright)" : "var(--adp-orange-soft)",
                  }}
                >
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <p className="font-display text-lg font-semibold tracking-tight text-[var(--bone)]">
                  {s.label}
                </p>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{s.text}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* faixa de stats */}
        <Reveal delay={0.1} className="mt-10">
          <div className="grid grid-cols-3 divide-x divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {adapta.stats.map((st) => (
              <div key={st.label} className="px-4 py-6 text-center sm:px-8">
                <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  <span style={{ color: "var(--adp-orange-soft)" }}>{st.value}</span>
                  {st.suffix && (
                    <span className="ml-1 text-base text-[var(--muted)]">{st.suffix}</span>
                  )}
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest text-[var(--muted)] sm:text-sm">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* o espaço — mosaico de fotos */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--bone)] md:text-3xl">
              {adapta.space.title}
            </h3>
          </Reveal>
          <motion.div
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:auto-rows-[210px]"
          >
            {adapta.space.photos.map((photo, i) => {
              const isAdapta = photo.label === "Adapta";
              return (
                <motion.figure
                  key={photo.src}
                  variants={cardIn}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 md:aspect-auto ${photoSpans[i] ?? "col-span-1"}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, color-mix(in srgb, var(--ink) 88%, transparent), transparent 55%)",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(120% 120% at 50% 120%, color-mix(in srgb, ${
                        isAdapta ? "var(--adp-green)" : "var(--adp-orange)"
                      } 28%, transparent), transparent 60%)`,
                    }}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4">
                    <span
                      className="h-px w-6 transition-all duration-300 group-hover:w-10"
                      style={{
                        background: isAdapta
                          ? "var(--adp-green-bright)"
                          : "var(--adp-orange)",
                      }}
                    />
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--fg)]">
                      {photo.label}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
