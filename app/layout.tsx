import type { Metadata } from "next";
import "./globals.css";
import LocalBusinessSchema from "./components/LocalBusinessSchema";

export const metadata: Metadata = {
  metadataBase: new URL("https://kuidapet.es"),

  // Verificación de propiedad en Bing Webmaster Tools.
  verification: {
    other: { "msvalidate.01": "3624D6FC1A6EE2436148F5BC3652C203" },
  },

  title:
    "KuidaPet | Cuidador de gatos y mascotas a domicilio en Valencia y la Ribera Alta",

  description:
    "Cuidado profesional de gatos, perros y pequeñas mascotas a domicilio. Visitas, administración de medicación, fotos, vídeos e informes en Alginet, Benifaió y la Ribera Alta (paseos en Alginet y Benifaió). En Valencia capital, cuidado de gatos a domicilio.",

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
    "paseador de perros Alginet",
    "paseador de perros Benifaió",
    "cuidado de gatos a domicilio Valencia",
  ],

  authors: [{ name: "KuidaPet" }],

  creator: "KuidaPet",

  openGraph: {
    title:
      "KuidaPet | Cuidador de gatos y mascotas a domicilio en Valencia y la Ribera Alta",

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
    <html lang="es">
      <body>
        {children}
        <LocalBusinessSchema />
      </body>
    </html>
  );
}