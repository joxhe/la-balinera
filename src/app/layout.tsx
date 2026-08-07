import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  EMAIL,
  LOGO_SRC,
  PHONE_TEL,
  WA_DISPLAY,
  sedes,
  mapEmbedSrc,
} from "@/lib/site-data";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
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
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e6e3a",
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
    <html lang="es" className={`${plusJakarta.variable} antialiased`}>
      <body className="bg-white font-sans text-ink">
        {jsonLd.map((entry, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
          />
        ))}
        {children}
      </body>
    </html>
  );
}
