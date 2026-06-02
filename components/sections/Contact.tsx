"use client";

import { MapPin, Phone, ArrowUpRight, Navigation } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Tabs, { type TabItem } from "@/components/ui/Tabs";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { contact } from "@/content/sections";

const { tabs } = contact;

function Location() {
  const loc = tabs.location;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col">
        <h3 className="font-display text-3xl font-semibold tracking-tight">
          {loc.title}
        </h3>
        <p className="mt-5 max-w-[44ch] leading-relaxed text-[var(--muted)]">
          {loc.text}
        </p>

        <div className="mt-8 flex items-start gap-3">
          <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
          <div className="font-mono text-sm leading-relaxed text-[var(--fg)]">
            <span className="block">{loc.addressLine1}</span>
            <span className="block text-[var(--muted)]">{loc.addressLine2}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Quero conhecer a Nacional" />
          <Link
            href={loc.mapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Navigation size={16} />
            Como chegar
          </Link>
        </div>
      </div>

      <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <iframe
          src={loc.mapEmbed}
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Nacional Software House — Av. República Argentina, 2056, Curitiba/PR"
        />
      </div>
    </div>
  );
}

function Channels() {
  return (
    <div>
      <h3 className="font-display text-3xl font-semibold tracking-tight">
        {tabs.channels.title}
      </h3>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {tabs.channels.items.map((c) => (
          <Link
            key={c.kind}
            href={c.href}
            target="_blank"
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:-translate-y-1 hover:border-[var(--accent)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                {c.kind}
              </span>
              <ArrowUpRight
                size={16}
                className="text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]"
              />
            </div>
            <span className="mt-8 text-lg font-medium">{c.value}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const items: TabItem[] = [
    { id: "loc", label: "Localização", icon: <MapPin size={16} />, render: Location },
    { id: "channels", label: "Contato", icon: <Phone size={16} />, render: Channels },
  ];

  return (
    <section id="contato" className="border-t border-[var(--border)] py-28 md:py-40">
      <Container>
        <div className="max-w-[42ch]">
          <Reveal>
            <Eyebrow>{contact.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {contact.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg text-[var(--muted)]">{contact.subtitle}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <Tabs items={items} />
        </Reveal>
      </Container>
    </section>
  );
}
