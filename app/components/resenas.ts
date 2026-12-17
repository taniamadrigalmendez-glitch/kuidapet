// ============================================================
//  RESEÑAS DE GOOGLE
// ============================================================
//
// La nota, el número de reseñas y los textos se leen solos de la ficha
// de Google al compilar la web (scripts/resenas-google.mjs), y la web se
// recompila una vez al día (.github/workflows/recompilar-diario.yml).
//
// Los números de `respaldo` solo se usan si no hay clave de Google
// (por ejemplo, en tu ordenador) o si Google falla al compilar.
// Con `total: 0` el recuadro no se muestra.

import leido from "./resenas-google.json";

export type ResenaGoogle = {
  autor: string;
  autorUrl: string | null;
  nota: number | null;
  texto: string;
  idioma: string | null;
  fecha: string | null;
  url: string | null;
};

const respaldo = { nota: 5.0, total: 4 };

const PLACE_ID = "ChIJt9TZBK6tYQ0RO7lW5wPyuuI";

type Leido = {
  fuente: "google" | "manual";
  nota?: number | null;
  total?: number;
  mapsUrl?: string | null;
  reseñas?: ResenaGoogle[];
};

const datos = leido as Leido;
const deGoogle = datos.fuente === "google" && typeof datos.nota === "number";

export const resenas = {
  fuente: deGoogle ? ("google" as const) : ("manual" as const),
  nota: deGoogle ? (datos.nota as number) : respaldo.nota,
  total: deGoogle ? (datos.total ?? 0) : respaldo.total,
  lista: deGoogle ? (datos.reseñas ?? []) : ([] as ResenaGoogle[]),

  // Abre la ficha de KuidaPet en Google Maps.
  verUrl: datos.mapsUrl || `https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`,

  // Abre directamente la ventana para escribir una reseña.
  escribirUrl: "https://g.page/r/CTu5VucD8rriEBM/review",
};
