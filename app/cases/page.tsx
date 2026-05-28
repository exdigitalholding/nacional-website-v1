import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Cases de sucesso",
  description:
    "Operações que saíram da espera. Resultados de clínicas, transportadoras e times jurídicos que aceleraram com a Nacional Software House.",
};

const cases = [
  {
    id: "juridia",
    tag: "Jurídico · JuridIA",
    title: "Escritório que parou de perder prazo",
    summary:
      "Movimentações lidas e classificadas por IA, prazos antecipados e petições no tempo certo — o time saiu do modo bombeiro.",
    metrics: [
      { num: "—", label: "prazos perdidos após implantação" },
      { num: "—", label: "horas/semana economizadas no acompanhamento" },
    ],
  },
  {
    id: "logistica",
    tag: "Logística · TMS Nacional",
    title: "Transportadora que enxergou a própria operação",
    summary:
      "Roteirização inteligente e visibilidade em tempo real: menos carga parada, menos ligação pra saber onde está o caminhão.",
    metrics: [
      { num: "—%", label: "redução de tempo de carga parada" },
      { num: "—%", label: "ganho de eficiência por rota" },
    ],
  },
  {
    id: "health-voice",
    tag: "Saúde · Health Voice",
    title: "Clínica que devolveu tempo ao médico",
    summary:
      "Prontuário por voz: a consulta vira registro estruturado sozinha. O profissional volta a olhar pro paciente, não pra tela.",
    metrics: [
      { num: "—min", label: "economizados por atendimento" },
      { num: "—%", label: "mais consultas no mesmo turno" },
    ],
  },
];

export default function CasesPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* HERO */}
        <section className="relative pt-40 md:pt-52 pb-20 md:pb-28 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-40 left-0 h-[600px] w-[600px] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(0,168,89,0.10), transparent 65%)",
              filter: "blur(90px)",
            }}
          />
          <div className="relative mx-auto max-w-6xl px-6 md:px-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-mute hover:text-gold transition-colors mb-10"
            >
              <ArrowLeft strokeWidth={1.5} className="h-4 w-4" />
              Voltar ao início
            </Link>

            <div className="brand-bars mb-7 w-24">
              <span />
              <span />
            </div>

            <h1
              className="font-display text-bone text-balance leading-[1]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", fontWeight: 500 }}
            >
              Operações que saíram da{" "}
              <span className="gradient-text-brand italic">espera</span>.
            </h1>

            <p className="mt-8 max-w-2xl text-bone/90 leading-relaxed text-[18px] md:text-[20px]">
              Resultado não se promete em apresentação. Se mostra em operação.
              Estes são os tipos de virada que entregamos.
            </p>
          </div>
        </section>

        {/* CASES */}
        <section className="relative pb-24 md:pb-40">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="space-y-6">
              {cases.map((c) => (
                <article
                  key={c.id}
                  id={c.id}
                  className="scroll-mt-28 glass rounded-2xl border border-[var(--border-glass)] p-8 md:p-12 grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-8 md:gap-12 items-center"
                >
                  <div>
                    <div className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-gold mb-4">
                      {c.tag}
                    </div>
                    <h3
                      className="font-display text-bone mb-4"
                      style={{ fontSize: "1.9rem", fontWeight: 500 }}
                    >
                      {c.title}
                    </h3>
                    <p className="text-mute leading-relaxed text-[16px]">
                      {c.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {c.metrics.map((m, i) => (
                      <div key={i}>
                        <div
                          className="gradient-text-brand font-display leading-none"
                          style={{ fontSize: "2.75rem", fontWeight: 600 }}
                        >
                          {m.num}
                        </div>
                        <div className="text-mute text-[13.5px] mt-2 leading-snug">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* editorial note — remover ao preencher dados reais */}
            <p className="mt-10 font-mono text-[12px] leading-relaxed tracking-[0.04em] text-mute border border-dashed border-[var(--border-glass)] rounded-xl p-5">
              ⚠ Substitua os “—” pelos números reais de cada projeto (e, se
              possível, nome ou segmento do cliente + uma frase de depoimento).
              Cases com métricas concretas e prova social convertem muito mais.
            </p>

            <div className="mt-14">
              <a
                href="mailto:contato@nacionalsoftware.com.br?subject=Quero%20um%20resultado%20desses"
                className="btn-brand"
              >
                Quero um resultado desses
                <ArrowUpRight strokeWidth={2.25} className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
