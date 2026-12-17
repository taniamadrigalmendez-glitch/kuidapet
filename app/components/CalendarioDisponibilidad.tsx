"use client";

import { useState, useSyncExternalStore } from "react";
import { disponibilidad, PLAZAS_MAXIMAS, type Plazas } from "./disponibilidad";

// Calendario de plazas libres para la estancia de perros en el piso de Alginet.
type Estado = "disponible" | "pocas" | "completo" | "no-disponible";

const WHATSAPP = "34654533971";
const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];
const DIAS = ["L", "M", "X", "J", "V", "S", "D"];
// Cuántos meses hacia delante se pueden consultar con las flechas.
const MESES_ADELANTE = 3;

const estilos: Record<Estado | "pasado", { celda: string; texto: string }> = {
  disponible: { celda: "bg-green-50 text-green-900 border-green-200 hover:bg-green-100", texto: "libre" },
  pocas: { celda: "bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100", texto: "plazas" },
  completo: { celda: "bg-red-50 text-red-900 border-red-200", texto: "lleno" },
  "no-disponible": { celda: "bg-gray-100 text-gray-400 border-gray-200 line-through", texto: "—" },
  pasado: { celda: "bg-white text-gray-300 border-gray-100", texto: "" },
};

const leyenda: { estado: Estado; nombre: string }[] = [
  { estado: "disponible", nombre: `${PLAZAS_MAXIMAS} plazas libres` },
  { estado: "pocas", nombre: "Quedan 1 o 2 plazas" },
  { estado: "completo", nombre: "Completo" },
  { estado: "no-disponible", nombre: "No disponible" },
];

const clave = (a: number, m: number, d: number) =>
  `${a}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

function plazasDe(fecha: string): Plazas {
  for (const r of disponibilidad.rangos) {
    if (fecha >= r.desde && fecha <= r.hasta) return r.plazas;
  }
  return disponibilidad.plazasPorDefecto;
}

function estadoDe(plazas: Plazas): Estado {
  if (plazas === "no-disponible") return "no-disponible";
  if (plazas <= 0) return "completo";
  return plazas >= PLAZAS_MAXIMAS ? "disponible" : "pocas";
}

// Texto pequeño de cada día: «3 libres», «2 plazas», «1 plaza», «lleno», «—».
function textoDe(plazas: Plazas, estado: Estado) {
  if (typeof plazas === "number" && plazas > 0) {
    return plazas >= PLAZAS_MAXIMAS ? `${plazas} libres` : `${plazas} ${plazas === 1 ? "plaza" : "plazas"}`;
  }
  return estilos[estado].texto;
}

function fechaLarga(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

const sinSuscripcion = () => () => {};

function Mes({ anio, mes, hoyClave }: { anio: number; mes: number; hoyClave: string }) {
  const diasMes = new Date(anio, mes + 1, 0).getDate();
  const huecos = (new Date(anio, mes, 1).getDay() + 6) % 7; // lunes = 0

  return (
    <div>
      <h3 className="mb-3 text-center text-lg font-semibold capitalize">
        {MESES[mes]} {anio}
      </h3>
      <div className="mb-1 grid grid-cols-7 gap-1.5 text-center text-xs text-gray-500">
        {DIAS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: huecos }, (_, i) => (
          <div key={`h${i}`} />
        ))}
        {Array.from({ length: diasMes }, (_, i) => {
          const dia = i + 1;
          const fecha = clave(anio, mes, dia);
          const pasado = hoyClave !== "" && fecha < hoyClave;
          const plazas = plazasDe(fecha);
          const estado = estadoDe(plazas);
          const e = estilos[pasado ? "pasado" : estado];
          const texto = pasado ? "" : textoDe(plazas, estado);
          const finde = (huecos + i) % 7 >= 5;
          const esHoy = fecha === hoyClave;
          const reservable = !pasado && (estado === "disponible" || estado === "pocas");
          const clases = `flex aspect-square flex-col items-center justify-center rounded-lg border text-sm ${e.celda} ${
            finde ? "font-semibold" : ""
          } ${esHoy ? "ring-2 ring-sky-500 ring-offset-1" : ""}`;
          const etiqueta = `${fechaLarga(fecha)}: ${pasado ? "día pasado" : texto}`;
          const contenido = (
            <>
              <span>{dia}</span>
              {texto && <span className="text-[10px] leading-none opacity-80">{texto}</span>}
            </>
          );

          return reservable ? (
            <a
              key={fecha}
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                `Hola, ¿tienes plaza en tu piso para mi perro a partir del ${fechaLarga(fecha)}?`,
              )}`}
              target="_blank"
              rel="noopener"
              aria-label={`${etiqueta}. Consultar por WhatsApp`}
              className={`${clases} transition-colors`}
            >
              {contenido}
            </a>
          ) : (
            <div key={fecha} aria-label={etiqueta} className={clases}>
              {contenido}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CalendarioDisponibilidad() {
  // «Hoy» se calcula en el navegador, porque la web es estática:
  // al generar la página no hay fecha, y al cargarla se usa la del visitante.
  const hoyClave = useSyncExternalStore(
    sinSuscripcion,
    () => {
      const d = new Date();
      return clave(d.getFullYear(), d.getMonth(), d.getDate());
    },
    () => "",
  );
  const [desplazamiento, setDesplazamiento] = useState(0);

  const base = new Date(`${hoyClave || disponibilidad.actualizado}T12:00:00`);
  const meses = [0, 1].map((n) => {
    const d = new Date(base.getFullYear(), base.getMonth() + desplazamiento + n, 1);
    return { anio: d.getFullYear(), mes: d.getMonth() };
  });

  const boton = "rounded-lg border border-gray-200 bg-white px-3 py-1 text-lg disabled:opacity-30";

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:max-w-3xl">
      {disponibilidad.aviso && (
        <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {disponibilidad.aviso}
        </p>
      )}

      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setDesplazamiento((d) => Math.max(0, d - 1))}
          disabled={desplazamiento === 0}
          aria-label="Mes anterior"
          className={boton}
        >
          ‹
        </button>
        <span className="text-sm text-gray-500">Plazas por noche en mi piso</span>
        <button
          type="button"
          onClick={() => setDesplazamiento((d) => Math.min(MESES_ADELANTE, d + 1))}
          disabled={desplazamiento === MESES_ADELANTE}
          aria-label="Mes siguiente"
          className={boton}
        >
          ›
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-2" aria-live="polite">
        <Mes anio={meses[0].anio} mes={meses[0].mes} hoyClave={hoyClave} />
        <div className="hidden md:block">
          <Mes anio={meses[1].anio} mes={meses[1].mes} hoyClave={hoyClave} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600">
        {leyenda.map((l) => (
          <span key={l.estado} className="inline-flex items-center gap-1.5">
            <span className={`inline-block h-3.5 w-3.5 rounded border ${estilos[l.estado].celda}`} />
            {l.nombre}
          </span>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-600">
        Como máximo {PLAZAS_MAXIMAS} perros a la vez. Pulsa un día con plaza para consultarlo por WhatsApp.
      </p>
      <p className="mt-1 text-xs text-gray-400">
        Actualizado el {fechaLarga(disponibilidad.actualizado)}
      </p>
    </div>
  );
}
