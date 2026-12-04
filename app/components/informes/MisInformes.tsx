"use client";

// Herramienta privada de la cuidadora: dicta cómo fue la visita y la IA redacta el informe para WhatsApp.
// Todo (clave de la IA, clientes, fichas e informes) se guarda solo en este móvil, en localStorage.

import { useEffect, useRef, useState } from "react";
import { generarInforme, mascotasDeFicha, mensajeDeError, type Cliente, type Resultado } from "./informesIA";

const CLAVE_ALMACEN = "kuidapet-informes-v1";
type Datos = { apiKey: string; clientes: Cliente[] };
const SERVICIOS = ["Visita a domicilio", "Paseo", "Paseo en manada", "Alojamiento en casa"];

const caja = "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-4";
const campo = "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-base focus:border-green-500 focus:outline-none";
const botonVerde = "rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50";
const botonBorde = "rounded-xl border-2 border-green-600 px-5 py-2.5 font-semibold text-green-700 hover:bg-green-50";

function leer(): Datos {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE_ALMACEN) ?? "");
    return { apiKey: d.apiKey ?? "", clientes: Array.isArray(d.clientes) ? d.clientes : [] };
  } catch {
    return { apiKey: "", clientes: [] };
  }
}

// Reconocimiento de voz del navegador (Chrome en Android lo tiene).
type Reconocedor = {
  lang: string; continuous: boolean; interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null; onerror: (() => void) | null;
  start: () => void; stop: () => void;
};
function crearReconocedor(): Reconocedor | null {
  const w = window as unknown as { SpeechRecognition?: new () => Reconocedor; webkitSpeechRecognition?: new () => Reconocedor };
  const C = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return C ? new C() : null;
}

