import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Route,
  RadioTower,
  Activity,
  AlertTriangle,
  Check,
  Boxes,
  Truck,
  Gauge,
  ScanLine,
} from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import ShotFrame from "@/components/ui/ShotFrame";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "Logística · 30 anos de chão",
  description:
    "Mais de 30 anos dentro da operação logística brasileira, agora dentro do software. TMS, WMS, roteirização e rastreio construídos por quem viveu o pátio, a doca e o prazo.",
  alternates: { canonical: "/logistica" },
};

const GREEN = "#00e676";

/* Dores reais da operação → como o TMS Nacional resolve */
const pains = [
  {
    icon: Activity,
    pain: "Carga parada e ninguém sabe quanto está custando.",
    solution:
      "Visão executiva com receita, custo e margem por filial em tempo real — o prejuízo aparece antes de virar rotina.",
  },
  {
    icon: Route,
    pain: "Rota decidida no feeling, no improviso do motorista.",
    solution:
      "Roteirização por janela de entrega, capacidade e custo. A melhor rota sai antes do motor ligar.",
  },
  {
    icon: RadioTower,
    pain: "\"Cadê meu caminhão?\" o dia inteiro no telefone.",
    solution:
      "Rastreio ponta a ponta: status do embarque à entrega, sem precisar ligar pra ninguém.",
  },
  {
    icon: Truck,
    pain: "Manutenção e documento de frota vencendo de surpresa.",
    solution:
      "Gestão de frota com alertas de manutenção e vencimentos — o caminhão para por opção, não por esquecimento.",
  },
  {
    icon: Boxes,
    pain: "CD perdendo tempo pra achar, separar e guardar volume.",
    solution:
      "WMS com planta 3D e coletor: putaway e separação guiados, endereço por endereço.",
  },
  {
    icon: Gauge,
    pain: "Planilha que não fecha e decisão tomada no escuro.",
    solution:
      "Indicadores de OTIF, acuracidade e produtividade num painel — o que não se mede, evapora calado.",
  },
];

