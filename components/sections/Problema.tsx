"use client";

import { motion } from "framer-motion";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Problema() {
  return (
    <section id="problema" className="relative py-24 md:py-40 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(244,196,48,0.08), transparent 65%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="section-num mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-gold/60" />
          01 — O inimigo
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-bone text-balance leading-[1.05] max-w-4xl"
          style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)", fontWeight: 500 }}
        >
          O que mais custa caro não é o concorrente.{" "}
          <span className="gradient-text-brand italic">É a espera.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl text-bone/90 leading-relaxed"
          style={{ fontSize: "clamp(1.1rem, 1.6vw, 1.35rem)" }}
        >
          Sistema que trava. Fornecedor que enrola. Reunião pra marcar reunião.
          A lentidão drena mais empresa brasileira do que crise econômica — e
          quase ninguém coloca isso na conta.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-mute leading-relaxed"
          style={{ fontSize: "clamp(1.1rem, 1.6vw, 1.35rem)" }}
        >
          Carga que espera é margem que evapora. Processo sem andamento é prazo
          perdido. A conta da demora chega — só que disfarçada de
          “normalidade”.
        </motion.p>

        <div className="mt-24">
          <SectionDivider />
        </div>
      </div>
    </section>
  );
}
