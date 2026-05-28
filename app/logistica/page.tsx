import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Route, RadioTower, Activity } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata: Metadata = {
  title: "Logística · 30 anos de chão",
  description:
    "Mais de 30 anos dentro da operação logística brasileira, agora dentro do software. TMS, roteirização e integração construídos por quem viveu o pátio, a doca e o prazo.",
};

const creds = [
  {
    icon: Route,
    title: "Roteirização que respeita a realidade",
    desc: "Janela de entrega, restrição de via, perfil do motorista. Rota que funciona na rua, não só no mapa.",
  },
  {
    icon: RadioTower,
    title: "Integração com transportadoras",
    desc: "Conhecimento de carga, rastreio e status em tempo real, falando a língua de quem move a mercadoria.",
  },
  {
    icon: Activity,
    title: "Visibilidade do pátio à doca",
    desc: "Onde está cada carga, quanto tempo parada e o que ela custa a cada hora de espera.",
  },
];

const timeline = [
  {
    era: "A escola",
    title: "Dentro da operação",
    desc: "Anos vivendo a logística por dentro — onde aprendemos que cada minuto parado tem dono e tem preço.",
  },
  {
    era: "A virada digital",
    title: "Do papel ao sistema",
    desc: "Planilha vira processo, processo vira plataforma. A experiência de pátio começa a virar código.",
  },
  {
    era: "Hoje",
    title: "TMS Nacional",
    desc: "Software de transporte construído com 30 anos de bagagem — rápido de implantar, pensado pra operar no ritmo do Brasil.",
  },
];

const pillars = [
  {
    title: "Planeja",
    desc: "Roteiriza por janela, custo e capacidade. A melhor rota sai antes do caminhão ligar o motor.",
  },
  {
    title: "Rastreia",
    desc: "Status em tempo real, do embarque à entrega. Sem ligar pra saber onde está a carga.",
  },
  {
    title: "Mede",
    desc: "Tempo parado, custo por rota, performance por filial. O que não se mede, evapora calado.",
  },
];

export default function LogisticaPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* HERO */}
        <section className="relative pt-40 md:pt-52 pb-24 md:pb-32 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(244,196,48,0.10), transparent 65%)",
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
              30 anos de chão. Agora dentro do{" "}
              <span className="gradient-text-brand italic">software</span>.
            </h1>

            <p className="mt-8 max-w-2xl text-bone/90 leading-relaxed text-[18px] md:text-[20px]">
              Logística não se aprende em slide. A gente viveu o pátio, a doca, a
              carga parada e o telefone tocando às 23h. Esse repertório virou
              software — feito por quem sabe onde dói.
            </p>
          </div>
        </section>

        {/* BIG NUMBER */}
        <section className="relative bg-bg-elevated py-24 md:py-32 overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 md:px-10 text-center">
            <p
              className="gradient-text-brand font-display leading-[0.8]"
              style={{ fontSize: "clamp(6rem, 22vw, 18rem)", fontWeight: 600 }}
            >
              +30
            </p>
            <p className="font-mono text-[12px] md:text-sm tracking-[0.22em] uppercase text-mute mt-2">
              anos operando logística no Brasil real
            </p>
          </div>
        </section>

        {/* A DIFERENÇA */}
        <section className="relative py-24 md:py-40">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="section-num mb-4 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              A diferença
            </div>
            <h2
              className="font-display text-bone text-balance leading-[1.05] max-w-4xl"
              style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
            >
              Quem nunca perdeu uma carga não sabe{" "}
              <span className="gradient-text-brand italic">
                desenhar o sistema
              </span>
              .
            </h2>
            <p className="mt-8 max-w-2xl text-mute leading-relaxed text-[18px]">
              A maioria dos softwares de logística é escrita por gente que nunca
              pisou num armazém. O nosso não. Cada tela nasce de um problema que
              já custou caro — e por isso resolve de verdade, não no papel.
            </p>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              {creds.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.title}
                    className="glass rounded-2xl p-8 h-full border border-[var(--border-glass)]"
                  >
                    <Icon
                      strokeWidth={1.25}
                      className="h-7 w-7 text-gold mb-8"
                    />
                    <h3
                      className="font-display text-bone mb-3"
                      style={{ fontSize: "1.4rem", fontWeight: 500 }}
                    >
                      {c.title}
                    </h3>
                    <p className="text-mute leading-relaxed text-[15px]">
                      {c.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-24">
              <SectionDivider />
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="relative bg-bg-elevated py-24 md:py-40">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <div className="section-num mb-4 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              A trajetória
            </div>
            <h2
              className="font-display text-bone text-balance leading-[1.05] max-w-3xl"
              style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
            >
              Três décadas encurtando{" "}
              <span className="gradient-text-brand italic">distâncias</span>.
            </h2>

            <div className="mt-16 space-y-px overflow-hidden rounded-2xl border border-[var(--border-glass)]">
              {timeline.map((t) => (
                <div
                  key={t.era}
                  className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:gap-8 bg-bg p-8"
                >
                  <div className="font-mono text-[13px] tracking-[0.1em] text-gold">
                    {t.era}
                  </div>
                  <div>
                    <h3
                      className="font-display text-bone mb-2"
                      style={{ fontSize: "1.5rem", fontWeight: 500 }}
                    >
                      {t.title}
                    </h3>
                    <p className="text-mute leading-relaxed text-[15.5px]">
                      {t.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TMS PILLARS */}
        <section className="relative py-24 md:py-40">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="section-num mb-4 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" />
              O TMS Nacional
            </div>
            <h2
              className="font-display text-bone text-balance leading-[1.05] max-w-3xl"
              style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
            >
              Carga que espera é margem que{" "}
              <span className="gradient-text-brand italic">evapora</span>.
            </h2>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[var(--border-glass)] bg-bg p-8 h-full"
                >
                  <div className="font-mono text-2xl text-green mb-6">→</div>
                  <h3
                    className="font-display text-bone mb-3"
                    style={{ fontSize: "1.75rem", fontWeight: 500 }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-mute leading-relaxed text-[15px]">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <a
                href="mailto:contato@nacionalsoftware.com.br?subject=Quero%20acelerar%20minha%20opera%C3%A7%C3%A3o"
                className="btn-brand"
              >
                Quero acelerar minha operação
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
