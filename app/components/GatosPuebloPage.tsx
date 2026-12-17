import Link from "next/link";
import type { ReactNode } from "react";
import MedicacionInfo, { MED_RESUMEN } from "./MedicacionInfo";
import ComoReservar from "./ComoReservar";
import QueIncluye from "./QueIncluye";
import ResenaGoogle from "./ResenaGoogle";
import { faqVeterinario, faqAntelacion, faqLargaDuracion, faqReserva } from "./faqsComunes";

type Faq = { q: string; a: string };

type Props = {
  pueblo: string;
  intro: ReactNode;
  porQue: ReactNode;
  otrosEnlaces: ReactNode;
  faqsPropias: Faq[];
  /** Texto sobre el desplazamiento. Por defecto: incluido. */
  desplazamiento?: string;
  /** Frase final de "Qué incluye". Por defecto: desplazamiento incluido. */
  queIncluyeDesp?: string;
  /** Enlace de vuelta (por defecto, a la portada). */
  volver?: { href: string; texto: string };
  /** Bloque «Cómo reservar»: zona y frase introductoria. */
  reservar?: { zona: string; intro: string };
  /** Voz «nosotras» (Valencia, donde las visitas las hace la madre). */
  plural?: boolean;
  /** Sustituye el bloque «¿Quién va a cuidar de tu gato?». */
  quien?: ReactNode;
};

const enlace = "text-green-700 underline hover:text-green-900";

const despIncluido = (pueblo: string) => `En ${pueblo} el desplazamiento está incluido.`;

export function faqsGatos(
  pueblo: string,
  propias: Faq[],
  desplazamiento = despIncluido(pueblo),
  plural = false,
): Faq[] {
  return [
    ...propias,
    {
      q: `¿Cuánto cuesta un cuidador de gatos en ${pueblo}?`,
      a: `La visita estándar de 50 minutos cuesta 24 € e incluye hasta 3 mascotas. La visita ampliada de 75-90 minutos cuesta 35 €. ${desplazamiento} El precio es el mismo todos los días, también fines de semana y festivos.`,
    },
    {
      q: `¿Puedes darle medicación a mi gato?`,
      a: `Sí, siempre con las pautas de tu veterinario. ${MED_RESUMEN} Para tratamientos de dos tomas al día, como la insulina, existe el Plan Medicación (2 visitas de 30 min) por 38 €.`,
    },
    faqVeterinario("mi gato", "tu gato", plural),
    faqAntelacion(plural),
    faqLargaDuracion("tu gato", plural),
    {
      q: `Mi gato es muy tímido y se esconde. ¿Qué haces?`,
      a: `Es muy habitual. No lo forzamos: comprobamos que come, bebe y usa el arenero, le dejamos su espacio y le damos tiempo para acercarse. En el informe te contamos cómo ha estado aunque no haya salido a saludar.`,
    },
    faqReserva(plural),
  ];
}