/* Telas reais do produto — narrativa alternada */
const showcase = [
  {
    img: "/tms/01-visao-executiva.png",
    title: "Visão executiva",
    kicker: "Enxergue o dinheiro da operação",
    desc: "Receita, custo e margem por filial num só painel. A diretoria decide com número, não com achismo.",
    icon: Activity,
  },
  {
    img: "/tms/02-planejamento.png",
    title: "Planejamento operacional",
    kicker: "Planeje antes do caminhão sair",
    desc: "Alocação de recursos, capacidade e conflitos resolvidos no quadro — não no susto da manhã seguinte.",
    icon: Route,
  },
  {
    img: "/tms/04-wms-dashboard.png",
    title: "WMS · operação do CD",
    kicker: "O centro de distribuição sob controle",
    desc: "Acuracidade, OTIF e o fluxo recebido × expedido em tempo real. Cada volume com endereço e hora.",
    icon: Boxes,
  },
  {
    img: "/tms/05-planta-3d.png",
    title: "Planta 3D do armazém",
    kicker: "O armazém inteiro num olhar",
    desc: "Endereços e ocupação visualizados em 3D. Onde cabe, o que está cheio e o que está parado, na hora.",
    icon: ScanLine,
  },
  {
    img: "/tms/07-coletor.png",
    title: "Putaway no coletor",
    kicker: "Na mão de quem opera",
    desc: "Bipe o endereço, valide a guarda na hora. O chão de operação no ritmo certo, sem caderno e sem erro.",
    icon: ScanLine,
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
        <section className="relative pt-40 md:pt-52 pb-24 md:pb-28 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(0,230,118,0.12), transparent 65%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-6 md:px-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-mute hover:text-gold transition-colors mb-10"
            >
              <ArrowLeft strokeWidth={1.5} className="h-4 w-4" />
              Voltar ao início
            </Link>

            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
              <div>
                <div className="brand-bars mb-7 w-24">
                  <span />
                  <span />
                </div>

                <h1
                  className="font-display text-bone text-balance leading-[1]"
                  style={{ fontSize: "clamp(2.5rem, 6vw, 5.25rem)", fontWeight: 500 }}
                >
                  30 anos de chão. Agora dentro do{" "}
                  <span className="gradient-text-brand italic">software</span>.
                </h1>

                <p className="mt-8 max-w-xl text-bone/90 leading-relaxed text-[18px] md:text-[20px]">
                  Logística não se aprende em slide. A gente viveu o pátio, a
                  doca, a carga parada e o telefone tocando às 23h. Esse
                  repertório virou software — feito por quem sabe onde dói.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <WhatsAppButton
                    label="Quero acelerar minha operação"
                    message="Quero conhecer melhor o TMS da Nacional"
                    className="px-7 py-4"
                  />
                  <Link
                    href="#dores"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-glass)] px-7 py-4 font-medium text-bone transition-colors hover:border-gold hover:text-gold"
                  >
                    Ver onde dói
                  </Link>
                </div>
              </div>

              <Reveal delay={0.1}>
                <ShotFrame
                  src="/tms/01-visao-executiva.png"
                  alt="Painel de visão executiva do TMS Nacional"
                  title="TMS Nacional · Visão executiva"
                  accent={GREEN}
                  priority
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* BIG NUMBER */}
        <section className="relative bg-bg-elevated py-20 md:py-28 overflow-hidden">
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

        {/* DORES → SOLUÇÃO */}
        <section id="dores" className="relative scroll-mt-24 py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <div className="section-num mb-4 flex items-center gap-4">
                <span className="h-px w-10 bg-gold/60" />
                As dores do setor
              </div>
              <h2
                className="font-display text-bone text-balance leading-[1.05] max-w-4xl"
                style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
              >
                Toda transportadora conhece essas dores.{" "}
                <span className="gradient-text-brand italic">
                  Poucas resolvem.
                </span>
              </h2>
              <p className="mt-8 max-w-2xl text-mute leading-relaxed text-[18px]">
                Listamos o que mais trava a operação no dia a dia — e, ao lado, o
                que o TMS Nacional faz a respeito. Sem promessa de slide: cada
                resposta nasceu de um problema que já custou caro.
              </p>
            </Reveal>

            <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2">
              {pains.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.pain} delay={(i % 2) * 0.08}>
                    <div className="group h-full rounded-2xl border border-[var(--border-glass)] bg-bg-elevated/40 p-7 transition-colors duration-300 hover:border-green/40">
                      {/* dor */}
                      <div className="flex items-start gap-3">
                        <AlertTriangle
                          strokeWidth={1.75}
                          className="mt-0.5 h-5 w-5 shrink-0 text-gold/80"
                        />
                        <p className="text-[16.5px] font-medium leading-snug text-bone">
                          {p.pain}
                        </p>
                      </div>

                      <div className="my-5 flex items-center gap-3">
                        <span className="h-px flex-1 bg-[var(--border-glass)]" />
                        <Icon
                          strokeWidth={1.5}
                          className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                        <span className="h-px flex-1 bg-[var(--border-glass)]" />
                      </div>

                      {/* solução */}
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green/15">
                          <Check strokeWidth={2.5} className="h-3 w-3 text-green" />
                        </span>
                        <p className="text-[15px] leading-relaxed text-mute">
                          {p.solution}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SHOWCASE — telas reais, narrativa alternada */}
        <section className="relative bg-bg-elevated py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <div className="section-num mb-4 flex items-center gap-4">
                <span className="h-px w-10 bg-gold/60" />
                Por dentro do produto
              </div>
              <h2
                className="font-display text-bone text-balance leading-[1.05] max-w-3xl"
                style={{ fontSize: "clamp(2.25rem, 4.6vw, 4rem)", fontWeight: 500 }}
              >
                Não é maquete.{" "}
                <span className="gradient-text-brand italic">É operação rodando</span>.
              </h2>
            </Reveal>

            <div className="mt-20 space-y-24 md:space-y-32">
              {showcase.map((s, i) => {
                const Icon = s.icon;
                const flip = i % 2 === 1;
                return (
                  <div
                    key={s.title}
                    className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
                  >
                    <Reveal className={flip ? "md:order-2" : ""}>
                      <ShotFrame
                        src={s.img}
                        alt={`Tela do TMS Nacional — ${s.title}`}
                        title={`TMS Nacional · ${s.title}`}
                        accent={GREEN}
                      />
                    </Reveal>
                    <Reveal delay={0.08} className={flip ? "md:order-1" : ""}>
                      <div>
                        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-green">
                          <Icon strokeWidth={1.5} className="h-4 w-4" />
                          {s.title}
                        </span>
                        <h3
                          className="mt-5 font-display text-bone text-balance"
                          style={{ fontSize: "clamp(1.75rem, 3.4vw, 2.6rem)", fontWeight: 500, lineHeight: 1.05 }}
                        >
                          {s.kicker}
                        </h3>
                        <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-mute">
                          {s.desc}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="relative py-24 md:py-36">
          <div className="mx-auto max-w-5xl px-6 md:px-10">
            <Reveal>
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
            </Reveal>

            <div className="mt-16 space-y-px overflow-hidden rounded-2xl border border-[var(--border-glass)]">
              {timeline.map((t, i) => (
                <Reveal key={t.era} delay={i * 0.06}>
                  <div className="group grid grid-cols-1 gap-3 bg-bg p-8 transition-colors duration-300 hover:bg-bg-elevated md:grid-cols-[180px_1fr] md:gap-8">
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
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionDivider />
        </div>

        {/* TMS PILLARS + CTA */}
        <section className="relative py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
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
            </Reveal>

            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="group h-full rounded-2xl border border-[var(--border-glass)] bg-bg p-8 transition-all duration-300 hover:-translate-y-1 hover:border-green/40">
                    <div className="mb-6 font-mono text-2xl text-green transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </div>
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
                </Reveal>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppButton
                label="Quero acelerar minha operação"
                message="Quero conhecer melhor o TMS da Nacional"
                className="px-7 py-4"
              />
              <Link
                href="/cases#logistica"
                className="inline-flex items-center gap-2 font-medium text-bone transition-colors hover:text-gold"
              >
                Ver resultado em operação
                <ArrowUpRight strokeWidth={2} className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
