import Link from "next/link";

type Props = {
  /** Cómo se nombra a la mascota: "tu gato" o "tu mascota". */
  mascota?: string;
  /** Texto de la zona en el paso 1: "tu barrio", "tu pueblo"… */
  zona?: string;
  /** Frase opcional bajo el título, por ejemplo qué animales se cuidan. */
  intro?: string;
  /** true en Valencia, donde las visitas las hace la madre (voz «nosotras»). */
  plural?: boolean;
};

export default function ComoReservar({
  mascota = "tu mascota",
  zona = "tu pueblo",
  intro = "Cuido gatos, perros y pequeñas mascotas: el proceso es el mismo para todos.",
  plural = false,
}: Props) {
  const pasos = [
    {
      titulo: plural ? "1. Escríbenos" : "1. Escríbeme",
      texto: plural
        ? `Cuéntanos por WhatsApp las fechas, ${zona} y cómo es ${mascota}. Te respondemos en 1 hora como máximo (de 8:00 a 20:00) con disponibilidad y presupuesto.`
        : `Cuéntame por WhatsApp las fechas, ${zona} y cómo es ${mascota}. Te respondo en 1 hora como máximo (de 8:00 a 20:00) con disponibilidad y presupuesto.`,
    },
    {
      titulo: "2. Nos conocemos",
      texto: plural
        ? `En la pre-visita (15 €) conocemos a ${mascota}, repasamos sus rutinas, apuntamos su veterinario y nos entregas las llaves.`
        : `En la pre-visita (15 €) conozco a ${mascota}, repasamos sus rutinas, apuntamos su veterinario y me entregas las llaves.`,
    },
    {
      titulo: "3. Viaja tranquilo",
      texto: "Abonas el servicio y tus fechas quedan reservadas. Cada día recibes fotos, vídeos e informe.",
    },
  ];

  return (
    <section className="my-8 text-gray-900">
      <h2 className="text-2xl font-semibold mb-2">Cómo reservar en 3 pasos</h2>
      {intro && <p className="mb-4 text-gray-700">{intro}</p>}
      <ol className="mb-4 grid list-none gap-4 pl-0 md:grid-cols-3">
        {pasos.map((p) => (
          <li key={p.titulo} className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm font-semibold text-green-700">{p.titulo}</p>
            <p className="mt-1">{p.texto}</p>
          </li>
        ))}
      </ol>
      <p className="text-sm text-gray-600">
        Trato directo, sin comisiones de plataformas. Pago por Bizum, transferencia o en efectivo.
        Cancelación con reembolso del 100 % con más de 7 días de antelación. Más detalles en las{" "}
        <Link href="/condiciones-de-reserva" className="text-green-700 underline hover:text-green-900">
          condiciones de reserva
        </Link>
        .
      </p>
    </section>
  );
}
