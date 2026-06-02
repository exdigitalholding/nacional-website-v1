"use client";

/**
 * Produtos — stacking parallax (igual à referência StackingParallax4).
 *
 * Mecânica: cada produto é um IRMÃO DIRETO com `sticky top-0 h-screen` e
 * z-index crescente. Conforme você rola, o próximo painel sobe pelo rodapé —
 * já com todo o conteúdo visível — e POUSA POR CIMA do anterior, que fica
 * fixo no topo. Efeito 100% CSS sticky (sem listener/transform); o Lenis
 * (LenisProvider no layout) só deixa o deslize suave.
 *
 * Cada produto tem um SLIDER (coverflow) de 6 telas: a tela ativa fica
 * nítida e as demais ficam com blur. Os mocks são gerados por <MockScreen/> —
 * troque por <Image src="..." .../> quando tiver os screenshots reais.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import {
  Scale,
  Truck,
  Stethoscope,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  type LucideIcon,
} from "lucide-react";

type ScreenLayout = "dashboard" | "kanban" | "list" | "chart" | "form" | "map";
type Screen = {
  title: string;
  caption: string;
  layout: ScreenLayout;
  /** screenshot real — quando presente, substitui o mock gerado. */
  image?: string;
};

type Product = {
  n: string;
  icon: LucideIcon;
  tag: string;
  name: string;
  pain: string;
  gain: string;
  features: string[];
  href: string;
  cta: string;
  accent: string; // cor de destaque do produto
  bg: string; // fundo full-screen (cor distinta por produto)
  glow: string; // halo da cor do produto
  gallery: Screen[];
};

const PRODUCTS: Product[] = [
  {
    n: "01",
    icon: Scale,
    tag: "Jurídico",
    name: "JuridIA",
    pain: "Advogado parado é processo perdendo prazo.",
    gain: "IA que adianta o que ia atrasar: prazos, movimentações e petições no ritmo certo.",
    features: [
      "Leitura e triagem automática de processos",
      "Prazos e movimentações monitorados em tempo real",
      "Minutas e petições no padrão do escritório",
    ],
    href: "/cases#juridia",
    cta: "Ver JuridIA",
    accent: "#ffd900",
    bg: "linear-gradient(155deg, #16130a 0%, #0c0a06 55%, #08070a 100%)",
    glow: "rgba(255, 217, 0, 0.16)",
    gallery: [
      { title: "Assistente do escritório", caption: "Converse com a IA e comece qualquer tarefa.", layout: "dashboard", image: "/juridia/01-chat-dark.png" },
      { title: "Análise de processo", caption: "Peças lidas, resumidas e pontuadas pela IA.", layout: "list", image: "/juridia/02-analise-processo.png" },
      { title: "Conversa com a IA", caption: "Pergunte sobre qualquer caso, em segundos.", layout: "form", image: "/juridia/03-chat-light.png" },
      { title: "Biblioteca jurídica", caption: "Modelos prontos por área do direito.", layout: "kanban", image: "/juridia/04-biblioteca.png" },
      { title: "Controle financeiro", caption: "Receitas, despesas e a saúde do escritório.", layout: "chart", image: "/juridia/05-financeiro.png" },
    ],
  },
  {
    n: "02",
    icon: Truck,
    tag: "Logística · TMS",
    name: "TMS Nacional",
    pain: "Carga que espera é margem que evapora.",
    gain: "Roteirização, rastreio e integração com transportadoras — 30 anos de chão de operação virando software.",
    features: [
      "Roteirização inteligente e rastreio ponta a ponta",
      "Integração nativa com transportadoras e EDI",
      "30 anos de chão de operação virando software",
    ],
    href: "/logistica",
    cta: "Ver Logística",
    accent: "#00e676",
    bg: "linear-gradient(155deg, #06170f 0%, #04120b 55%, #050d09 100%)",
    glow: "rgba(0, 230, 118, 0.14)",
    gallery: [
      { title: "Visão executiva", caption: "Receita, custo e margem por filial num olhar.", layout: "dashboard", image: "/tms/01-visao-executiva.png" },
      { title: "Planejamento operacional", caption: "Alocação de recursos, capacidade e conflitos.", layout: "list", image: "/tms/02-planejamento.png" },
      { title: "Gestão de frota", caption: "Veículos, manutenção e documentos a vencer.", layout: "chart", image: "/tms/03-frota.png" },
      { title: "WMS · operação do CD", caption: "Acuracidade, OTIF e fluxo recebido × expedido.", layout: "dashboard", image: "/tms/04-wms-dashboard.png" },
      { title: "Planta 3D do armazém", caption: "Endereços e ocupação visualizados em 3D.", layout: "map", image: "/tms/05-planta-3d.png" },
      { title: "Putaway na planta", caption: "Guarda de volume sugerida sobre a planta 3D.", layout: "map", image: "/tms/06-putaway-3d.png" },
      { title: "Putaway no coletor", caption: "Bipe o endereço e valide a guarda na hora.", layout: "form", image: "/tms/07-coletor.png" },
    ],
  },
  {
    n: "03",
    icon: Stethoscope,
    tag: "Saúde",
    name: "Health Voice",
    pain: "Tempo do médico digitando é tempo roubado do paciente.",
    gain: "Prontuário por voz: a consulta vira registro estruturado enquanto o profissional só atende.",
    features: [
      "Transcrição clínica por voz durante a consulta",
      "Prontuário estruturado gerado automaticamente",
      "Mais tempo com o paciente, menos com o teclado",
    ],
    href: "/cases#health-voice",
    cta: "Ver Health Voice",
    accent: "#2dd4bf",
    bg: "linear-gradient(155deg, #08161d 0%, #061119 55%, #060d12 100%)",
    glow: "rgba(45, 212, 191, 0.16)",
    gallery: [
      { title: "Painel inicial", caption: "Consultas, gravações e pacientes num só lugar.", layout: "dashboard", image: "/health/01-inicio.png" },
      { title: "Assistente IA", caption: "Análise de exames e apoio ao diagnóstico.", layout: "form", image: "/health/02-ai-health.png" },
      { title: "Resumo da consulta", caption: "Assuntos e contexto do paciente, automáticos.", layout: "list", image: "/health/03-resumo-consulta.png" },
      { title: "Prontuário estruturado", caption: "Biometria, medicamentos e alergias preenchidos.", layout: "form", image: "/health/04-prontuario.png" },
      { title: "Transcrição da consulta", caption: "Cada fala registrada por locutor, em tempo real.", layout: "chart", image: "/health/05-transcricao.png" },
    ],
  },
];

