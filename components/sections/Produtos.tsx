"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Scale, Truck, Stethoscope, ArrowUpRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionDivider from "@/components/ui/SectionDivider";

const products = [
  {
    icon: Scale,
    tag: "Jurídico",
    name: "JuridIA",
    pain: "Advogado parado é processo perdendo prazo.",
    gain: "IA que adianta o que ia atrasar: prazos, movimentações e petições no ritmo certo.",
    href: "/cases#juridia",
    cta: "Ver JuridIA",
  },
  {
    icon: Truck,
    tag: "Logística · TMS",
    name: "TMS Nacional",
    pain: "Carga que espera é margem que evapora.",
    gain: "Roteirização, rastreio e integração com transportadoras — 30 anos de chão de operação virando software.",
    href: "/logistica",
    cta: "Ver Logística",
  },
  {
    icon: Stethoscope,
    tag: "Saúde",
    name: "Health Voice",
    pain: "Tempo do médico digitando é tempo roubado do paciente.",
    gain: "Prontuário por voz: a consulta vira registro estruturado enquanto o profissional só atende.",
    href: "/cases#health-voice",
    cta: "Ver Health Voice",
  },
];

export default function Produtos() {
  return (
    <section id="produtos" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="section-num mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-gold/60" />
            03 — Produtos
          </div>
          <h2
            className="font-display text-bone text-balance leading-[1.05]"
            style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
          >
            Sistemas que tiram a operação{" "}
            <span className="gradient-text-brand italic">da espera</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassCard glow className="h-full !p-8 flex flex-col">
                  <div className="flex items-start justify-between mb-8">
                    <span className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-gold">
                      {p.tag}
                    </span>
                    <Icon
                      strokeWidth={1.25}
                      className="h-7 w-7 text-bone/70 group-hover:text-gold transition-colors duration-300"
                    />
                  </div>

                  <h3
                    className="font-display text-bone mb-4"
                    style={{ fontSize: "1.9rem", fontWeight: 500 }}
                  >
                    {p.name}
                  </h3>

                  <p className="text-bone font-medium text-[15px] mb-2">
                    {p.pain}
                  </p>
                  <p className="text-mute leading-relaxed text-[14.5px] flex-1">
                    {p.gain}
                  </p>

                  <Link
                    href={p.href}
                    className="mt-8 inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.08em] text-green hover:text-gold transition-colors group/link"
                  >
                    {p.cta}
                    <ArrowUpRight
                      strokeWidth={2}
                      className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </Link>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-24">
          <SectionDivider />
        </div>
      </div>
    </section>
  );
}
