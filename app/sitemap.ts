import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://kuidapet.es";

// Al crear una página nueva, añádela aquí con la fecha de su último cambio.
const paginas: { ruta: string; lastModified: string; priority: number }[] = [
  { ruta: "/", lastModified: "2026-11-29", priority: 1.0 },
  { ruta: "/cuidador-gatos-valencia", lastModified: "2026-11-29", priority: 0.9 },
  { ruta: "/cuidador-mascotas-alginet", lastModified: "2026-11-28", priority: 0.8 },
  { ruta: "/cuidador-mascotas-benifaio", lastModified: "2026-11-28", priority: 0.8 },
  { ruta: "/cuidador-mascotas-ribera-alta", lastModified: "2026-11-29", priority: 0.8 },
  { ruta: "/cuidador-perros-alginet", lastModified: "2026-11-28", priority: 0.8 },
  { ruta: "/cuidador-perros-benifaio", lastModified: "2026-11-28", priority: 0.8 },
  { ruta: "/paseador-perros-alginet", lastModified: "2026-11-28", priority: 0.8 },
  { ruta: "/paseador-perros-benifaio", lastModified: "2026-11-28", priority: 0.8 },
  { ruta: "/condiciones-de-reserva", lastModified: "2026-11-29", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map((p) => ({
    url: `${base}${p.ruta}`,
    lastModified: p.lastModified,
    priority: p.priority,
  }));
}
