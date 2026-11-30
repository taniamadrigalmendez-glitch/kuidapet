import Link from "next/link";
import { SENAL, PREVISITA } from "./pagos";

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
      titulo: `2. Reserva con ${SENAL} €`,
      texto: `Deja una señal de ${SENAL} € por Bizum y tus fechas quedan bloqueadas. Se descuenta del total.`,
    },
    {
      titulo: "3. Nos conocemos",
      texto: plural
        ? `En la pre-visita (${PREVISITA} €) conocemos a ${mascota}, repasamos sus rutinas y nos entregas las llaves. Ahí pagas el resto, antes de empezar.`
        : `En la pre-visita (${PREVISITA} €) conozco a ${mascota}, repasamos sus rutinas y me entregas las llaves. Ahí pagas el resto, antes de empezar.`,
    },
    {
      titulo: "4. Viaja tranquilo",
      texto: "Cada día recibes fotos, vídeos e informe de cómo está.",
    },
  ];

  return (
    <section className="my-8 text-gray-900">
      <h2 className="text-2xl font-semibold mb-2">Cómo reservar</h2>
      {intro && <p className="mb-4 text-gray-700">{intro}</p>}
      <ol className="mb-4 grid list-none gap-4 pl-0 sm:grid-cols-2">
        {pasos.map((p) => (
          <li key={p.titulo} className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm font-semibold text-green-700">{p.titulo}</p>
            <p className="mt-1">{p.texto}</p>
          </li>
        ))}
      </ol>
      <p className="text-sm text-gray-600">
        Reservas de 1 o 2 visitas: pagas el servicio al reservar. Trato directo, sin comisiones de
        plataformas: la señal por Bizum y el resto por Bizum, transferencia o en efectivo.{" "}
        {plural ? "Si cancelas con más de 7 días de antelación, te devolvemos" : "Si cancelas con más de 7 días de antelación, te devuelvo"}{" "}
        el 100 % de lo pagado. Más detalles en las{" "}
        <Link href="/condiciones-de-reserva" className="text-green-700 underline hover:text-green-900">
          condiciones de reserva
        </Link>
        .
      </p>
    </section>
  );
}
