"use client";

// Ficha de la mascota. Lo que se escribe NO se guarda ni se envía a la web:
// al pulsar el botón se abre WhatsApp con el texto preparado y la persona decide si lo envía.
// El mensaje empieza siempre por «📋 FICHA KUIDAPET» y usa apartados fijos, para poder
// reutilizarlo más adelante en la herramienta de informes.

import Link from "next/link";
import { useState } from "react";

const WHATSAPP = "34654533971";

type Mascota = {
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  sexo: string;
  comida: string;
  horarios: string;
  necesidades: string;
  medicacion: string;
  caracter: string;
  leGusta: string;
  miedos: string;
  salud: string;
};

const vacia = (): Mascota => ({
  nombre: "", especie: "Gato", raza: "", edad: "", sexo: "", comida: "", horarios: "",
  necesidades: "", medicacion: "", caracter: "", leGusta: "", miedos: "", salud: "",
});

const ESPECIES = ["Gato", "Perro", "Conejo", "Cobaya", "Hámster", "Hurón", "Ave", "Tortuga", "Peces", "Otra"];

const CAMPOS: { id: keyof Mascota; etiqueta: string; ayuda?: string; largo?: boolean }[] = [
  { id: "raza", etiqueta: "Raza" },
  { id: "edad", etiqueta: "Edad" },
  { id: "sexo", etiqueta: "Sexo y si está castrado/a", ayuda: "Ej.: hembra esterilizada" },
  { id: "comida", etiqueta: "Qué come y cuánto", ayuda: "Marca del pienso, latas, cantidad por toma", largo: true },
  { id: "horarios", etiqueta: "Horarios de comida", ayuda: "Ej.: 8:00 y 20:00" },
  { id: "necesidades", etiqueta: "Arenero o salidas", ayuda: "Gatos: dónde está el arenero y qué arena usa. Perros: horarios de salida", largo: true },
  { id: "medicacion", etiqueta: "Medicación", ayuda: "Nombre, dosis, horario y cómo se la das. Si no toma nada, déjalo vacío", largo: true },
  { id: "caracter", etiqueta: "Carácter", ayuda: "Tímido, sociable, dónde se esconde…", largo: true },
  { id: "leGusta", etiqueta: "Lo que le gusta", ayuda: "Juegos, premios, caricias…" },
  { id: "miedos", etiqueta: "Lo que no tolera o le da miedo", ayuda: "Ruidos, que le cojan en brazos, otros animales…" },
  { id: "salud", etiqueta: "Salud y alergias", ayuda: "Enfermedades, alergias, operaciones recientes", largo: true },
];

const campo =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-base focus:border-green-500 focus:outline-none";