/* ───────────────────────── Slider (coverflow + blur) ───────────────────────── */

function ProductSlider({ product }: { product: Product }) {
  const slides = product.gallery;
  const n = slides.length;
  const [active, setActive] = useState(0);
  const go = (dir: number) => setActive((p) => (p + dir + n) % n);

  // ── Lightbox (ampliar imagem) ──
  const [zoom, setZoom] = useState<number | null>(null);
  const touchX = useRef(0);

  // navega entre as telas já ampliadas (mantém o slider sincronizado)
  const goZoom = (dir: number) =>
    setZoom((z) => {
      if (z === null) return z;
      const ni = (z + dir + n) % n;
      setActive(ni);
      return ni;
    });

  // teclado (← → Esc) + trava o scroll do fundo enquanto aberto
  useEffect(() => {
    if (zoom === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
      else if (e.key === "ArrowRight") goZoom(1);
      else if (e.key === "ArrowLeft") goZoom(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom]);

  // swipe no mobile
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.changedTouches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) goZoom(dx < 0 ? 1 : -1);
  };

  return (
    <div className="select-none">
      <div
        className="relative h-[300px] overflow-hidden rounded-3xl border border-bone/15 bg-black/40 sm:h-[360px]"
        role="group"
        aria-roledescription="carrossel"
        aria-label={`Telas do ${product.name}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background: `radial-gradient(60% 60% at 50% 120%, ${product.accent}22, transparent 70%)`,
          }}
        />

        {slides.map((screen, i) => {
          let offset = i - active;
          if (offset > n / 2) offset -= n;
          if (offset < -n / 2) offset += n;
          const isActive = offset === 0;
          const abs = Math.abs(offset);
          // Só renderiza a ativa + 1 vizinha de cada lado. Menos camadas com
          // blur simultâneas = scroll mais leve no Safari.
          const visible = abs <= 1;

          return (
            <button
              key={i}
              type="button"
              onClick={() => (isActive ? setZoom(i) : setActive(i))}
              aria-label={isActive ? `Ampliar ${screen.title}` : `Ver ${screen.title}`}
              aria-current={isActive}
              tabIndex={visible ? 0 : -1}
              className={`absolute left-1/2 top-1/2 h-[78%] w-[72%] rounded-2xl transition-all duration-500 ease-out ${
                isActive ? "cursor-zoom-in" : "cursor-pointer"
              }`}
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 52}%) scale(${
                  isActive ? 1 : 0.82
                })`,
                filter: isActive ? "none" : `blur(${abs * 3}px)`,
                opacity: visible ? (isActive ? 1 : 0.5) : 0,
                zIndex: 10 - abs,
                pointerEvents: visible ? "auto" : "none",
              }}
            >
              <MockScreen screen={screen} accent={product.accent} active={isActive} />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Tela anterior"
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-bone/20 bg-black/60 text-bone backdrop-blur-md transition-colors hover:border-bone/50"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Próxima tela"
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-bone/20 bg-black/60 text-bone backdrop-blur-md transition-colors hover:border-bone/50"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* legenda */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-[15px] font-medium text-bone">{slides[active].title}</p>
          <p className="text-[13.5px] text-bone/55">{slides[active].caption}</p>
        </div>
        <span className="shrink-0 font-mono text-[12px] tabular-nums text-bone/45">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>

      {/* dots */}
      <div className="mt-3 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para a tela ${i + 1}`}
            onClick={() => setActive(i)}
            className="h-1.5 cursor-pointer rounded-full transition-all duration-300"
            style={{
              width: i === active ? 26 : 9,
              background: i === active ? product.accent : "rgba(245,242,236,0.22)",
            }}
          />
        ))}
      </div>

      {/* ── Lightbox: imagem ampliada, navegável, fecha ao clicar fora.
          Renderizado via portal no <body> para escapar do stacking context
          aninhado dos painéis sticky — senão a navbar fica por cima. ── */}
      {zoom !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} — ${slides[zoom].title}`}
            data-lenis-prevent
            onClick={() => setZoom(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
          <button
            type="button"
            onClick={() => setZoom(null)}
            aria-label="Fechar"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 bg-black/50 text-bone transition-colors hover:border-bone/60"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goZoom(-1);
            }}
            aria-label="Imagem anterior"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-black/50 text-bone transition-colors hover:border-bone/60 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goZoom(1);
            }}
            aria-label="Próxima imagem"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-black/50 text-bone transition-colors hover:border-bone/60 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slides[zoom].image}
            alt={slides[zoom].title}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            draggable={false}
            className="max-h-[82vh] max-w-[92vw] select-none rounded-xl object-contain shadow-2xl"
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 px-4 text-center"
          >
            <p className="text-sm font-medium text-bone">{slides[zoom].title}</p>
            <span className="font-mono text-[12px] tabular-nums text-bone/55">
              {String(zoom + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
          </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/* mocks de "screenshot" — variam por tipo de tela */
function MockScreen({
  screen,
  accent,
  active,
}: {
  screen: Screen;
  accent: string;
  active: boolean;
}) {
  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-[#10141c] to-[#070a0f] text-left shadow-2xl ${
        active ? "border-bone/25" : "border-bone/10"
      }`}
    >
      <div className="flex items-center gap-2 border-b border-bone/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-bone/20" />
        <span className="ml-3 font-mono text-[11px] text-bone/55">{screen.title}</span>
        <span className="ml-auto h-2.5 w-14 rounded-full" style={{ background: `${accent}66` }} />
      </div>
      <div className="relative flex-1 overflow-hidden">
        {screen.image ? (
          <Image
            src={screen.image}
            alt={screen.title}
            fill
            draggable={false}
            sizes="(max-width: 768px) 80vw, 36vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="p-4">
            <MockBody layout={screen.layout} accent={accent} />
          </div>
        )}
      </div>
    </div>
  );
}

