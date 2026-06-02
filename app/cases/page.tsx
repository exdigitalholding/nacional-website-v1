import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Smartphone,
  Scale,
  Truck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

/** Ícone do Instagram (lucide removeu ícones de marca). */
function Instagram({ className, strokeWidth = 1.75 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/motion/Reveal";
import ShotFrame from "@/components/ui/ShotFrame";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { productLinks } from "@/content/sections";

export const metadata: Metadata = {
  title: "Cases de sucesso",
  description:
    "Operações que saíram da espera. JuridIA, TMS Nacional e Health Voice — resultados de times jurídicos, transportadoras e clínicas que aceleraram com a Nacional Software House.",
  alternates: { canonical: "/cases" },
};

type IconCmp = React.ComponentType<{ className?: string; strokeWidth?: number }>;
type CaseLink = { label: string; href: string; icon: IconCmp };

type CaseStudy = {
  id: string;
  icon: LucideIcon;
  tag: string;
  accent: string;
  title: string;
  lead: string;
  highlights: string[];
  metrics: { num: string; label: string }[];
  featured: { img: string; title: string };
  shots: { img: string; title: string }[];
  links: CaseLink[];
};

const cases: CaseStudy[] = [
  {
    id: "juridia",
    icon: Scale,
    tag: "Jurídico · JuridIA",
    accent: "#ffd900",
    title: "O escritório que parou de perder prazo.",
    lead: "JuridIA é a camada de inteligência do escritório: lê as movimentações, classifica o que importa, antecipa prazos e ajuda a redigir a peça. O time sai do modo bombeiro e volta a advogar.",
    highlights: [
      "Leitura e triagem automática de processos por IA",
      "Prazos e movimentações monitorados em tempo real",
      "Minutas e petições no padrão do escritório",
      "Biblioteca jurídica e controle financeiro no mesmo lugar",
    ],
    metrics: [
      { num: "0", label: "prazo perdido depois da implantação" },
      { num: "24/7", label: "monitoramento das movimentações" },
    ],
    featured: { img: "/juridia/02-analise-processo.png", title: "Análise de processo" },
    shots: [
      { img: "/juridia/01-chat-dark.png", title: "Assistente do escritório" },
      { img: "/juridia/04-biblioteca.png", title: "Biblioteca jurídica" },
      { img: "/juridia/05-financeiro.png", title: "Controle financeiro" },
    ],
    links: [
      { label: "Acessar o app", href: productLinks.juridia.app, icon: Smartphone },
      { label: "Visitar o site", href: productLinks.juridia.site, icon: Globe },
      { label: productLinks.juridia.instagramHandle, href: productLinks.juridia.instagram, icon: Instagram },
    ],
  },
  {
    id: "logistica",
    icon: Truck,
    tag: "Logística · TMS Nacional",
    accent: "#00e676",
    title: "A transportadora que enxergou a própria operação.",
    lead: "Roteirização inteligente, rastreio ponta a ponta e um WMS com planta 3D: menos carga parada, menos ligação pra saber onde está o caminhão. 30 anos de chão de operação virando software.",
    highlights: [
      "Roteirização por janela, custo e capacidade",
      "Rastreio em tempo real, do embarque à entrega",
      "WMS com planta 3D, putaway e separação guiados",
      "OTIF, acuracidade e custo por rota num painel",
    ],
    metrics: [
      { num: "+30", label: "anos de operação dentro do produto" },
      { num: "Real-time", label: "visibilidade do pátio à doca" },
    ],
    featured: { img: "/tms/01-visao-executiva.png", title: "Visão executiva" },
    shots: [
      { img: "/tms/02-planejamento.png", title: "Planejamento" },
      { img: "/tms/05-planta-3d.png", title: "Planta 3D" },
      { img: "/tms/07-coletor.png", title: "Coletor" },
    ],
    links: [
      { label: "Conhecer a Logística", href: "/logistica", icon: ArrowUpRight },
    ],
  },
  {
    id: "health-voice",
    icon: Stethoscope,
    tag: "Saúde · Health Voice",
    accent: "#2dd4bf",
    title: "A clínica que devolveu tempo ao médico.",
    lead: "Health Voice transforma a consulta em prontuário sozinho: transcreve a fala, estrutura o registro e organiza o histórico. O profissional volta a olhar pro paciente, não pra tela.",
    highlights: [
      "Transcrição clínica por voz durante a consulta",
      "Prontuário estruturado gerado automaticamente",
      "Assistente de IA para análise de exames e apoio ao diagnóstico",
      "Resumo de consulta e histórico do paciente prontos",
    ],
    metrics: [
      { num: "Voz", label: "a consulta vira registro sem digitar" },
      { num: "+ tempo", label: "de médico olhando pro paciente" },
    ],
    featured: { img: "/health/03-resumo-consulta.png", title: "Resumo da consulta" },
    shots: [
      { img: "/health/01-inicio.png", title: "Painel inicial" },
      { img: "/health/04-prontuario.png", title: "Prontuário estruturado" },
      { img: "/health/05-transcricao.png", title: "Transcrição" },
    ],
    links: [
      { label: "Acessar o app", href: productLinks.healthVoice.app, icon: Smartphone },
      { label: "Visitar o site", href: productLinks.healthVoice.site, icon: Globe },
      { label: productLinks.healthVoice.instagramHandle, href: productLinks.healthVoice.instagram, icon: Instagram },
    ],
  },
];

function isExternal(href: string) {
  return href.startsWith("http");
}

function CaseLinks({ links, accent }: { links: CaseLink[]; accent: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {links.map((l, i) => {
        const Icon = l.icon;
        const external = isExternal(l.href);
        const primary = i === 0;
        const cls = primary
          ? "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-300 hover:-translate-y-0.5"
          : "inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] px-5 py-2.5 text-sm font-medium text-bone transition-colors duration-200 hover:border-bone/40";
        const style = primary ? { background: accent } : undefined;
        const content = (
          <>
            <Icon strokeWidth={1.75} className="h-4 w-4" />
            {l.label}
          </>
        );
        return external ? (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
            style={style}
          >
            {content}
          </a>
        ) : (
          <Link key={l.label} href={l.href} className={cls} style={style}>
            {content}
          </Link>
        );
      })}
    </div>
  );
}

export default function CasesPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* HERO */}
        <section className="relative pt-40 md:pt-52 pb-16 md:pb-24 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-40 left-0 h-[600px] w-[600px] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(0,168,89,0.10), transparent 65%)",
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
              Três produtos, três setores — todos rodando com clientes de verdade.
            </p>
          </div>
        </section>

        {/* CASES */}
        <section className="relative pb-24 md:pb-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-24 md:space-y-36">
            {cases.map((c, idx) => {
              const Icon = c.icon;
              const flip = idx % 2 === 1;
              return (
                <article key={c.id} id={c.id} className="scroll-mt-28">
                  <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                    {/* imagem em destaque */}
                    <Reveal className={flip ? "md:order-2" : ""}>
                      <ShotFrame
                        src={c.featured.img}
                        alt={`${c.title} — ${c.featured.title}`}
                        title={`${c.tag.split(" · ")[1] ?? c.tag} · ${c.featured.title}`}
                        accent={c.accent}
                      />
                    </Reveal>

                    {/* conteúdo */}
                    <Reveal delay={0.08} className={flip ? "md:order-1" : ""}>
                      <div>
                        <span
                          className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em]"
                          style={{ color: c.accent }}
                        >
                          <Icon strokeWidth={1.5} className="h-4 w-4" />
                          {c.tag}
                        </span>

                        <h2
                          className="mt-5 font-display text-bone text-balance"
                          style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)", fontWeight: 500, lineHeight: 1.05 }}
                        >
                          {c.title}
                        </h2>

                        <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-mute">
                          {c.lead}
                        </p>

                        <ul className="mt-7 grid max-w-xl grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                          {c.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ background: c.accent }}
                                aria-hidden
                              />
                              <span className="text-[14.5px] leading-snug text-bone/80">
                                {h}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <CaseLinks links={c.links} accent={c.accent} />
                      </div>
                    </Reveal>
                  </div>

                  {/* métricas + galeria secundária */}
                  <div className="mt-12 grid gap-10 md:grid-cols-[0.8fr_1.4fr] md:gap-16">
                    <Reveal>
                      <div className="flex gap-10">
                        {c.metrics.map((m, i) => (
                          <div key={i}>
                            <div
                              className="font-display leading-none"
                              style={{ fontSize: "clamp(2.25rem, 4vw, 3rem)", fontWeight: 600, color: c.accent }}
                            >
                              {m.num}
                            </div>
                            <div className="mt-2 max-w-[16ch] text-[13.5px] leading-snug text-mute">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </Reveal>

                    <Reveal delay={0.08}>
                      <div className="grid grid-cols-3 gap-4">
                        {c.shots.map((s) => (
                          <div
                            key={s.img}
                            className="group relative overflow-hidden rounded-xl border border-bone/10 bg-[#0b0f16]"
                          >
                            <div className="relative aspect-[16/11] overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={s.img}
                                alt={`${c.title} — ${s.title}`}
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                              <div
                                aria-hidden
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                              />
                            </div>
                            <span className="absolute bottom-2 left-2.5 right-2 truncate font-mono text-[10px] tracking-wide text-bone/80">
                              {s.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </Reveal>
                  </div>

                  {idx < cases.length - 1 && (
                    <div className="mt-20 h-px w-full bg-[var(--border-glass)] md:mt-28" />
                  )}
                </article>
              );
            })}

            {/* CTA final */}
            <div className="rounded-3xl border border-[var(--border-glass)] bg-bg-elevated/50 p-10 text-center md:p-16">
              <Reveal>
                <h2
                  className="font-display text-bone text-balance mx-auto max-w-2xl leading-[1.08]"
                  style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", fontWeight: 500 }}
                >
                  Quer uma virada dessas na sua{" "}
                  <span className="gradient-text-brand italic">operação</span>?
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-mute leading-relaxed">
                  Conte o problema. Respondemos em 24h úteis com escopo, prazo e
                  quem da equipe vai operar com você.
                </p>
                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <WhatsAppButton
                    label="Quero um resultado desses"
                    className="px-7 py-4"
                  />
                  <a
                    href="mailto:contato@nacionalsoftware.com.br?subject=Quero%20um%20resultado%20desses"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] px-7 py-4 font-medium text-bone transition-colors hover:border-gold hover:text-gold"
                  >
                    Falar por e-mail
                    <ArrowUpRight strokeWidth={2} className="h-5 w-5" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
