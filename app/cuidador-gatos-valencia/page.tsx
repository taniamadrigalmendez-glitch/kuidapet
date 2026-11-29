import type { Metadata } from "next";
import Link from "next/link";

const url = "https://kuidapet.es/cuidador-gatos-valencia";
const title = "Cat sitter en Valencia | Cuidador de gatos a domicilio | KuidaPet";
const description =
  "Cat sitter en Valencia (zona Avenida Pérez Galdós) y la Ribera Alta: cuidado de gatos a domicilio con visitas, medicación, fotos, vídeos e informe en cada visita.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet" },
};

const faqs = [
  {
    q: "¿Qué es un cat sitter y qué hace?",
    a: "Un cat sitter es una persona que cuida de tu gato en tu propia casa mientras tú estás fuera. Voy a tu domicilio para darle de comer, cambiarle el agua, limpiar el arenero, jugar con él, darle medicación si hace falta y enviarte fotos, vídeos e informe de cada visita.",
  },
  {
    q: "¿En qué zonas de Valencia cuidas gatos?",
    a: "En Valencia ciudad cuido gatos en la zona de la Avenida Pérez Galdós y alrededores. En Valencia ciudad solo ofrezco cuidado de gatos, no de perros. Si tu barrio queda cerca, escríbeme y lo miramos.",
  },
  {
    q: "¿Cuántas visitas al día necesita mi gato?",
    a: "Depende de cada gato. Para muchos gatos adultos basta con una visita al día, mientras que cachorros, gatos mayores o con medicación pueden necesitar más. Lo hablamos antes de empezar y lo ajustamos a su rutina.",
  },
  {
    q: "¿Cuánto cuesta un cuidador de gatos a domicilio?",
    a: "La visita estándar de 45-60 minutos cuesta 24 € e