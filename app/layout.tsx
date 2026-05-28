import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import GrainOverlay from "@/components/ui/GrainOverlay";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nacional - Software House",
    template: "%s · Nacional - Software House",
  },
  description:
    "Engenharia de software brasileira inspirada na precisão e velocidade de Ayrton Senna. Sistemas críticos para logística, jurídico e saúde — decididos rápido, executados sem enrolação.",
  openGraph: {
    title: "Nacional Software House — Software para quem anda",
    description:
      "Existe um Brasil que anda. Decide, executa, acelera. Software para quem não tem tempo a perder.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full">
        <GrainOverlay />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
