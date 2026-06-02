"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { team, type Member } from "@/content/sections";
import SennaHelmet from "@/components/ui/SennaHelmet";

export default function Time() {
  return (
    <section
      id="time"
      className="relative scroll-mt-20 overflow-hidden py-24 md:py-36"
    >
      {/* atmosfera: grade + halos da marca */}
      <div className="absolute inset-0 bg-grid opacity-[0.10]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[6%] h-[40vh] w-[44vw] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--accent-2) 0%, transparent 70%)",
          opacity: 0.1,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[4%] right-[-12%] h-[42vh] w-[46vw] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: 0.1,
        }}
      />

      <div className="relative z-[1] mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="section-num mb-4 flex items-center gap-4">
          <span className="h-px w-10 bg-gold/60" />
          {team.sectionNum}
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            className="font-display text-bone text-balance leading-[1.05] max-w-2xl"
            style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
          >
            Quem pilota a{" "}
            <span className="gradient-text-brand italic">Nacional </span>.
          </h2>
          <p className="max-w-md text-mute leading-relaxed">{team.subtitle}</p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {team.members.map((m, i) => (
            <MemberCard key={m.slug} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MemberCard({ member, index }: { member: Member; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 200,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), {
    stiffness: 200,
    damping: 18,
  });

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
    setHovered(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1000 }}
    >
      <motion.a
        ref={ref}
        href={`/time/${member.slug}`}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative block cursor-pointer overflow-hidden rounded-2xl glass p-5 transition-colors duration-300"
      >
        {/* borda viva (gradiente da marca) no hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            padding: 1,
            background: `linear-gradient(120deg, ${member.accent}, rgba(255,217,0,0.55))`,
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* cabeçalho: número de "carro" + badge do cargo */}
        <div
          className="relative mb-4 flex items-center justify-between"
          style={{ transform: "translateZ(30px)" }}
        >
          <span
            className="font-display italic leading-none"
            style={{
              fontSize: "3rem",
              fontWeight: 600,
              color: `${member.accent}3d`,
            }}
          >
            {member.number}
          </span>
          <span
            className="rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.2em]"
            style={{
              color: member.accent,
              borderColor: `${member.accent}55`,
              background: `${member.accent}14`,
            }}
          >
            {member.role}
          </span>
        </div>

        {/* retrato */}
        <div
          className="relative mb-5 aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border-glass)]"
          style={{ transform: "translateZ(45px)" }}
        >
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role} da Nacional Software`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <SennaHelmet
            color={member.accent}
            className="absolute -bottom-3 -right-3 h-20 w-20 opacity-90 drop-shadow-lg"
          />
          {hovered && (
            <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/10 blur-md transition-transform duration-700 group-hover:translate-x-[400%]" />
          )}
        </div>

        {/* identidade */}
        <div style={{ transform: "translateZ(20px)" }}>
          <h3
            className="font-display text-bone"
            style={{ fontSize: "1.6rem", fontWeight: 500 }}
          >
            {member.name}
          </h3>
          <p className="mt-1 text-[13px] leading-snug text-mute">
            {member.roleFull}
          </p>

          <p
            className="mt-4 border-l-2 pl-3 text-[14px] italic leading-relaxed text-bone/80"
            style={{ borderColor: member.accent }}
          >
            {member.quote}
          </p>

          <span
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em]"
            style={{ color: member.accent }}
          >
            Ver biografia
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </motion.a>
    </motion.div>
  );
}
