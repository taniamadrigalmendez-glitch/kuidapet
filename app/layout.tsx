import type { Metadata } from "next";
import { Onest, Nunito } from "next/font/google";
import "./globals.css";
import LocalBusinessSchema from "./components/LocalBusinessSchema";
import Cabecera from "./components/home/Cabecera";
import PiePagina, { BotonWhatsApp } from "./components/home/PiePagina";
import OrigenWhatsApp from "./components/OrigenWhatsApp";

// Letra de la portada nueva (se descarga en la compilación; el navegador no llama a Google).
const onest = Onest({ subsets: ["latin"], variable: "--font-onest", display: "swap" });
// Letra redondeada para los títulos.
const nunito = Nunito({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-redonda", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kuidapet.es"),

  // Verificación de propiedad en Bing Webmaster Tools.
  verification: {
    other: { "msvalidate.01": "3624D6FC1A6EE2436148F5BC3652C203" },
  },

  title:
    "Cuidador de gatos y mascotas en Valencia y Ribera Alta | KuidaPet",

  description:
    "Cuidado de gatos, perros y pequeñas mascotas a domicilio en Alginet, Benifaió y la Ribera Alta, y de gatos en Valencia capital. Medicación, fotos e informe.",

  keywords: [
    "cuidado de mascotas",
    "cuidado de mascotas a domicilio",
    "cuidador de gatos Valencia",
    "cuidado de gatos Valencia",
    "cat sitter Valencia",
    "cat sitter a domicilio Valencia",
    "cuidador de perros Alginet",
    "cuidador de mascotas Benifaió",
    "cuidado de mascotas Ribera Alta",
    "administración de medicación mascotas",
    "alojamiento perros Alginet",
    "residencia canina sin jaulas",
    "cuidado de gatos a domicilio Valencia",
  ],

  authors: [{ name: "KuidaPet" }],

  creator: "KuidaPet",

  openGraph: {
    title:
      "Cuidador de gatos y mascotas en Valencia y Ribera Alta | KuidaPet",

    description:
      "Visitas a domicilio para gatos, perros y pequeñas mascotas. Medicación, fotos, vídeos, informes y riego de plantas incluido.",

    siteName: "KuidaPet",

    images: ["/logo-kuidapet.png"],

    locale: "es_ES",

    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${onest.variable} ${nunito.variable}`}>
      <body>
        <Cabecera />
        {children}
        <PiePagina />
        <BotonWhatsApp />
        <OrigenWhatsApp />
        <LocalBusinessSchema />
      </body>
    </html>
  );
}