"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contato" className="relative py-24 md:py-40 overflow-hidden">
      {/* big ambient glow behind block */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[900px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,196,48,0.25), rgba(0,168,89,0.08) 50%, transparent 70%)",
          filter: "blur(100px)",
          opacity: 0.6,
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong relative rounded-[24px] md:rounded-[28px] p-8 sm:p-10 md:p-20 text-center overflow-hidden"
          style={{
            boxShadow:
              "0 40px 120px -30px rgba(244, 196, 48, 0.30), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          <div
            aria-hidden
            className="absolute -inset-px rounded-[28px] pointer-events-none"
            style={{
              padding: 1,
              background:
                "linear-gradient(135deg, rgba(244,196,48,0.5), rgba(0,168,89,0.25) 60%, transparent 80%)",
              WebkitMask:
                "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />

          <div className="section-num mb-6">06 — Próximo Passo</div>

          <h2
            className="font-display text-bone text-balance mx-auto leading-[1.05] max-w-3xl"
            style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)", fontWeight: 500 }}
          >
            Software pra quem anda.{" "}
            <span className="gradient-text-brand italic">
              Chega de esperar pelo sistema.
            </span>
          </h2>

          <p className="mt-8 text-mute max-w-xl mx-auto leading-relaxed">
            Conte o problema. Respondemos em 24h úteis com escopo, prazo e quem
            da equipe vai operar com você.
          </p>

          <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="mailto:contato@nacionalsoftware.com.br?subject=Quero%20acelerar"
                className="btn-brand"
              >
                Quero acelerar
                <ArrowUpRight strokeWidth={2.25} className="h-5 w-5" />
              </a>
              <a
                href="mailto:contato@nacionalsoftware.com.br?subject=Agendar%20conversa"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] px-7 py-4 font-medium text-bone hover:border-gold hover:text-gold transition-colors"
              >
                Agendar conversa
              </a>
            </div>
            <div className="font-mono text-[11px] tracking-[0.28em] uppercase text-mute flex items-center gap-3">
              <span className="block h-px w-8 bg-gold/60" />
              Respondemos em até 24h úteis
              <span className="block h-px w-8 bg-green/60" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
