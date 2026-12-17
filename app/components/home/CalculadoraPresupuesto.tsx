"use client";

// Calculadora de presupuesto orientativo. Usa los mismos precios que el resto de la web.
// Si cambian las tarifas, actualiza PRECIOS (y pagos.ts / pueblosRibera.ts, que ya se importan).

import Link from "next/link";
import { useMemo, useState } from "react";
import { SENAL, PREVISITA, NOCHE, NOCHE_ESPECIAL, DIA_EXCLUSIVA, PLAZAS_ALOJAMIENTO } from "../pagos";
import { pueblosRibera } from "../pueblosRibera";

const PRECIOS = {
  gatos: { estandar: 24, ampliada: 35, medicacion: 38, compania: 90, incluidas: 3, extra: 3 },
  perros: { estandar: 25, ampliada: 36, medicacion: 38, compania: 90, incluidas: 1, extra: 8 },
  estancia: { normal: NOCHE, especial: NOCHE_ESPECIAL, exclusiva: DIA_EXCLUSIVA },
  medCompleja: 3,
};

type Zona = { id: string; nombre: string; sup: number; perros: boolean };

const ZONAS: Zona[] = [
  { id: "alginet", nombre: "Alginet", sup: 0, perros: true },
  { id: "benifaio", nombre: "Benifaió", sup: 0, perros: true },
  { id: "valencia", nombre: "Valencia capital (gatos a domicilio)", sup: 0, perros: false },
  ...pueblosRibera.map((p) => ({ id: p.slug, nombre: p.nombre, sup: p.sup, perros: true })),
];

type Servicio = "gatos" | "perros" | "estancia";
type TipoEstancia = "normal" | "especial" | "exclusiva";

const TIPOS_ESTANCIA: { id: TipoEstancia; nombre: string }[] = [
  { id: "normal", nombre: `Estancia normal (${NOCHE} € la noche)` },
  { id: "especial", nombre: `Necesidades especiales (${NOCHE_ESPECIAL} € la noche)` },
  { id: "exclusiva", nombre: `En exclusiva, sin otros perros (${DIA_EXCLUSIVA} € el día)` },
];
type Tipo = "estandar" | "ampliada" | "medicacion" | "compania";

const TIPOS: { id: Tipo; nombre: string }[] = [
  { id: "estandar", nombre: "Visita estándar (50 min)" },
  { id: "ampliada", nombre: "Visita ampliada (75-90 min)" },
  { id: "medicacion", nombre: "Plan medicación (2 visitas de 30 min al día)" },
  { id: "compania", nombre: "Compañía prolongada (4 horas)" },
];

const euros = (n: number) => `${n.toLocaleString("es-ES")} €`;

function Contador({ etiqueta, valor, min, max, onChange }: { etiqueta: string; valor: number; min: number; max: number; onChange: (n: number) => void }) {
  const boton = "h-10 w-10 rounded-full border border-gray-300 text-lg font-bold text-gray-700 hover:border-green-500 hover:text-green-700 disabled:opacity-30";
  return (
    <div>
      <span className="block text-sm font-semibold text-gray-700 mb-1">{etiqueta}</span>
      <div className="flex items-center gap-3">
        <button type="button" className={boton} onClick={() => onChange(Math.max(min, valor - 1))} disabled={valor <= min} aria-label={`Restar: ${etiqueta}`}>−</button>
        <span className="min-w-8 text-center text-lg font-semibold" aria-live="polite">{valor}</span>
        <button type="button" className={boton} onClick={() => onChange(Math.min(max, valor + 1))} disabled={valor >= max} aria-label={`Sumar: ${etiqueta}`}>+</button>
      </div>
    </div>
  );
}

