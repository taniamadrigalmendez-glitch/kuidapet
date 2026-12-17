// ============================================================
//  PLAZAS LIBRES EN EL PISO (estancia de perros) — edita solo este archivo
// ============================================================
//
// El calendario muestra solo la estancia en el piso de Alginet. Las visitas a
// domicilio no salen aquí: se confirman por WhatsApp.
//
// En cada rango pon cuántas plazas quedan libres esas noches:
//   3, 2 o 1        → plazas libres
//   0               → completo
//   "no-disponible" → vacaciones o días que no acepto perros
//
// Los días que no estén en ningún rango tienen `plazasPorDefecto`.
// Fechas en formato "AAAA-MM-DD"; los rangos incluyen el primer y el último día.
// Si dos rangos se pisan, manda el primero de la lista.

export type Plazas = number | "no-disponible";

export const PLAZAS_MAXIMAS = 3;

export const disponibilidad = {
  // Fecha que se muestra como «Actualizado el…». Cámbiala al editar.
  actualizado: "2026-12-17",

  // Aviso opcional encima del calendario. Pon null para quitarlo.
  aviso: "Navidad completa del 20 al 31 de diciembre. Desde el 2 de enero quedan 2 plazas." as string | null,

  plazasPorDefecto: 3 as Plazas,

  rangos: [
    { desde: "2026-12-20", hasta: "2026-12-31", plazas: 0 },
    { desde: "2027-01-01", hasta: "2027-03-31", plazas: 2 },
  ] as { desde: string; hasta: string; plazas: Plazas }[],
};
