"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { waLink } from "@/content/sections";

const LINKS = [
  { href: "/#virada", label: "Como funciona" },
  { href: "/#produtos", label: "Produtos" },
  { href: "/logistica", label: "Logística · 30 anos" },
  { href: "/cases", label: "Cases" },
  { href: "/#manifesto", label: "Manifesto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const HIDE_THRESHOLD = 12; // px of movement before reacting
    const TOP_LOCK = 120; // never hide near the very top

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      setScrolled(y > 60);

      if (Math.abs(delta) > HIDE_THRESHOLD) {
        if (delta > 0 && y > TOP_LOCK) {
          setHidden(true);
          setOpen(false);
        } else if (delta < 0) {
          setHidden(false);
        }
        lastY.current = y;
      }

      if (y <= TOP_LOCK) setHidden(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]" : ""}`}
      >
        <div
          className="glass"
          style={{
            borderBottom: "1px solid var(--border-glass)",
            borderTop: "none",
            borderLeft: "none",
            borderRight: "none",
          }}
        >
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 md:px-10 py-3 md:py-4">
            <Link
              href="/"
              className="flex items-center group shrink-0"
              aria-label="Nacional Software House"
              onClick={() => setOpen(false)}
            >
              <Logo
                style={{
                  width: "clamp(110px, 14vw, 160px)",
                  height: "auto",
                  marginTop: -22,
                  marginBottom: -22,
                }}
              />
            </Link>

            <ul className="hidden md:flex items-center gap-6 lg:gap-8">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="nav-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone hover:border-[#25D366] hover:text-[#25D366] transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
              Falar no WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-glass)] text-bone hover:text-gold hover:border-gold transition-colors"
            >
              {open ? (
                <X strokeWidth={1.5} className="h-5 w-5" />
              ) : (
                <Menu strokeWidth={1.5} className="h-5 w-5" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <button
          aria-label="Fechar menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
        />
        <div
          className={`absolute top-[68px] inset-x-3 glass-strong rounded-2xl p-6 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <ul className="flex flex-col divide-y divide-white/5">
            {LINKS.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-mono text-xs uppercase tracking-[0.22em] text-bone hover:text-gold transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-gold/60">
                      0{i + 1}
                    </span>
                    {l.label}
                  </span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-[#072314] transition-colors hover:bg-[#1ebe5a]"
          >
            Falar no WhatsApp
          </a>
          <div className="mt-5 font-mono text-[10px] tracking-[0.22em] uppercase text-mute text-center">
            Resposta rápida · 24h úteis
          </div>
        </div>
      </div>
    </>
  );
}
