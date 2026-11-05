import type { Metadata, Viewport } from "next";
import { League_Spartan, Montserrat } from "next/font/google";
import "./globals.css";
import {
  EMAIL,
  LOGO_SRC,
  PHONE_TEL,
  WA_DISPLAY,
  sedes,
  mapEmbedSrc,
} from "@/lib/site-data";
import { SedeProvider } from "@/lib/sede-context";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

// Tipografías del brand book: League Spartan para titulares, Montserrat para texto e interfaz.
const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl = "https://www.labalinera.com.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Almacén La Balinera — Rodamientos, retenedores y chumaceras en Sincelejo",
    template: "%s | Almacén La Balinera",
  },
  description:
    "Más de 40 años surtiendo al sector industrial, agrícola, automotriz y de motocicletas en Sucre, Córdoba, Bolívar y Magdalena. Cotiza por WhatsApp.",
  keywords: [
    "rodamientos Sincelejo",
    "balineras Sucre",
    "chumaceras Sincelejo",
    "retenedores Sincelejo",
    "rodamientos Sucre",
  ],
  openGraph: {
    title: "Almacén La Balinera — Rodamientos, retenedores y chumaceras en Sincelejo",
    description:
      "Más de 40 años surtiendo al sector industrial, agrícola, automotriz y de motocicletas en Sucre, Córdoba, Bolívar y Magdalena.",
    url: siteUrl,
    siteName: "Almacén La Balinera",
    locale: "es_CO",
    type: "website",
    images: [{ url: LOGO_SRC, width: 900, height: 300, alt: "Almacén La Balinera" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e270e",
};

function localBusinessJsonLd() {
  return sedes.map((sede) => ({
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: `Almacén La Balinera — ${sede.name}`,
    image: `${siteUrl}${LOGO_SRC}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${sede.address} (${sede.reference})`,
      addressLocality: "Sincelejo",
      addressRegion: "Sucre",
      addressCountry: "CO",
    },
    telephone: PHONE_TEL,
    email: EMAIL,
    url: siteUrl,
    sameAs: [`https://wa.me/${WA_DISPLAY.replace(/\s/g, "")}`],
    hasMap: mapEmbedSrc(sede.mapQuery),
  }));
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = localBusinessJsonLd();

  return (
    <html lang="es" className={`${leagueSpartan.variable} ${montserrat.variable} antialiased`}>
      <body className="bg-white font-sans text-carbon">
        {jsonLd.map((entry, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
          />
        ))}
        <SedeProvider>
          <div className="flex min-h-dvh w-full flex-col overflow-x-clip bg-white">
            <TopBar />
            <Header />
            <main id="contenido" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingActions />
          </div>
        </SedeProvider>
      </body>
    </html>
  );
}
