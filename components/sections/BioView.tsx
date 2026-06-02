"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  Quote,
  Flag,
  Trophy,
  Target,
  Zap,
  Gauge,
  ArrowUpRight,
} from "lucide-react";
import { type Member } from "@/content/sections";
import SennaHelmet from "@/components/ui/SennaHelmet";
import SectionDivider from "@/components/ui/SectionDivider";

const PRINCIPLE_ICONS = [Target, Zap, Gauge];
const GREEN = "#00e676";
const GOLD = "#ffd900";

export default function BioView({ member }: { member: Member }) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  // tilt 3D no retrato
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 16,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 150,
    damping: 16,
  });
  function tilt(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-36 md:pt-44 pb-20 md:pb-28"
      >
        <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-[0.10]" />
          <div
            className="absolute -top-40 left-0 h-[620px] w-[620px] rounded-full opacity-50"
            style={{
              background: `radial-gradient(circle, ${member.accent}1f, transparent 65%)`,
            }}
          />
          <div
            className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-40"
            style={{
              background: "radial-gradient(circle, rgba(255,217,0,0.10), transparent 65%)",
            }}
          />
        </motion.div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2">
          <div>
            <Link
              href="/#time"
              className="mb-9 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors hover:text-gold"
            >
              <ArrowLeft strokeWidth={1.5} className="h-4 w-4" />
              Voltar ao time
            </Link>

            <div className="brand-bars mb-7 w-24">
              <span />
              <span />
            </div>

            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
              <Trophy className="h-4 w-4" />
              {member.role} · {member.number} · Nacional Software
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-bone text-balance leading-[1]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", fontWeight: 500 }}
            >
              {member.name}
            </motion.h1>

            <p className="mt-5 max-w-md text-mute leading-relaxed text-[16px]">
              {member.roleFull}
            </p>

            <p
              className="mt-6 max-w-md font-display italic leading-snug"
              style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.8rem)", fontWeight: 400, color: GOLD }}
            >
              {member.bio.tagline}
            </p>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
              {member.bio.facts.map((f) => (
                <div key={f.label} className="glass rounded-xl p-3">
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-mute">
                    {f.label}
                  </div>
                  <div className="mt-1 text-[13px] font-semibold" style={{ color: member.accent }}>
                    {f.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* retrato 3D */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-sm"
            style={{ perspective: 1000 }}
          >
            <motion.div
              onMouseMove={tilt}
              onMouseLeave={reset}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-[var(--border-glass)] shadow-2xl"
            >
              <Image
                src={member.image}
                alt={`${member.name} — ${member.role}`}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 90vw, 400px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(360px circle at 50% 8%, ${member.accent}1f, transparent 70%)`,
                }}
              />
              <SennaHelmet
                color={member.accent}
                className="absolute -bottom-4 -right-4 h-28 w-28 opacity-90"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== FRASE SENNA ===== */}
      <section className="relative overflow-hidden border-y border-[var(--border)] bg-bg-elevated py-20">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${GREEN} 35%, ${GOLD} 65%, transparent)` }}
        />
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center md:px-10">
          <SennaHelmet className="mb-6 h-16 w-16" color={GREEN} stripe={GOLD} />
          <Quote className="mb-4 h-7 w-7" style={{ color: GOLD }} />
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-bone text-balance leading-[1.12]"
            style={{ fontSize: "clamp(1.7rem, 3.4vw, 3rem)", fontWeight: 500 }}
          >
            “{member.bio.sennaQuote}”
          </motion.blockquote>
          <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em]">
            <span style={{ color: GREEN }}>Ayrton</span>
            <span style={{ color: GOLD }}>Senna</span>
          </div>
          <p className="mt-4 max-w-xl text-mute leading-relaxed">{member.bio.sennaContext}</p>
        </div>
      </section>

      {/* ===== TRAJETÓRIA ===== */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <div className="section-num mb-8 flex items-center gap-4">
            <Flag className="h-5 w-5" style={{ color: member.accent }} />
            A trajetória
          </div>
          <div className="space-y-6">
            {member.bio.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-bone/80 leading-relaxed text-[17px] md:text-[18px]"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRINCÍPIOS ===== */}
      <section className="relative border-t border-[var(--border)] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="section-num mb-12 flex items-center gap-4">
            <Target className="h-5 w-5 text-gold" />
            Os princípios na pista
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {member.bio.principles.map((pr, i) => {
              const Icon = PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length];
              return (
                <motion.div
                  key={pr.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative overflow-hidden rounded-2xl glass p-6"
                >
                  <div
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border"
                    style={{
                      color: member.accent,
                      borderColor: `${member.accent}44`,
                      background: `${member.accent}14`,
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-bone" style={{ fontSize: "1.35rem", fontWeight: 500 }}>
                    {pr.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{pr.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative border-t border-[var(--border)] bg-bg-elevated py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <SennaHelmet className="mx-auto mb-7 h-14 w-14" color={GOLD} stripe={GREEN} />
          <h2
            className="font-display text-bone text-balance leading-[1.05]"
            style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", fontWeight: 500 }}
          >
            Bora colocar essa mentalidade pra{" "}
            <span className="gradient-text-brand italic">rodar</span> no seu negócio?
          </h2>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/#contato" className="btn-brand">
              Agendar diagnóstico
              <ArrowUpRight strokeWidth={2.25} className="h-5 w-5" />
            </Link>
            <Link
              href="/#time"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-bone transition-colors hover:border-gold hover:text-gold"
            >
              Conhecer o time
            </Link>
          </div>
          <div className="mt-14">
            <SectionDivider />
          </div>
        </div>
      </section>
    </>
  );
}
