// Redacción de informes de visita con Claude, desde el navegador.
// La clave de la API se guarda solo en el móvil de la cuidadora (localStorage) y nunca se publica.

import Anthropic from "@anthropic-ai/sdk";

export type Informe = { fecha: string; servicio: string; texto: string };
export type Cliente = { id: string; nombre: string; telefono: string; ficha: string; informes: Informe[] };
export type Resultado = { informe: string; avisos: string[] };

const SISTEMA = `Eres el asistente de la cuidadora de mascotas de KuidaPet (Alginet, Ribera Alta y Valencia). La cuidadora te dicta por voz, de forma rápida y desordenada, cómo ha ido un servicio. Tu trabajo es convertirlo en un informe corto y cálido que ella enviará por WhatsApp al dueño o dueña.

Cómo escribir el informe:
- Español de España, tuteando, en primera persona del singular, como si lo escribiera la cuidadora.
- Empieza con un saludo breve con el nombre del dueño y el de la mascota.
- Usa estos apartados, cada uno en su línea y solo si la cuidadora ha dicho algo sobre él: 🍽️ Comida, 💧 Agua, 🚽 Arenero (gatos) o 🚽 Necesidades (perros), 💊 Medicación, 🐾 Paseo o juego, 😺 o 🐶 Ánimo, 🏠 Casa (plantas, persianas, correo), ✨ Momento del día.
- No inventes nada. Si la cuidadora no menciona algo, no aparece en el informe. La ficha sirve para escribir bien los nombres, la comida y la medicación, no para rellenar.
- Tono tranquilo y cercano, sin exagerar. Unas 120 palabras como máximo. Formato de WhatsApp: puedes usar *negrita* con asteriscos; nada de títulos con almohadillas.
- Termina con una despedida corta adaptada al servicio.

Avisos (solo para la cuidadora, nunca dentro del informe):
- La ficha indica medicación y la cuidadora no dice que la haya dado.
- Algo apunta a un problema de salud: no come, no bebe, no orina o no hace sus necesidades, vómitos, diarrea, sangre, decaimiento, cojera. Un gato macho que no orina es una urgencia: dilo claramente.
- Comparando con los informes anteriores hay un patrón que conviene vigilar, por ejemplo que come poco varios días seguidos.
- Falta algo importante del servicio o la cuidadora se contradice.
No des diagnósticos veterinarios: sugiere avisar al dueño o consultar con el veterinario cuando proceda. Si no hay nada que avisar, devuelve la lista de avisos vacía.`;

const ESQUEMA = {
  type: "object",
  properties: {
    informe: { type: "string", description: "Texto listo para enviar por WhatsApp al dueño." },
    avisos: { type: "array", items: { type: "string" }, description: "Avisos solo para la cuidadora." },
  },
  required: ["informe", "avisos"],
  additionalProperties: false,
};

// Quita de la ficha los datos de contacto de terceros antes de enviarla a la IA.
export function fichaSinContactos(ficha: string) {
  return ficha
    .split("\n")
    .filter((l) => !l.startsWith("🏥") && !l.startsWith("📞") && !l.startsWith("👤"))
    .join("\n")
    .trim();
}

// Lee los nombres de las mascotas de una ficha «📋 FICHA KUIDAPET».
export function mascotasDeFicha(ficha: string) {
  return [...ficha.matchAll(/🐾 MASCOTA \d+: (.+?) \((.+?)\)/g)].map((m) => `${m[1]} (${m[2]})`);
}

export async function generarInforme(
  apiKey: string,
  cliente: Cliente,
  servicio: string,
  dictado: string,
): Promise<Resultado> {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });

  const anteriores = cliente.informes
    .slice(0, 3)
    .map((i) => `[${i.fecha} · ${i.servicio}]\n${i.texto}`)
    .join("\n\n");

  const contenido = [
    `Servicio: ${servicio}`,
    `Fecha: ${new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}`,
    `Nombre del dueño o dueña: ${cliente.nombre}`,
    "",
    "Ficha de la mascota:",
    fichaSinContactos(cliente.ficha) || "(sin ficha)",
    "",
    "Informes anteriores (el más reciente primero):",
    anteriores || "(ninguno)",
    "",
    "Lo que me ha dictado la cuidadora:",
    dictado.trim(),
  ].join("\n");

  const respuesta = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SISTEMA,
    output_config: { effort: "low", format: { type: "json_schema", schema: ESQUEMA } },
    messages: [{ role: "user", content: contenido }],
  });

  if (respuesta.stop_reason === "refusal") {
    throw new Error("La IA no ha podido redactar este informe. Prueba a dictarlo de otra forma.");
  }
  const texto = respuesta.content.find((b) => b.type === "text");
  if (!texto || texto.type !== "text") throw new Error("La IA no ha devuelto texto. Vuelve a intentarlo.");
  const datos = JSON.parse(texto.text) as Resultado;
  return { informe: datos.informe, avisos: Array.isArray(datos.avisos) ? datos.avisos : [] };
}

// Mensaje original de Anthropic, para poder diagnosticar el problema.
function detalle(e: InstanceType<typeof Anthropic.APIError>) {
  const cuerpo = e.error as { error?: { message?: string } } | undefined;
  return ` (Detalle: ${cuerpo?.error?.message ?? e.message})`;
}

export function mensajeDeError(e: unknown) {
  if (e instanceof Anthropic.AuthenticationError) return "La clave de la IA no es válida o no se permite su uso desde el navegador." + detalle(e);
  if (e instanceof Anthropic.RateLimitError) return "Demasiadas peticiones seguidas. Espera un minuto y vuelve a intentarlo.";
  if (e instanceof Anthropic.APIConnectionError) return "No hay conexión a internet o el servicio no responde. Vuelve a intentarlo.";
  if (e instanceof Anthropic.BadRequestError)
    return "La IA ha rechazado la petición. Si se repite, revisa que te quede saldo en la consola de Anthropic." + detalle(e);
  if (e instanceof Anthropic.APIError) return `Error de la IA (${e.status ?? "?"}). Vuelve a intentarlo.` + detalle(e);
  return e instanceof Error ? e.message : "Ha ocurrido un error inesperado.";
}
