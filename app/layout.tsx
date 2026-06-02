import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import GrainOverlay from "@/components/ui/GrainOverlay";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import { SITE, SITE_URL, absoluteUrl } from "@/lib/site";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nacional Software House — Software para quem anda",
    template: "%s · Nacional Software House",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  keywords: [
    "software house",
    "desenvolvimento de software",
    "software sob medida",
    "software para logística",
    "software jurídico",
    "software para saúde",
    "Curitiba",
    "Nacional Software",
    "automação",
    "TMS",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nacional Software House — Software para quem anda",
    description:
      "Existe um Brasil que anda. Decide, executa, acelera. Software sob medida para quem não tem tempo a perder.",
    url: SITE_URL,
    siteName: SITE.name,
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nacional Software House — Software para quem anda",
    description:
      "Software sob medida para logística, jurídico e saúde. Decide, executa, acelera.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a131e",
  colorScheme: "dark",
};

/** Dados estruturados (Schema.org) — ajudam o Google e os assistentes de IA
 *  a entenderem quem é a empresa, onde fica e como contatar. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  alternateName: SITE.shortName,
  url: SITE_URL,
  description: SITE.description,
  email: SITE.email,
  slogan: SITE.tagline,
  logo: absoluteUrl("/logo/nacional-logo.svg"),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. República Argentina, 2056 — 13º andar",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    postalCode: "80620-010",
    addressCountry: "BR",
  },
  areaServed: "BR",
  knowsAbout: [
    "Desenvolvimento de software sob medida",
    "Logística",
    "Software jurídico",
    "Software para saúde",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <GrainOverlay />
        <LenisProvider>{children}</LenisProvider>
        <WhatsAppFab />
      </body>
    </html>
  );
}
