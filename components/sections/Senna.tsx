"use client";

import { motion } from "framer-motion";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Senna() {
  return (
    <section
      id="manifesto"
      className="relative py-24 md:py-40 bg-bg-elevated overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(0,168,89,0.10), transparent 65%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 md:px-10">
        <div className="section-num mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-gold/60" />
          04 — Por que Senna
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-bone text-balance leading-[1.12]"
          style={{ fontSize: "clamp(1.9rem, 4vw, 3.4rem)", fontWeight: 500 }}
        >
          Tem gente que correu pra mostrar que dava.
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-mute leading-relaxed text-[18px]"
        >
          O que o Senna fez na pista, a gente persegue no software: precisão,
          ritmo e a recusa de aceitar que “o Brasil não consegue”. Não é
          mascote. Não é capacete na parede. É código operacional — a mesma
          obsessão por décimos, aplicada a cada release.
        </motion.p>

        <div className="mt-20">
          <SectionDivider />
        </div>
      </div>
    </section>
  );
}
