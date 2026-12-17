// Lee la nota y las reseñas de la ficha de Google de KuidaPet (API Places, versión nueva)
// y las guarda en app/components/resenas-google.json antes de compilar la web.
//
// La clave se lee de la variable de entorno GOOGLE_PLACES_API_KEY: en Cloudflare Pages
// es un secreto del proyecto. Nunca se escribe en el código.
//
// Sin clave, o si Google falla, se escribe un archivo "manual" y la web usa los números
// puestos a mano en app/components/resenas.ts. Así la web se publica igualmente.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const PLACE_ID = "ChIJt9TZBK6tYQ0RO7lW5wPyuuI";
const SALIDA = fileURLToPath(new URL("../app/components/resenas-google.json", import.meta.url));

function guardar(datos) {
  writeFileSync(SALIDA, JSON.stringify(datos, null, 2) + "\n");
}

const clave = process.env.GOOGLE_PLACES_API_KEY?.trim();

if (!clave) {
  console.log("[reseñas] Sin GOOGLE_PLACES_API_KEY: se usan los datos puestos a mano.");
  guardar({ fuente: "manual" });
  process.exit(0);
}

try {
  const respuesta = await fetch(
    `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=es&regionCode=ES`,
    {
      headers: {
        "X-Goog-Api-Key": clave,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
      },
      signal: AbortSignal.timeout(15000),
    },
  );

  if (!respuesta.ok) {
    // El cuerpo del error de Google no incluye la clave.
    throw new Error(`Google respondió ${respuesta.status}: ${(await respuesta.text()).slice(0, 300)}`);
  }

  const lugar = await respuesta.json();

  const reseñas = (lugar.reviews ?? [])
    .map((r) => {
      // Texto tal y como lo escribió la persona (sin traducir ni recortar).
      const texto = r.originalText?.text ?? r.text?.text ?? "";
      return {
        autor: r.authorAttribution?.displayName ?? "Usuario de Google",
        autorUrl: r.authorAttribution?.uri ?? null,
        nota: r.rating ?? null,
        texto,
        idioma: r.originalText?.languageCode ?? r.text?.languageCode ?? null,
        fecha: r.publishTime ?? null,
        url: r.googleMapsUri ?? null,
      };
    })
    .filter((r) => r.texto.trim() !== "");

  const datos = {
    fuente: "google",
    leido: new Date().toISOString(),
    nota: typeof lugar.rating === "number" ? lugar.rating : null,
    total: typeof lugar.userRatingCount === "number" ? lugar.userRatingCount : 0,
    mapsUrl: lugar.googleMapsUri ?? null,
    reseñas,
  };

  guardar(datos);
  console.log(`[reseñas] Google: ${datos.nota} con ${datos.total} reseñas; ${reseñas.length} con texto guardadas.`);
} catch (error) {
  console.warn(`[reseñas] AVISO: no se pudieron leer las reseñas de Google (${error.message}).`);
  console.warn("[reseñas] Se usan los datos puestos a mano en app/components/resenas.ts.");
  guardar({ fuente: "manual" });
}
