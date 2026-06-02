"use client";

import { motion } from "framer-motion";
import { Gauge, Rocket, Zap, ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionDivider from "@/components/ui/SectionDivider";

const blocks = [
  {
    icon: Gauge,
    title: "Decide",
    desc: "Sem rodeio, sem comitê pra validar comitê. A decisão sai na reunião — não na próxima.",
  },
  {
    icon: Rocket,
    title: "Executa",
    desc: "Entrega que sai do plano e vira operação. Código em produção, não em apresentação.",
  },
  {
    icon: Zap,
    title: "Acelera",
    desc: "Tecnologia construída aqui, pensada para o ritmo de quem precisa entregar ontem.",
  },
];

export default function Virada() {
  return (
    <section
      id="virada"
      className="relative py-24 md:py-40 bg-bg-elevated overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-3xl">
          <div className="section-num mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-gold/60" />
            02 — A virada
          </div>
          <h2
            className="font-display text-bone text-balance leading-[1.05]"
            style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
          >
            Existe um Brasil que{" "}
            <span className="gradient-text-brand italic">Corre </span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blocks.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassCard glow className="h-full !p-8">
                  <Icon
                    strokeWidth={1.25}
                    className="h-8 w-8 text-green group-hover:text-gold transition-colors duration-300 mb-10"
                  />
                  <h3
                    className="font-display text-bone mb-3"
                    style={{ fontSize: "1.9rem", fontWeight: 500 }}
                  >
                    {b.title}
                  </h3>
                  <p className="text-mute leading-relaxed text-[15px]">
                    {b.desc}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14">
          <a href="#produtos" className="btn-brand">
            Conhecer os produtos
            <ArrowRight strokeWidth={2.25} className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-24">
          <SectionDivider />
        </div>
      </div>
    </section>
  );
}
