// ============================================================
//  PLAZAS DEL PASEO EN MANADA — edita solo este archivo
// ============================================================
//
// Para cada manada, cambia `ocupadas` cuando entre o salga un perro.
// Máximo de perros por grupo: `maximo` (3).
// `abierta: false` → se muestra como «Próximamente» (aún no hay grupo).
// Cambia también `actualizado` (formato "AAAA-MM-DD").

export type Manada = {
  zona: string;
  horario: string;
  ocupadas: number;
  maximo: number;
  abierta: boolean;
};

export const plazasManada = {
  actualizado: "2026-12-01",

  manadas: [
    { zona: "Alginet", horario: "10:30 a 11:45", ocupadas: 0, maximo: 3, abierta: true },
    { zona: "Benifaió", horario: "12:15 a 13:30", ocupadas: 0, maximo: 3, abierta: true },
    { zona: "Tarde (Alginet o Benifaió)", horario: "16:00 a 17:15", ocupadas: 0, maximo: 3, abierta: false },
  ] as Manada[],

  // Horario de julio y agosto (una sola manada, por el calor).
  verano: "En julio y agosto, por el calor, hay una sola manada de 7:30 a 8:45.",
};
