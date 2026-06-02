import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { waLink, site } from "@/content/sections";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-bg-elevated pt-24 pb-10">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-center mb-8">
          <Logo style={{ width: "min(420px, 80vw)", height: "auto" }} />
        </div>

        <div className="divider-brand mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold mb-5">
              Contato
            </h4>
            <ul className="space-y-3 text-mute text-sm">
              <li>
                <a
                  href="mailto:contato@nacionalsoftware.com.br"
                  className="hover:text-bone transition-colors"
                >
                  contato@nacionalsoftware.com.br
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-bone transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-bone transition-colors"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                  WhatsApp · {site.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold mb-5">
              Produtos
            </h4>
            <ul className="space-y-3 text-mute text-sm">
              <li>
                <Link href="/cases#juridia" className="hover:text-bone transition-colors">
                  JuridIA · Jurídico
                </Link>
              </li>
              <li>
                <Link href="/logistica" className="hover:text-bone transition-colors">
                  TMS Nacional · Logística
                </Link>
              </li>
              <li>
                <Link href="/cases#health-voice" className="hover:text-bone transition-colors">
                  Health Voice · Saúde
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold mb-5">
              Navegar
            </h4>
            <ul className="space-y-3 text-mute text-sm">
              <li>
                <Link href="/#virada" className="hover:text-bone transition-colors">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/logistica" className="hover:text-bone transition-colors">
                  Logística · 30 anos
                </Link>
              </li>
              <li>
                <Link href="/cases" className="hover:text-bone transition-colors">
                  Cases de sucesso
                </Link>
              </li>
              <li>
                <Link href="/#contato" className="hover:text-bone transition-colors">
                  Falar com a gente
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-mute">
            © {year} Nacional Software House · Engenharia brasileira
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-mute">
            Software para quem anda
          </p>
        </div>
      </div>
    </footer>
  );
}
