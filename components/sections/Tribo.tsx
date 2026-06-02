"use client";

import { motion } from "framer-motion";
import SectionDivider from "@/components/ui/SectionDivider";

const items = [
  "Executivo que cansou de sistema caindo no pior momento.",
  "Empresário que decide e quer ver acontecer — não em seis meses, agora.",
  "Operação que sabe quanto custa cada hora parada.",
];

export default function Tribo() {
  return (
    <section id="tribo" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="section-num mb-4 flex items-center gap-4">
          <span className="h-px w-10 bg-gold/60" />
          05 — Pra quem é
        </div>

        <h2
          className="font-display text-bone text-balance leading-[1.05] max-w-3xl"
          style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
        >
          Feito pra quem não aguenta mais{" "}
          <span className="gradient-text-brand italic">esperar</span>.
        </h2>

        <ul className="mt-14 max-w-3xl">
          {items.map((t, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-start gap-4 border-t border-white/8 py-6 last:border-b text-bone text-[18px] md:text-[20px]"
            >
              <span className="font-mono text-gold mt-1 shrink-0">→</span>
              <span>{t}</span>
            </motion.li>
          ))}
        </ul>

        <p
          className="mt-12 font-display text-bone text-balance max-w-2xl leading-snug"
          style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.9rem)", fontWeight: 400 }}
        >
          Se você lê{" "}
          <span className="italic text-gold">“amanhã eu vejo isso”</span> e
          sente um nó no estômago... seja bem vindo você é da casa.
        </p>

        <div className="mt-20">
          <SectionDivider />
        </div>
      </div>
    </section>
  );
}
