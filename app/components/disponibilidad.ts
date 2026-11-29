// ============================================================
//  DISPONIBILIDAD DEL CALENDARIO — edita solo este archivo
// ============================================================
//
// Estados posibles:
//   "disponible"    → verde
//   "pocas"         → ámbar (pocas plazas)
//   "completo"      → rojo
//   "no-disponible" → gris (vacaciones, baja, días que no trabajas…)
//
// Los días que no aparezcan en ningún rango se muestran como
// `estadoPorDefecto`. Las fechas van en formato "AAAA-MM-DD" y los
// rangos incluyen el primer y el último día.

export type Estado = "disponible" | "pocas" | "completo" | "no-disponible";

export const disponibilidad = {
  // Fecha que se muestra como «Actualizado el…». Cámbiala al editar.
  actualizado: "2026-11-29",

  // Aviso opcional encima del calendario. Pon null para quitarlo.
  // Ejemplo: "Agenda en pausa temporalmente. Escríbeme para reservar a partir de enero."
  aviso: "Plazas limitadas durante diciembre. Escríbeme para confirmar tus fechas." as string | null,

  estadoPorDefecto: "disponible" as Estado,

  rangos: [
    { desde: "2026-12-01", hasta: "2026-12-31", estado: "pocas" },
  ] as { desde: string; hasta: string; estado: Estado }[],
};