export default function MisInformes() {
  const [datos, setDatos] = useState<Datos | null>(null);
  const [clienteId, setClienteId] = useState("");
  const [editando, setEditando] = useState<Cliente | null>(null);
  const [servicio, setServicio] = useState(SERVICIOS[0]);
  const [dictado, setDictado] = useState("");
  const [escuchando, setEscuchando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [texto, setTexto] = useState("");
  const [claveNueva, setClaveNueva] = useState("");
  const [verAjustes, setVerAjustes] = useState(false);
  const reconocedor = useRef<Reconocedor | null>(null);

  useEffect(() => {
    const d = leer();
    // Se lee del móvil después de montar la página para no romper la hidratación.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDatos(d);
    if (d.clientes[0]) setClienteId(d.clientes[0].id);
  }, []);

  const guardar = (d: Datos) => {
    setDatos(d);
    localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(d));
  };

  if (!datos) return <p>Cargando…</p>;
  const cliente = datos.clientes.find((c) => c.id === clienteId);

  // ---------- Primera vez: pedir la clave ----------
  if (!datos.apiKey || verAjustes) {
    return (
      <div className={caja}>
        <h2 className="text-xl font-semibold">🔑 Clave de la IA</h2>
        <p className="text-sm text-gray-700">
          Pega aquí tu clave de la API de Anthropic (empieza por <code>sk-ant-</code>). Se guarda solo en
          este móvil y nunca se publica en la web.
        </p>
        {datos.apiKey && (
          <p className="text-sm">
            Clave guardada ahora: <code>{datos.apiKey.slice(0, 11)}…{datos.apiKey.slice(-4)}</code> ({datos.apiKey.length} caracteres).
            Compara el final con el que muestra la consola de Anthropic.
          </p>
        )}
        <input type="password" autoComplete="off" value={claveNueva} onChange={(e) => setClaveNueva(e.target.value)} className={campo} placeholder="sk-ant-…" />
        {claveNueva.trim() && (
          <p className={"text-xs " + (claveNueva.trim().startsWith("sk-ant-") && claveNueva.trim().length > 60 ? "text-green-700" : "text-amber-700")}>
            Has pegado {claveNueva.trim().length} caracteres
            {claveNueva.trim().startsWith("sk-ant-")
              ? claveNueva.trim().length <= 60
                ? ". Parece incompleta: una clave completa tiene unos 100 caracteres."
                : "."
              : ". Eso no es una clave: tiene que empezar por «sk-ant-». Vuelve a la consola de Anthropic y pulsa el botón de copiar."}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className={botonVerde}
            disabled={!claveNueva.trim().startsWith("sk-ant-") || claveNueva.trim().length < 20}
            onClick={() => { guardar({ ...datos, apiKey: claveNueva.trim() }); setClaveNueva(""); setVerAjustes(false); }}
          >
            Guardar clave
          </button>
          {datos.apiKey && (
            <>
              <button type="button" className={botonBorde} onClick={() => setVerAjustes(false)}>Volver</button>
              <button
                type="button"
                className="rounded-xl px-5 py-2.5 font-semibold text-red-700 hover:bg-red-50"
                onClick={() => { if (confirm("¿Borrar la clave de este móvil?")) { guardar({ ...datos, apiKey: "" }); } }}
              >
                Borrar clave
              </button>
            </>
          )}
        </div>
        {datos.apiKey && (
          <div className="border-t pt-4 space-y-2 text-sm">
            <p className="font-semibold">Copia de seguridad</p>
            <p className="text-gray-600">Si borras los datos del navegador, se pierden los clientes. Descarga una copia de vez en cuando.</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className={botonBorde}
                onClick={() => {
                  const blob = new Blob([JSON.stringify({ clientes: datos.clientes }, null, 2)], { type: "application/json" });
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(blob);
                  a.download = `kuidapet-clientes-${new Date().toISOString().slice(0, 10)}.json`;
                  a.click();
                }}
              >
                Descargar copia
              </button>
              <label className={botonBorde + " cursor-pointer"}>
                Recuperar copia
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    try {
                      const d = JSON.parse(await f.text());
                      if (Array.isArray(d.clientes) && confirm(`¿Sustituir tus clientes por los ${d.clientes.length} de la copia?`)) {
                        guardar({ ...datos, clientes: d.clientes });
                        setClienteId(d.clientes[0]?.id ?? "");
                      }
                    } catch {
                      alert("Ese archivo no es una copia válida.");
                    }
                  }}
                />
              </label>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------- Alta o edición de cliente ----------
  if (editando) {
    const nuevo = !datos.clientes.some((c) => c.id === editando.id);
    const mascotas = mascotasDeFicha(editando.ficha);
    return (
      <div className={caja}>
        <h2 className="text-xl font-semibold">{nuevo ? "➕ Nuevo cliente" : "✏️ Editar cliente"}</h2>
        <div>
          <label htmlFor="c-nombre" className="block text-sm font-semibold mb-1">Nombre del dueño o dueña</label>
          <input id="c-nombre" value={editando.nombre} onChange={(e) => setEditando({ ...editando, nombre: e.target.value })} className={campo} />
        </div>
        <div>
          <label htmlFor="c-tel" className="block text-sm font-semibold mb-1">WhatsApp (con prefijo, ej. 34600123456)</label>
          <input id="c-tel" inputMode="tel" value={editando.telefono} onChange={(e) => setEditando({ ...editando, telefono: e.target.value.replace(/[^\d]/g, "") })} className={campo} />
        </div>
        <div>
          <label htmlFor="c-ficha" className="block text-sm font-semibold mb-1">Ficha de la mascota</label>
          <textarea id="c-ficha" rows={8} value={editando.ficha} onChange={(e) => setEditando({ ...editando, ficha: e.target.value })} className={campo} placeholder="Pega aquí el mensaje «📋 FICHA KUIDAPET» que te mandó el cliente" />
          {mascotas.length > 0 && <p className="mt-1 text-sm text-green-700">Mascotas: {mascotas.join(", ")}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className={botonVerde}
            disabled={!editando.nombre.trim()}
            onClick={() => {
              const clientes = nuevo ? [editando, ...datos.clientes] : datos.clientes.map((c) => (c.id === editando.id ? editando : c));
              guardar({ ...datos, clientes });
              setClienteId(editando.id);
              setEditando(null);
            }}
          >
            Guardar
          </button>
          <button type="button" className={botonBorde} onClick={() => setEditando(null)}>Cancelar</button>
          {!nuevo && (
            <button
              type="button"
              className="rounded-xl px-5 py-2.5 font-semibold text-red-700 hover:bg-red-50"
              onClick={() => {
                if (!confirm(`¿Borrar a ${editando.nombre} y sus informes de este móvil?`)) return;
                const clientes = datos.clientes.filter((c) => c.id !== editando.id);
                guardar({ ...datos, clientes });
                setClienteId(clientes[0]?.id ?? "");
                setEditando(null);
              }}
            >
              Borrar cliente
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---------- Pantalla principal ----------
  const dictar = () => {
    if (escuchando) { reconocedor.current?.stop(); return; }
    const r = crearReconocedor();
    if (!r) { setError("Este navegador no permite dictar. Usa el micrófono del teclado del móvil."); return; }
    r.lang = "es-ES"; r.continuous = true; r.interimResults = false;
    r.onresult = (e) => {
      let nuevo = "";
      for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) nuevo += e.results[i][0].transcript;
      if (nuevo) setDictado((d) => (d ? d + " " : "") + nuevo.trim());
    };
    r.onend = () => setEscuchando(false);
    r.onerror = () => setEscuchando(false);
    reconocedor.current = r;
    setError("");
    setEscuchando(true);
    r.start();
  };

  const redactar = async () => {
    if (!cliente) return;
    setCargando(true); setError(""); setResultado(null);
    try {
      const r = await generarInforme(datos.apiKey, cliente, servicio, dictado);
      setResultado(r); setTexto(r.informe);
    } catch (e) {
      setError(mensajeDeError(e));
    } finally {
      setCargando(false);
    }
  };

  const archivar = () => {
    if (!cliente) return;
    const informe = { fecha: new Date().toLocaleDateString("es-ES"), servicio, texto };
    const clientes = datos.clientes.map((c) => (c.id === cliente.id ? { ...c, informes: [informe, ...c.informes].slice(0, 30) } : c));
    guardar({ ...datos, clientes });
  };

  return (
    <div className="space-y-6">
      <div className={caja}>
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="sel-cliente" className="text-sm font-semibold">Cliente</label>
          <button type="button" className="text-sm text-gray-500 hover:underline" onClick={() => setVerAjustes(true)}>⚙️ Ajustes</button>
        </div>
        {datos.clientes.length > 0 ? (
          <select id="sel-cliente" value={clienteId} onChange={(e) => { setClienteId(e.target.value); setResultado(null); }} className={campo}>
            {datos.clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}{mascotasDeFicha(c.ficha).length ? ` · ${mascotasDeFicha(c.ficha).join(", ")}` : ""}
              </option>
            ))}
          </select>
        ) : (
          <p className="text-sm text-gray-600">Todavía no tienes clientes. Añade el primero con su ficha.</p>
        )}
        <div className="flex flex-wrap gap-3">
          <button type="button" className={botonBorde} onClick={() => setEditando({ id: crypto.randomUUID(), nombre: "", telefono: "", ficha: "", informes: [] })}>
            + Nuevo cliente
          </button>
          {cliente && <button type="button" className={botonBorde} onClick={() => setEditando(cliente)}>Editar</button>}
        </div>
      </div>

      {cliente && (
        <div className={caja}>
          <h2 className="text-xl font-semibold">🎙️ ¿Cómo ha ido?</h2>
          <div className="flex flex-wrap gap-2">
            {SERVICIOS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={servicio === s}
                onClick={() => setServicio(s)}
                className={"rounded-full border px-4 py-2 text-sm " + (servicio === s ? "border-green-600 bg-green-600 text-white" : "border-gray-300")}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={dictar}
            className={"w-full rounded-2xl py-5 text-lg font-bold text-white shadow-lg " + (escuchando ? "bg-red-600 animate-pulse" : "bg-green-600 hover:bg-green-700")}
          >
            {escuchando ? "⏹️ Parar de dictar" : "🎤 Pulsa y cuéntame la visita"}
          </button>
          <textarea
            rows={5}
            value={dictado}
            onChange={(e) => setDictado(e.target.value)}
            className={campo}
            aria-label="Lo que ha pasado en la visita"
            placeholder="Ej.: Luna ha comido todo, arenero normal, al principio escondida y luego ha jugado con la caña. Pastilla dada con la comida. He regado las plantas."
          />
          <button type="button" className={botonVerde + " w-full"} disabled={cargando || dictado.trim().length < 5} onClick={redactar}>
            {cargando ? "Redactando…" : "✨ Redactar informe"}
          </button>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
        </div>
      )}

      {cliente && resultado && (
        <div className={caja}>
          {resultado.avisos.length > 0 && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm">
              <p className="font-semibold mb-1">⚠️ Solo para ti (no se envía):</p>
              <ul className="list-disc pl-5 space-y-1">
                {resultado.avisos.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          )}
          <label htmlFor="informe" className="block text-sm font-semibold">Informe (puedes retocarlo)</label>
          <textarea id="informe" rows={10} value={texto} onChange={(e) => setTexto(e.target.value)} className={campo} />
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`https://wa.me/${cliente.telefono}?text=${encodeURIComponent(texto)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={archivar}
              className={botonVerde + " text-center"}
            >
              {cliente.telefono ? "Enviar por WhatsApp" : "Enviar por WhatsApp (eliges el chat)"}
            </a>
            <button type="button" className={botonBorde} onClick={async () => { await navigator.clipboard.writeText(texto); archivar(); }}>
              Copiar texto
            </button>
          </div>
          {!cliente.telefono && (
            <p className="text-xs text-gray-500">
              Este cliente no tiene WhatsApp guardado: se abrirá WhatsApp para que elijas el chat. Añádelo en
              «Editar» (con el 34 delante) para que vaya directo.
            </p>
          )}
          <p className="text-xs text-gray-500">Después, en WhatsApp, añade las fotos o el vídeo de la visita.</p>
        </div>
      )}

      {cliente && cliente.informes.length > 0 && (
        <details className={caja}>
          <summary className="cursor-pointer font-semibold">📚 Informes anteriores de {cliente.nombre} ({cliente.informes.length})</summary>
          <ul className="space-y-3 text-sm">
            {cliente.informes.map((i, n) => (
              <li key={n} className="rounded-xl bg-gray-50 p-3 whitespace-pre-wrap">
                <p className="font-semibold text-gray-700">{i.fecha} · {i.servicio}</p>
                {i.texto}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