function MockBody({ layout, accent }: { layout: ScreenLayout; accent: string }) {
  const bar = "rounded bg-bone/10";

  if (layout === "dashboard") {
    return (
      <div className="grid h-full grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl border border-bone/10 bg-bone/[0.03] p-3">
            <div className={`h-2 w-10 ${bar}`} />
            <div className="mt-3 font-display text-xl font-bold" style={{ color: accent }}>
              {["R$ 84k", "1.2k", "98%"][i]}
            </div>
            <div className="mt-3 h-10 rounded" style={{ background: `${accent}22` }} />
          </div>
        ))}
        <div className="col-span-3 mt-1 rounded-xl border border-bone/10 bg-bone/[0.03] p-3">
          <div className="flex h-16 items-end gap-2">
            {[40, 70, 30, 90, 55, 75, 48, 82].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{ height: `${h}%`, background: `${accent}${i % 2 ? "55" : "aa"}` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (layout === "kanban") {
    return (
      <div className="grid h-full grid-cols-3 gap-3">
        {[0, 1, 2].map((c) => (
          <div key={c} className="rounded-xl border border-bone/10 bg-bone/[0.03] p-2">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
              <span className={`h-2 w-12 ${bar}`} />
            </div>
            {Array.from({ length: 3 - (c % 2) }).map((_, k) => (
              <div key={k} className="mb-2 rounded-lg border border-bone/10 bg-black/40 p-2">
                <div className={`h-2 w-full ${bar}`} />
                <div className={`mt-1.5 h-2 w-2/3 ${bar}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (layout === "list") {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-lg border border-bone/10 bg-bone/[0.03] px-3 py-2"
          >
            <span
              className="h-7 w-7 shrink-0 rounded-full"
              style={{ background: `${accent}${i % 2 ? "44" : "88"}` }}
            />
            <div className="flex-1">
              <div className={`h-2 w-1/2 ${bar}`} />
              <div className={`mt-1.5 h-2 w-1/4 ${bar}`} />
            </div>
            <span className="h-5 w-14 rounded-full" style={{ background: `${accent}22` }} />
          </div>
        ))}
      </div>
    );
  }

  if (layout === "chart") {
    return (
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-20 ${bar}`} />
          <span className="ml-auto h-5 w-16 rounded-full" style={{ background: `${accent}22` }} />
        </div>
        <div className="relative flex-1 rounded-xl border border-bone/10 bg-bone/[0.03] p-3">
          <svg viewBox="0 0 300 120" className="h-full w-full" preserveAspectRatio="none">
            <polyline
              points="0,90 40,70 80,80 120,40 160,55 200,25 240,45 300,15"
              fill="none"
              stroke={accent}
              strokeWidth="3"
            />
            <polyline
              points="0,90 40,70 80,80 120,40 160,55 200,25 240,45 300,15 300,120 0,120"
              fill={`${accent}22`}
              stroke="none"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (layout === "form") {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i}>
            <div className={`mb-1.5 h-2 w-16 ${bar}`} />
            <div className="h-8 rounded-lg border border-bone/10 bg-black/40" />
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <span className="h-9 w-28 rounded-lg" style={{ background: accent }} />
          <span className="h-9 w-20 rounded-lg border border-bone/15" />
        </div>
      </div>
    );
  }

  // map / nós
  return (
    <div className="relative h-full rounded-xl border border-bone/10 bg-bone/[0.03]">
      <svg viewBox="0 0 300 160" className="h-full w-full">
        <line x1="60" y1="40" x2="150" y2="80" stroke={`${accent}88`} strokeWidth="2" />
        <line x1="240" y1="40" x2="150" y2="80" stroke={`${accent}88`} strokeWidth="2" />
        <line x1="60" y1="130" x2="150" y2="80" stroke={`${accent}88`} strokeWidth="2" />
        <line x1="240" y1="130" x2="150" y2="80" stroke={`${accent}88`} strokeWidth="2" />
        <circle cx="150" cy="80" r="22" fill={accent} />
        {[
          [60, 40],
          [240, 40],
          [60, 130],
          [240, 130],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="14" fill="#0a131e" stroke={`${accent}88`} strokeWidth="2" />
        ))}
      </svg>
    </div>
  );
}

export default function Produtos() {
  return (
    <section id="produtos" className="relative bg-bg">
      {/* slab de introdução — z-0, fica embaixo; o 1º card sobe por cima */}
      <div className="relative z-0">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="max-w-3xl">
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
            <p className="mt-6 max-w-xl text-lg text-mute">
              Role para baixo — cada produto sobe e ocupa a tela inteira, pousando
              por cima do anterior. Navegue pelas telas de cada um no slider.
            </p>
          </div>
        </div>
      </div>

      {/* a pilha — cada produto é IRMÃO DIRETO, sticky, sem wrapper alto.
          z-index crescente faz o próximo painel cobrir o anterior. */}
      {PRODUCTS.map((p, i) => {
        const Icon = p.icon;
        return (
          <div
            key={p.n}
            className="relative md:sticky md:top-0 md:h-screen"
            style={{ zIndex: 10 + i }}
            aria-label={`Produto ${p.n} — ${p.name}`}
          >
            <article
              className="relative h-full w-full overflow-hidden"
              style={{ background: p.bg }}
            >
              {/* halo da cor do produto — gradiente radial em vez de filter:blur,
                  que no Safari repinta a cada frame de scroll. Mesmo visual, custo
                  de composição quase nulo. */}
              <div
                className="pointer-events-none absolute -right-[10%] top-[10%] h-[55vh] w-[55vw] rounded-full"
                style={{
                  background: `radial-gradient(circle, ${p.glow} 0%, transparent 70%)`,
                }}
                aria-hidden
              />
              {/* grade sutil */}
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
                aria-hidden
              />
              {/* borda superior arredondada — efeito de "peel" sobre o card anterior */}
              <div
                className="pointer-events-none absolute -top-px left-0 right-0 h-12 rounded-t-[32px] border-t border-bone/10"
                style={{ background: "inherit" }}
                aria-hidden
              />

              <div className="relative mx-auto grid h-auto max-w-7xl grid-cols-1 items-center gap-9 px-6 py-20 sm:px-8 sm:py-24 md:h-full md:grid-cols-12 md:gap-10 md:px-10 md:py-0">
                {/* coluna esquerda — conteúdo (estático, sempre visível) */}
                <div className="md:col-span-6 lg:col-span-6">
                  <div className="flex items-center gap-4">
                    <span
                      className="font-display text-[clamp(3.2rem,8vw,6.5rem)] italic leading-none tracking-[-0.04em]"
                      style={{ color: p.accent }}
                    >
                      {p.n}
                    </span>
                    <div className="flex flex-col gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-bone/65">
                        <Icon
                          strokeWidth={1.5}
                          className="h-4 w-4"
                          style={{ color: p.accent }}
                        />
                        {p.tag}
                      </span>
                      <span className="h-px w-12 bg-bone/25" />
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-bone/55">
                        {String(i + 1).padStart(2, "0")} /{" "}
                        {String(PRODUCTS.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  <h3
                    className="mt-7 font-display text-bone"
                    style={{
                      fontSize: "clamp(2.4rem, 6vw, 4.4rem)",
                      fontWeight: 500,
                      lineHeight: 0.98,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {p.name}
                  </h3>

                  <p className="mt-5 max-w-xl text-[17px] font-medium text-bone md:text-xl">
                    {p.pain}
                  </p>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-bone/65 md:text-base">
                    {p.gain}
                  </p>

                  <ul className="mt-6 max-w-xl">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 border-t border-bone/10 py-3"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: p.accent }}
                          aria-hidden
                        />
                        <span className="text-[15px] leading-relaxed text-bone/80 md:text-base">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={p.href}
                    className="group mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#0a0a0a] transition-transform duration-300 hover:-translate-y-0.5"
                    style={{ background: p.accent }}
                  >
                    {p.cta}
                    <ArrowUpRight
                      strokeWidth={2}
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>

                {/* coluna direita — slider de telas */}
                <div className="md:col-span-6 lg:col-span-6">
                  <ProductSlider product={p} />
                </div>
              </div>
            </article>
          </div>
        );
      })}
    </section>
  );
}