export default function GatosPuebloPage({
  pueblo,
  intro,
  porQue,
  otrosEnlaces,
  faqsPropias,
  desplazamiento = despIncluido(pueblo),
  volver = { href: "/", texto: "← Volver a KuidaPet" },
  reservar = { zona: "tu pueblo", intro: "Cuido gatos, perros y pequeñas mascotas: el proceso es el mismo para todos." },
  plural = false,
  quien,
  queIncluyeDesp,
}: Props) {
  const faqs = faqsGatos(pueblo, faqsPropias, desplazamiento, plural);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-16 leading-relaxed">
      <p className="mb-6">
        <Link href={volver.href} className={enlace}>
          {volver.texto}
        </Link>
      </p>

      <h1 className="text-4xl font-bold mb-6">Cuidador de gatos a domicilio en {pueblo}</h1>
      <div className="mb-8 space-y-4">{intro}</div>

      <h2 className="text-2xl font-semibold mb-4">¿Qué incluye cada visita a tu gato?</h2>
      <ul className="list-disc pl-6 mb-8 space-y-2">
        <li>Comida y agua fresca, respetando sus horarios.</li>
        <li>Limpieza del arenero en cada visita.</li>
        <li>Juego, mimos y compañía, al ritmo que tu gato quiera.</li>
        <li>Revisión de que come, bebe y está bien.</li>
        <li>Medicación cuando la necesite, con las pautas de tu veterinario.</li>
        <li>Fotos, vídeos e informe personalizado tras cada visita.</li>
        <li>🌿 Extra gratis: riego de tus plantas durante las visitas.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">¿Por qué cuidar a tu gato en casa en {pueblo}?</h2>
      <div className="mb-8 space-y-4">{porQue}</div>

      <QueIncluye desplazamiento={queIncluyeDesp ?? `Y con el desplazamiento incluido en ${pueblo}.`} />

      <h2 className="text-2xl font-semibold mb-4">Tarifas para gatos en {pueblo}</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Visita estándar (50 min): 24 €</li>
        <li>Visita ampliada (75-90 min): 35 €</li>
        <li>Plan medicación (2 visitas de 30 min): 38 €</li>
        <li>Compañía prolongada (4 horas): 90 €</li>
        <li>Hasta 3 mascotas incluidas. Mascota adicional: +3 € por visita</li>
        <li>Pre-visita y entrega de llaves: 15 €</li>
      </ul>
      <p className="mb-8">
        {desplazamiento} Mismo precio todos los días del año, sin
        recargos por fines de semana ni festivos. Consulta las{" "}
        <Link href="/condiciones-de-reserva" className={enlace}>
          condiciones de reserva y cancelación
        </Link>
        .
      </p>

      <section className="my-10 rounded-2xl border border-green-200 bg-green-50 p-6">
        <h2 className="text-2xl font-semibold mb-2">Disponibilidad</h2>
        <p className="text-gray-700">
          Para las visitas a domicilio casi siempre hay hueco.{" "}
          <a
            href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, ¿tenéis disponibilidad para cuidar a mi gato en estas fechas?")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green-700 underline"
          >
            Escríbenos tus fechas por WhatsApp
          </a>{" "}
          y te confirmamos en menos de 1 hora (de 8:00 a 20:00).
        </p>
      </section>

      <ComoReservar mascota="tu gato" zona={reservar.zona} intro={reservar.intro} plural={plural} />

      <MedicacionInfo animal="tu gato" />

      <ResenaGoogle />

      {quien ?? (
        <>
          <h2 className="text-2xl font-semibold mb-4">¿Quién va a cuidar de tu gato?</h2>
          <p className="mb-8">
            Llevo 4 años cuidando mascotas a domicilio, después de muchos años en atención al cliente.
            He aprendido que cada gato tiene su personalidad: lo que le gusta, lo que no y cuándo prefiere
            su espacio, y me adapto a su ritmo. En casa vive Kira, mi perrita, que me enseñó todo lo que
            un animal puede darte. Cuido de tu gato como me gustaría que cuidaran de ella, y te envío
            fotos, vídeos e informe en cada visita. Hablo español e inglés.
          </p>
        </>
      )}

      <h2 className="text-2xl font-semibold mb-4">Otros servicios y zonas</h2>
      <div className="mb-8">{otrosEnlaces}</div>

      <h2 className="text-2xl font-semibold mb-4">Preguntas frecuentes</h2>
      <div className="mb-8 space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-xl font-semibold mb-2">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <p className="mb-4">
        <a
          href={
            "https://wa.me/34654533971?text=" +
            encodeURIComponent(`Hola, quiero información sobre el cuidado de mi gato en ${pueblo}.`)
          }
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Solicitar presupuesto por WhatsApp
        </a>
      </p>
      <p>
        También puedes llamar al{" "}
        <a href="tel:+34654533971" className={enlace}>
          654 53 39 71
        </a>
        .
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