function Texto({ id, etiqueta, ayuda, valor, onChange, largo, obligatorio }: {
  id: string; etiqueta: string; ayuda?: string; valor: string; onChange: (v: string) => void; largo?: boolean; obligatorio?: boolean;
}) {
  return (
    <div className={largo ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-800 mb-1">
        {etiqueta} {obligatorio && <span className="text-red-600">*</span>}
      </label>
      {largo ? (
        <textarea id={id} rows={2} value={valor} onChange={(e) => onChange(e.target.value)} className={campo} />
      ) : (
        <input id={id} type="text" value={valor} onChange={(e) => onChange(e.target.value)} className={campo} required={obligatorio} />
      )}
      {ayuda && <p className="mt-1 text-xs text-gray-500">{ayuda}</p>}
    </div>
  );
}

export function textoFicha(dueno: string, mascotas: Mascota[], veterinario: string, emergencia: string, otras: string) {
  const l: string[] = ["📋 FICHA KUIDAPET", `👤 Dueño/a: ${dueno.trim()}`];
  mascotas.forEach((m, i) => {
    l.push("", `🐾 MASCOTA ${i + 1}: ${m.nombre.trim()} (${m.especie})`);
    CAMPOS.forEach((c) => {
      const v = m[c.id].trim();
      if (v) l.push(`• ${c.etiqueta}: ${v}`);
    });
    if (!m.medicacion.trim()) l.push("• Medicación: no toma");
  });
  l.push("");
  if (veterinario.trim()) l.push(`🏥 Veterinario: ${veterinario.trim()}`);
  if (emergencia.trim()) l.push(`📞 Contacto de emergencia: ${emergencia.trim()}`);
  if (otras.trim()) l.push(`📝 Otras instrucciones: ${otras.trim()}`);
  return l.join("\n");
}

export default function FichaMascota() {
  const [dueno, setDueno] = useState("");
  const [mascotas, setMascotas] = useState<Mascota[]>([vacia()]);
  const [veterinario, setVeterinario] = useState("");
  const [emergencia, setEmergencia] = useState("");
  const [otras, setOtras] = useState("");
  const [error, setError] = useState("");

  const cambiar = (i: number, id: keyof Mascota, v: string) =>
    setMascotas((ms) => ms.map((m, j) => (j === i ? { ...m, [id]: v } : m)));

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dueno.trim() || mascotas.some((m) => !m.nombre.trim())) {
      setError("Escribe tu nombre y el nombre de cada mascota.");
      return;
    }
    setError("");
    const texto = textoFicha(dueno, mascotas, veterinario, emergencia, otras);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={enviar} className="space-y-8" noValidate>
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm">
        <p className="font-semibold mb-1">🔒 Por tu seguridad, no escribas aquí:</p>
        <p>
          tu dirección, códigos de alarma o del portal, ni dónde guardas las llaves. Todo eso lo
          hablamos en persona en la pre-visita.
        </p>
      </div>

      <Texto id="ficha-dueno" etiqueta="Tu nombre" valor={dueno} onChange={setDueno} obligatorio />

      {mascotas.map((m, i) => (
        <fieldset key={i} className="rounded-2xl border border-gray-200 p-5 space-y-4">
          <legend className="px-2 text-lg font-semibold text-green-800">🐾 Mascota {i + 1}</legend>
          <div className="grid sm:grid-cols-2 gap-4">
            <Texto id={`ficha-nombre-${i}`} etiqueta="Nombre" valor={m.nombre} onChange={(v) => cambiar(i, "nombre", v)} obligatorio />
            <div>
              <label htmlFor={`ficha-especie-${i}`} className="block text-sm font-semibold text-gray-800 mb-1">Especie</label>
              <select id={`ficha-especie-${i}`} value={m.especie} onChange={(e) => cambiar(i, "especie", e.target.value)} className={campo}>
                {ESPECIES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            {CAMPOS.map((c) => (
              <Texto
                key={c.id}
                id={`ficha-${c.id}-${i}`}
                etiqueta={c.etiqueta}
                ayuda={c.ayuda}
                largo={c.largo}
                valor={m[c.id]}
                onChange={(v) => cambiar(i, c.id, v)}
              />
            ))}
          </div>
          {mascotas.length > 1 && (
            <button
              type="button"
              onClick={() => setMascotas((ms) => ms.filter((_, j) => j !== i))}
              className="text-sm font-semibold text-red-700 hover:underline"
            >
              Quitar esta mascota
            </button>
          )}
        </fieldset>
      ))}

      {mascotas.length < 6 && (
        <button
          type="button"
          onClick={() => setMascotas((ms) => [...ms, vacia()])}
          className="rounded-full border-2 border-green-600 px-5 py-2 font-semibold text-green-700 hover:bg-green-50"
        >
          + Añadir otra mascota
        </button>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Texto
          id="ficha-veterinario"
          etiqueta="Veterinario de confianza"
          ayuda="Nombre de la clínica y teléfono"
          valor={veterinario}
          onChange={setVeterinario}
        />
        <Texto
          id="ficha-emergencia"
          etiqueta="Contacto de emergencia"
          ayuda="Nombre y teléfono de alguien de confianza. Avísale de que me das su número."
          valor={emergencia}
          onChange={setEmergencia}
        />
        <Texto
          id="ficha-otras"
          etiqueta="Otras instrucciones"
          ayuda="Plantas, persianas, correo, otras tareas de casa…"
          valor={otras}
          onChange={setOtras}
          largo
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <div>
        <button
          type="submit"
          className="w-full sm:w-auto rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-green-700"
        >
          Enviar mi ficha por WhatsApp
        </button>
        <p className="mt-3 text-xs text-gray-500">
          Lo que escribes no se guarda en esta web: al pulsar el botón se abre WhatsApp con tu ficha ya
          escrita y tú decides si la envías. Más información en la{" "}
          <Link href="/privacidad" className="underline">política de privacidad</Link>.
        </p>
      </div>
    </form>
  );
}
