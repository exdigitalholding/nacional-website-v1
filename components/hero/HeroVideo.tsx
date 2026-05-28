"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  TOTAL_FRAMES,
  FRAME_PATH,
  FRAME_PATH_MOBILE,
  FRAME_EXT,
  formatFrame,
  SCROLL_END,
} from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Frases intermediárias do Ayrton (entram e somem com o scroll)
// cada frase é uma lista de segmentos; hl=true recebe destaque (gradiente + itálico)
const PHRASES: { t: string; hl?: boolean }[][] = [
  [
    {
      t: "No que diz respeito ao empenho, ao compromisso, ao esforço, à dedicação, não existe meio termo. ",
    },
    { t: "Ou você faz uma coisa bem feita ou não faz.", hl: true },
  ],
  [
    { t: "Quando você não está feliz, " },
    { t: "é preciso ser forte para mudar", hl: true },
    { t: ", resistir à tentação do retorno. " },
    { t: "O fraco não vai a lugar algum.", hl: true },
  ],
];

export default function HeroVideo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const phraseRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finalRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const textBgRef = useRef<HTMLDivElement>(null);

  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [errors, setErrors] = useState(0);
  const [phase, setPhase] = useState("init");
  // lido só após montar, pra não causar hydration mismatch (SSR = false)
  const [debug, setDebug] = useState(false);
  useEffect(() => {
    setDebug(new URLSearchParams(window.location.search).get("debug") === "1");
  }, []);

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const base = isMobile ? FRAME_PATH_MOBILE : FRAME_PATH;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let cancelled = false;
    let count = 0;
    let errCount = 0;
    const t0 = performance.now();

    const wantLog =
      new URLSearchParams(window.location.search).get("debug") === "1";
    const log = (...a: unknown[]) => {
      if (wantLog)
        console.log("[hero]", `+${Math.round(performance.now() - t0)}ms`, ...a);
    };

    log("effect start", { base, isMobile, total: TOTAL_FRAMES, reduced: r });

    const onDone = (ok: boolean, i: number, src: string) => {
      if (cancelled) return;
      count += 1;
      if (!ok) {
        errCount += 1;
        setErrors(errCount);
        console.warn("[hero] FALHA frame", i + 1, src);
      }
      setLoaded(count);
      if (count === 1 || count % 20 === 0 || count === TOTAL_FRAMES) {
        log(`loaded ${count}/${TOTAL_FRAMES} (erros: ${errCount})`);
      }
    };

    // Carregamento com concorrência limitada — dispara poucos requests por vez
    // para não saturar conexões lentas (ex.: túnel). Ao terminar um, começa o
    // próximo. Garante progresso contínuo em vez de 190 requests travados.
    const CONCURRENCY = 8;
    let nextIndex = 0;
    const startNext = () => {
      if (cancelled) return;
      const i = nextIndex++;
      if (i >= TOTAL_FRAMES) return;
      const img = new Image();
      img.decoding = "async";
      images[i] = img;
      const src = `${base}${formatFrame(i + 1)}${FRAME_EXT}`;
      img.onload = () => {
        onDone(true, i, src);
        startNext();
      };
      img.onerror = () => {
        onDone(false, i, src);
        startNext();
      };
      img.src = src;
    };
    for (let k = 0; k < CONCURRENCY; k++) startNext();

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let currentFrame = 0;
    const draw = (idx: number) => {
      const img = images[Math.min(idx, TOTAL_FRAMES - 1)];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      ctx.fillStyle = "#0a131e";
      ctx.fillRect(0, 0, cw, ch);
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const cover = Math.max(cw / iw, ch / ih);
      const dw = iw * cover;
      const dh = ih * cover;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(currentFrame);
    };

    resize();
    window.addEventListener("resize", resize);

    let st: ScrollTrigger | null = null;

    // trapézio: 0 antes de `start`, sobe até 1, fica, desce até 0 depois de `end`
    const band = (p: number, start: number, end: number, fade: number) => {
      if (p <= start || p >= end) return 0;
      const up = Math.min(1, (p - start) / fade);
      const down = Math.min(1, (end - p) / fade);
      return Math.max(0, Math.min(up, down));
    };

    const setEl = (el: HTMLElement | null, op: number, ty = 0) => {
      if (!el) return;
      el.style.opacity = String(op);
      el.style.transform = `translateY(${ty}px)`;
      el.style.filter = op < 0.999 ? `blur(${(1 - op) * 8}px)` : "none";
    };

    // janelas das frases em espaço de PROGRESSO (0..1)
    const WINDOWS: [number, number][] = [
      [0.08, 0.42],
      [0.46, 0.76],
    ];
    const FINAL_IN = 0.8;

    // renderiza TODO o estado (texto + scrim + hint) a partir do progresso
    const render = (p: number) => {
      if (scrimRef.current)
        scrimRef.current.style.opacity = String(0.5 + 0.42 * p);
      if (hintRef.current)
        hintRef.current.style.opacity = String(Math.max(0, 1 - p / 0.05));

      let maxText = 0;
      phraseRefs.current.forEach((el, i) => {
        const [s, e] = WINDOWS[i];
        const op = band(p, s, e, 0.09);
        setEl(el, op, (1 - op) * 26);
        if (op > maxText) maxText = op;
      });

      const fop = p < FINAL_IN ? 0 : Math.min(1, (p - FINAL_IN) / 0.12);
      setEl(finalRef.current, fop, (1 - fop) * 30);
      if (finalRef.current)
        finalRef.current.style.pointerEvents = fop > 0.05 ? "auto" : "none";
      if (fop > maxText) maxText = fop;

      // layer azul-petróleo atrás do texto — só aparece quando há texto
      if (textBgRef.current) textBgRef.current.style.opacity = String(maxText);
    };

    const setup = () => {
      if (r) {
        // Sem animação: mostra o primeiro frame (capacete) e a frase final
        draw(0);
        if (scrimRef.current) scrimRef.current.style.opacity = "0.75";
        if (textBgRef.current) textBgRef.current.style.opacity = "1";
        if (hintRef.current) hintRef.current.style.opacity = "0";
        setEl(finalRef.current, 1, 0);
        return;
      }

      draw(0); // primeiro frame (capacete) na tela já
      render(0);

      st = ScrollTrigger.create({
        trigger: wrapRef.current!,
        start: "top top",
        end: SCROLL_END,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.round(p * (TOTAL_FRAMES - 1));
          if (idx !== currentFrame) {
            currentFrame = idx;
            requestAnimationFrame(() => draw(idx));
          }
          render(p);
        },
      });
    };

    let waited = 0;
    const interval = setInterval(() => {
      waited += 120;
      // Assim que houver frames suficientes pra interagir, libera a tela.
      // O restante continua baixando em segundo plano (draw ignora frame
      // ainda não carregado e mantém o anterior). Fallback: após 8s,
      // libera com o que tiver (ao menos o 1º frame) pra nunca travar.
      const enough = count >= Math.min(12, TOTAL_FRAMES);
      const timedOut = waited >= 8000 && count >= 1;
      if (enough || timedOut) {
        clearInterval(interval);
        log(`setup @ ${count} frames (timeout=${timedOut})`);
        setPhase(timedOut ? "setup(timeout)" : "setup");
        setup();
        ScrollTrigger.refresh();
        if (!cancelled) {
          setReady(true);
          setPhase("ready");
          log("READY");
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener("resize", resize);
      st?.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === wrapRef.current) t.kill();
      });
    };
  }, []);

  const pct = Math.round((loaded / TOTAL_FRAMES) * 100);

  return (
    <section
      ref={wrapRef}
      id="top"
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-black"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden
      />

      {/* scrim de legibilidade */}
      <div
        ref={scrimRef}
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.55,
          background:
            "radial-gradient(130% 95% at 50% 50%, rgba(10,19,30,0.55) 0%, rgba(10,19,30,0.78) 60%, rgba(10,19,30,0.96) 100%)",
        }}
      />

      {/* layer azul-petróleo atrás do texto (opacidade controlada no render) */}
      <div
        ref={textBgRef}
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0,
          background:
            "radial-gradient(62% 46% at 50% 50%, rgba(10,19,30,0.9) 0%, rgba(10,19,30,0.72) 20%, rgba(10,19,30,0) 80%)",
        }}
      />

      {/* loader */}
      {!ready && !reduced && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-bg/95">
          <div className="w-[min(380px,80vw)]">
            <div className="font-mono text-[10px] tracking-[0.24em] text-mute uppercase mb-3 flex justify-between">
              <span>Aquecendo os pneus</span>
              <span>
                {loaded}/{TOTAL_FRAMES} · {pct}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/5 overflow-hidden rounded-full">
              <div
                className="h-full transition-[width] duration-150"
                style={{
                  width: `${pct}%`,
                  background:
                    "linear-gradient(90deg, var(--accent-gold), var(--accent-green))",
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* painel de debug (?debug=1) */}
      {debug && (
        <div className="absolute left-3 top-20 z-[20] rounded-lg border border-white/15 bg-black/80 p-3 font-mono text-[11px] leading-relaxed text-bone">
          <div>
            fase: <span className="text-gold">{phase}</span>
          </div>
          <div>
            frames: {loaded}/{TOTAL_FRAMES}
          </div>
          <div>
            erros:{" "}
            <span className={errors ? "text-red-400" : ""}>{errors}</span>
          </div>
          <div>
            ready: {String(ready)} · reduced: {String(reduced)}
          </div>
        </div>
      )}

      {/* frases intermediárias (centralizadas) */}
      {PHRASES.map((p, i) => (
        <div
          key={i}
          ref={(el) => {
            phraseRefs.current[i] = el;
          }}
          className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-6 text-center opacity-0 pointer-events-none"
        >
          <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-gold mb-6">
            Ayrton Senna
          </div>
          <p
            className="font-display text-bone text-balance max-w-4xl leading-[1.1]"
            style={{
              fontSize: "clamp(1.8rem, 4.4vw, 4rem)",
              fontWeight: 600,
              textShadow:
                "0 1px 2px rgba(0,0,0,0.55), 0 2px 24px rgba(0,0,0,0.6)",
            }}
          >
            “
            {p.map((seg, k) =>
              seg.hl ? (
                <span key={k} className="gradient-text-brand italic">
                  {seg.t}
                </span>
              ) : (
                <span key={k}>{seg.t}</span>
              ),
            )}
            ”
          </p>
        </div>
      ))}

      {/* bloco final */}
      <div
        ref={finalRef}
        className="absolute inset-0 z-[3] flex flex-col items-center justify-center px-6 text-center opacity-0"
      >
        <div className="font-mono text-[12px] tracking-[0.34em] uppercase text-gold mb-7">
          Ayrton Senna
        </div>
        <h1
          className="font-display text-bone text-balance max-w-5xl leading-[1.08]"
          style={{
            fontSize: "clamp(2rem, 4.6vw, 4.5rem)",
            fontWeight: 600,
            textShadow:
              "0 1px 2px rgba(0,0,0,0.55), 0 2px 24px rgba(0,0,0,0.6)",
          }}
        >
          “No instante em que você acha que tem um limite, você descobre que
          pode <span className="gradient-text-brand italic">ir além</span>.”
        </h1>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#virada" className="btn-brand">
            Ver como funciona
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-white/[0.03] px-7 py-4 font-medium text-bone backdrop-blur hover:border-gold hover:text-gold transition-colors"
          >
            Falar com a gente
          </a>
        </div>
      </div>

      {/* hint inicial de scroll */}
      <div
        ref={hintRef}
        className="absolute inset-x-0 bottom-10 z-[2] flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-bone/70">
          Role para acelerar
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-gold/70 to-transparent" />
      </div>
    </section>
  );
}
