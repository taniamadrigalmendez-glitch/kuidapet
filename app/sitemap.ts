import type { MetadataRoute } from "next";
import { barrios } from "./cuidador-gatos-valencia/barrios";
import { guias } from "./guias/guias";
import { pueblosRibera } from "./components/pueblosRibera";

export const dynamic = "force-static";

const base = "https://kuidapet.es";

// Al crear una página nueva, añádela aquí con la fecha de su último cambio.
const paginas: { ruta: string; lastModified: string; priority: number }[] = [
  { ruta: "/", lastModified: "2026-11-29", priority: 1.0 },
  { ruta: "/cuidador-gatos-valencia", lastModified: "2026-11-29", priority: 0.9 },
  { ruta: "/cuidador-gatos-alginet", lastModified: "2026-11-29", priority: 0.9 },
  { ruta: "/cuidador-gatos-benifaio", lastModified: "2026-11-29", priority: 0.9 },
  { ruta: "/cuidador-mascotas-alginet", lastModified: "2026-11-29", priority: 0.8 },
  { ruta: "/cuidador-mascotas-benifaio", lastModified: "2026-11-29", priority: 0.8 },
  { ruta: "/cuidador-mascotas-ribera-alta", lastModified: "2026-11-30", priority: 0.8 },
  { ruta: "/alojamiento-perros-alginet", lastModified: "2026-12-17", priority: 0.9 },
  { ruta: "/cuidador-perros-alginet", lastModified: "2026-12-17", priority: 0.8 },
  { ruta: "/cuidador-perros-benifaio", lastModified: "2026-11-29", priority: 0.8 },
  { ruta: "/paseador-perros-alginet", lastModified: "2026-11-29", priority: 0.8 },
  { ruta: "/paseador-perros-benifaio", lastModified: "2026-11-29", priority: 0.8 },
  { ruta: "/paseo-perros-grupo-alginet-benifaio", lastModified: "2026-11-30", priority: 0.9 },
  { ruta: "/en/cat-sitter-valencia", lastModified: "2026-11-30", priority: 0.8 },
  { ruta: "/condiciones-de-reserva", lastModified: "2026-11-29", priority: 0.5 },
];

const paginasGuias = [
  { ruta: "/guias", lastModified: "2026-11-30", priority: 0.6 },
  ...guias.map((g) => ({ ruta: `/guias/${g.slug}`, lastModified: g.fecha, priority: 0.6 })),
];

const paginasPueblos = pueblosRibera.map((p) => ({
  ruta: `/cuidador-gatos-${p.slug}`,
  lastModified: "2026-11-30",
  priority: 0.8,
}));

const paginasBarrios = barrios.map((b) => ({
  ruta: `/cuidador-gatos-valencia/${b.slug}`,
  lastModified: "2026-11-29",
  priority: 0.8,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return [...paginas, ...paginasPueblos, ...paginasBarrios, ...paginasGuias].map((p) => ({
    url: `${base}${p.ruta}`,
    lastModified: p.lastModified,
    priority: p.priority,
  }));
}