function Opciones<T extends string>({ etiqueta, valor, opciones, onChange }: { etiqueta: string; valor: T; opciones: { id: T; nombre: string; deshabilitada?: boolean }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="block text-sm font-semibold text-gray-700 mb-2">{etiqueta}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <button
            key={o.id}
            type="button"
            disabled={o.deshabilitada}
            aria-pressed={valor === o.id}
            onClick={() => onChange(o.id)}
            className={
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 " +
              (valor === o.id ? "border-green-600 bg-green-600 text-white" : "border-gray-300 bg-white text-gray-700 hover:border-green-500")
            }
          >
            {o.nombre}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function CalculadoraPresupuesto() {
  const [zonaId, setZonaId] = useState("alginet");
  const [servicioElegido, setServicio] = useState<Servicio>("gatos");
  const [tipo, setTipo] = useState<Tipo>("estandar");
  const [dias, setDias] = useState(7);
  const [visitasDia, setVisitasDia] = useState(1);
  const [mascotas, setMascotas] = useState(1);
  const [medCompleja, setMedCompleja] = useState(false);
  const [primeraVez, setPrimeraVez] = useState(true);
  const [tipoEstancia, setTipoEstancia] = useState<TipoEstancia>("normal");

  const zona = ZONAS.find((z) => z.id === zonaId) ?? ZONAS[0];
  // Las visitas a perros no llegan a Valencia capital; la estancia es en mi piso, para cualquier zona.
  const servicio: Servicio = servicioElegido === "perros" && !zona.perros ? "gatos" : servicioElegido;

  const maxMascotas = servicio === "gatos" ? 8 : servicio === "perros" ? 4 : tipoEstancia === "exclusiva" ? 1 : PLAZAS_ALOJAMIENTO;
  const mascotasVisibles = Math.min(mascotas, maxMascotas);

  const r = useMemo(() => {
    const lineas: { texto: string; importe: number }[] = [];
    let unidades = 0; // visitas o noches

    if (servicio === "estancia") {
      const precio = PRECIOS.estancia[tipoEstancia];
      const unidad = tipoEstancia === "exclusiva" ? "día" : "noche";
      unidades = dias;
      lineas.push({ texto: `${dias} ${unidad}${dias > 1 ? "s" : ""} × ${mascotasVisibles} perro${mascotasVisibles > 1 ? "s" : ""} (${euros(precio)} cada ${unidad})`, importe: precio * dias * mascotasVisibles });
    } else {
      const t = PRECIOS[servicio];
      const porDia = tipo === "medicacion" ? 2 : tipo === "compania" ? 1 : visitasDia;
      unidades = dias * porDia;
      const nombreTipo = TIPOS.find((x) => x.id === tipo)!.nombre;
      if (tipo === "medicacion") {
        lineas.push({ texto: `Plan medicación: ${dias} día${dias > 1 ? "s" : ""} × ${euros(t.medicacion)}`, importe: dias * t.medicacion });
      } else {
        lineas.push({ texto: `${unidades} × ${nombreTipo} (${euros(t[tipo])})`, importe: unidades * t[tipo] });
      }
      const extra = Math.max(0, mascotasVisibles - t.incluidas);
      if (extra > 0) {
        const quien = servicio === "gatos" ? "mascota" : "perro";
        lineas.push({ texto: `${extra} ${quien}${extra > 1 ? "s" : ""} adicional${extra > 1 ? "es" : ""}: +${euros(t.extra)} por visita`, importe: extra * t.extra * unidades });
      }
      if (medCompleja && tipo !== "medicacion") {
        lineas.push({ texto: `Medicación compleja: +${euros(PRECIOS.medCompleja)} por visita`, importe: PRECIOS.medCompleja * unidades });
      }
    }

    if (zona.sup > 0 && servicio !== "estancia") {
      lineas.push({ texto: `Desplazamiento a ${zona.nombre}: +${euros(zona.sup)} por visita`, importe: zona.sup * unidades });
    }
    if (primeraVez && servicio !== "estancia") {
      lineas.push({ texto: "Pre-visita y entrega de llaves (solo la primera vez)", importe: PREVISITA });
    }
    const total = lineas.reduce((s, l) => s + l.importe, 0);
    return { lineas, total, unidades };
  }, [servicio, tipo, tipoEstancia, dias, visitasDia, mascotasVisibles, medCompleja, primeraVez, zona]);

  const resumen = [
    `Zona: ${zona.nombre}`,
    servicio === "estancia"
      ? `Servicio: estancia en tu piso, ${TIPOS_ESTANCIA.find((x) => x.id === tipoEstancia)!.nombre}, ${dias} noche(s), ${mascotasVisibles} perro(s)`
      : `Servicio: ${servicio === "gatos" ? "gatos y pequeñas mascotas" : "perros"}, ${TIPOS.find((x) => x.id === tipo)!.nombre}, ${dias} día(s)` +
        (tipo === "estandar" || tipo === "ampliada" ? `, ${visitasDia} visita(s) al día` : "") +
        `, ${mascotasVisibles} mascota(s)` + (medCompleja && tipo !== "medicacion" ? ", medicación compleja" : ""),
    `Total orientativo: ${euros(r.total)}`,
  ].join("\n");
  const whatsapp =
    "https://wa.me/34654533971?text=" +
    encodeURIComponent(`Hola, he calculado un presupuesto en la web de KuidaPet:\n${resumen}\n¿Tienes disponibilidad? Mis fechas son: `);

  return (
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
      <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="calc-zona" className="block text-sm font-semibold text-gray-700 mb-2">¿Dónde vives?</label>
          <select
            id="calc-zona"
            value={zonaId}
            onChange={(e) => setZonaId(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base focus:border-green-500 focus:outline-none"
          >
            {ZONAS.map((z) => (
              <option key={z.id} value={z.id}>{z.nombre}</option>
            ))}
          </select>
        </div>

        <Opciones<Servicio>
          etiqueta="¿Qué necesitas?"
          valor={servicio}
          onChange={(v) => { setServicio(v); setMascotas(1); }}
          opciones={[
            { id: "gatos", nombre: "Gatos y pequeñas mascotas" },
            { id: "perros", nombre: "Visitas a perros", deshabilitada: !zona.perros },
            { id: "estancia", nombre: "Estancia de perros en mi piso" },
          ]}
        />
        {!zona.perros && (
          <p className="-mt-3 text-xs text-gray-500">
            En Valencia capital las visitas a domicilio son solo para gatos. Tu perro sí puede quedarse en mi piso de Alginet.
          </p>
        )}

        {servicio !== "estancia" ? (
          <>
            <Opciones<Tipo> etiqueta="Tipo de visita" valor={tipo} onChange={setTipo} opciones={TIPOS} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              <Contador etiqueta="Días" valor={dias} min={1} max={60} onChange={setDias} />
              {(tipo === "estandar" || tipo === "ampliada") && (
                <Contador etiqueta="Visitas al día" valor={visitasDia} min={1} max={3} onChange={setVisitasDia} />
              )}
              <Contador etiqueta={servicio === "gatos" ? "Mascotas" : "Perros"} valor={mascotasVisibles} min={1} max={maxMascotas} onChange={setMascotas} />
            </div>
            {tipo !== "medicacion" && (
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked={medCompleja} onChange={(e) => setMedCompleja(e.target.checked)} className="mt-1 h-4 w-4 accent-green-600" />
                <span>
                  <strong>Medicación compleja</strong> (pastilla directa en la boca, insulina o varias medicaciones). La
                  sencilla está incluida.
                </span>
              </label>
            )}
          </>
        ) : (
          <>
            <Opciones<TipoEstancia> etiqueta="Tipo de estancia" valor={tipoEstancia} onChange={setTipoEstancia} opciones={TIPOS_ESTANCIA} />
            <div className="grid grid-cols-2 gap-5">
              <Contador etiqueta={tipoEstancia === "exclusiva" ? "Días" : "Noches"} valor={dias} min={1} max={60} onChange={setDias} />
              <Contador etiqueta="Perros" valor={mascotasVisibles} min={1} max={maxMascotas} onChange={setMascotas} />
            </div>
            <p className="text-sm text-gray-600">
              Sin jaulas, climatizado y con un máximo de {PLAZAS_ALOJAMIENTO} perros. Más información en la{" "}
              <Link href="/alojamiento-perros-alginet" className="font-semibold text-green-700 hover:underline">estancia de perros en mi piso</Link>.
            </p>
          </>
        )}

        {servicio !== "estancia" && (
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" checked={primeraVez} onChange={(e) => setPrimeraVez(e.target.checked)} className="mt-1 h-4 w-4 accent-green-600" />
          <span>Es la primera vez que reservo con KuidaPet (incluye la pre-visita y la entrega de llaves).</span>
        </label>
        )}

        {/* En el móvil, el total se ve siempre mientras se rellena el formulario. */}
        <a
          href="#calc-resultado"
          className="lg:hidden sticky bottom-3 z-10 flex items-center justify-between gap-3 rounded-full bg-green-700 py-3 pl-5 pr-20 text-white shadow-xl"
        >
          <span className="text-sm">Total orientativo</span>
          <strong className="text-xl">{euros(r.total)} ↓</strong>
        </a>
      </div>

      <div id="calc-resultado" className="scroll-mt-24 lg:sticky lg:top-24 rounded-2xl border-2 border-green-500 bg-green-50 p-6 shadow-md">
        <p className="text-sm font-bold uppercase tracking-wide text-green-700">Tu presupuesto orientativo</p>
        <p className="mt-1 text-5xl font-bold text-green-800" aria-live="polite">{euros(r.total)}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {r.lineas.map((l) => (
            <li key={l.texto} className="flex justify-between gap-4 border-b border-dashed border-green-200 pb-2">
              <span>{l.texto}</span>
              <strong className="whitespace-nowrap">{euros(l.importe)}</strong>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-700">
          {r.unidades >= 3
            ? `Reservas con una señal de ${SENAL} € por Bizum, que se descuenta del total.${servicio === "estancia" ? "" : " El resto se paga en la pre-visita."}`
            : "Para 1 o 2 visitas, el servicio se paga al reservar."}{" "}
          Mismo precio todos los días, también festivos.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block rounded-xl bg-green-600 px-6 py-4 text-center font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-green-700"
        >
          Pedir este presupuesto por WhatsApp
        </a>
        <p className="mt-3 text-xs text-gray-500">
          Precio orientativo. Te confirmo el presupuesto final y la disponibilidad por WhatsApp.
        </p>
        <p className="mt-3 text-sm">
          ¿Ya has reservado?{" "}
          <Link href="/ficha-mascota" className="font-semibold text-green-700 hover:underline">
            Rellena la ficha de tu mascota →
          </Link>
        </p>
      </div>
    </div>
  );
}
