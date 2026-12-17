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
    "Cuidador de mascotas en Alginet y Ribera Alta | KuidaPet",

  description:
    "Visitas a gatos, perros y pequeñas mascotas en Alginet, Benifaió y la Ribera Alta, alojamiento de perros sin jaulas en Alginet y gatos en Valencia capital.",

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
      "Cuidador de mascotas en Alginet y Ribera Alta | KuidaPet",

    description:
      "Visitas a domicilio en la Ribera Alta, alojamiento de perros sin jaulas en Alginet y gatos en Valencia capital. Fotos, vídeos e informe en cada servicio.",

    siteName: "KuidaPet",

    images: [{ url: "/fotos/piso/tres-perros.jpg", width: 1600, height: 900, alt: "Tres perros pequeños juntos en el salón del piso" }],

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