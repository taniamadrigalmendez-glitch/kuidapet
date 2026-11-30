import type { Metadata } from "next";
import Link from "next/link";
import { faqVeterinario } from "../components/faqsComunes";
import MedicacionInfo from "../components/MedicacionInfo";
import { barrios } from "./barrios";
import ResenaGoogle from "../components/ResenaGoogle";

const url = "https://kuidapet.es/cuidador-gatos-valencia";
const title = "Cat sitter en Valencia | Cuidador de gatos a domicilio | KuidaPet";
const description = `Cat sitter en Valencia (zona Avenida Pérez Galdós): cuidado de gatos a domicilio con comida, arenero, medicación, fotos e informe en cada visita.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const faqs = [
  {
    q: `¿Qué es un cat sitter y qué hace?`,
    a: `Un cat sitter es una persona que cuida de tu gato en tu propia casa mientras tú estás fuera. Voy a tu domicilio para darle de comer, cambiarle el agua, limpiar el arenero, jugar con él, darle medicación si hace falta y enviarte fotos, vídeos e informe de cada visita.`,
  },
  {
    q: `¿En qué zonas de Valencia cuidas gatos?`,
    a: `En Valencia ciudad cuido gatos en la zona de la Avenida Pérez Galdós y alrededores. En Valencia ciudad solo ofrezco cuidado de gatos, no de perros. Si tu barrio queda cerca, escríbeme y lo miramos.`,
  },
  {
    q: `¿Cuántas visitas al día necesita mi gato?`,
    a: `Depende de cada gato. Para muchos gatos adultos basta con una visita al día, mientras que cachorros, gatos mayores o con medicación pueden necesitar más. Lo hablamos antes de empezar y lo ajustamos a su rutina.`,
  },
  {
    q: `¿Cuánto cuesta un cuidador de gatos a domicilio?`,
    a: `La visita estándar de 45-60 minutos cuesta 24 € e incluye hasta 3 mascotas. La visita ampliada de 75-90 minutos cuesta 35 €. Te confirmo el presupuesto final por WhatsApp.`,
  },
  {
    q: `¿Puedes darle medicación a mi gato?`,
    a: `Sí, siguiendo siempre las pautas de tu veterinario. La medicación sencilla (pastilla en la comida, pipeta, jarabe o gotas una vez por visita) está incluida. La compleja (pastilla directa en la boca, insulina, o varias medicaciones y curas) tiene un suplemento de 3 € por visita. También existe el Plan Medicación (2 visitas de 30 minutos) por 38 €.`,
  },
  {
    q: `¿Cómo reservo y qué pasa si cancelo?`,
    a: `Me escribes por WhatsApp, hacemos una pre-visita y abonas el servicio por adelantado para bloquear tus fechas. Tienes reembolso del 100 % si cancelas con más de 7 días de antelación y del 50 % entre 7 días y 48 horas. Todos los detalles están en la página de condiciones de reserva.`,
  },
  {
    q: `Mi gato es muy tímido y se esconde. ¿Qué haces?`,
    a: `Es muy habitual. No lo fuerzo: compruebo que come, bebe y usa el arenero, le dejo su espacio y le doy tiempo para acercarse. En el informe te cuento cómo ha estado aunque no haya salido a saludar.`,
  },
  faqVeterinario("mi gato", "tu gato"),
];

export default function CuidadorGatosValencia() {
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
    <main className="max-w-4xl mx-auto px-6 py-16">
      <p className="mb-6">
        <Link href="/" className="text-green-700 underline hover:text-green-900">
          ← Volver a KuidaPet
        </Link>
      </p>

      <h1 className="text-4xl font-bold mb-6">
        Cat sitter y cuidador de gatos a domicilio en Valencia
      </h1>

      <p className="mb-6">
        En KuidaPet soy tu cat sitter en Valencia y en la Ribera Alta. Cuido a tu gato en su propia
        casa, rodeado de sus olores, rutinas y espacios habituales, para reducir el estrés que pueden
        causar los desplazamientos o las residencias. Después de cada visita recibes fotos, vídeos e
        informe personalizado.
      </p>

      <h2 className="text-2xl font-semibold mb-4">¿Qué incluye cada visita?</h2>
      <ul className="list-disc pl-6 mb-8 space-y-2">
        <li>Comida y agua fresca.</li>
        <li>Limpieza de arenero.</li>
        <li>Tiempo de juego y compañía.</li>
        <li>Administración de medicación cuando sea necesario.</li>
        <li>Fotos y vídeos durante la visita.</li>
        <li>Informe personalizado tras cada visita.</li>
        <li>🌿 Extra gratis: riego de tus plantas durante las visitas.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">Ventajas del cuidado de gatos a domicilio</h2>
      <p className="mb-6">
        La mayoría de los gatos se adaptan mucho mejor cuando permanecen en su entorno habitual.
        Mantener sus horarios y su territorio ayuda a reducir el estrés y favorece su bienestar
        durante vacaciones, viajes o ausencias.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Zonas de servicio</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          <strong>Valencia ciudad:</strong> zona de la Avenida Pérez Galdós y alrededores. En Valencia
          ciudad solo cuido gatos.
        </li>
        <li>
          <strong>Alginet y Benifaió:</strong> gatos, perros y pequeñas mascotas, con desplazamiento
          incluido.
        </li>
        <li>
          <strong>Ribera Alta:</strong> Carlet, L&apos;Alcúdia, Algemesí, Almussafes, Catadau, Guadassuar y
          pueblos cercanos, con suplemento de desplazamiento.
        </li>
      </ul>
      <p className="mb-8">
        Más información en las páginas de{" "}
        <Link href="/cuidador-mascotas-alginet" className="text-green-700 underline hover:text-green-900">
          Alginet
        </Link>
        ,{" "}
        <Link href="/cuidador-mascotas-benifaio" className="text-green-700 underline hover:text-green-900">
          Benifaió
        </Link>{" "}
        y{" "}
        <Link href="/cuidador-mascotas-ribera-alta" className="text-green-700 underline hover:text-green-900">
          la Ribera Alta
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mb-4">Barrios de Valencia donde cuido gatos</h2>
      <p className="mb-4">
        Cuido gatos en un radio de unos 5 km alrededor de la Avenida Pérez Galdós. Estas son las zonas
        principales:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        {barrios.map((b) => (
          <li key={b.slug}>
            <Link
              href={`/cuidador-gatos-valencia/${b.slug}`}
              className="text-green-700 underline hover:text-green-900"
            >
              Cuidador de gatos en {b.nombre}
            </Link>
            {b.zonas.length > 1 ? `: ${b.zonas.join(", ")}` : ""}
          </li>
        ))}
      </ul>
      <p className="mb-8">
        Si vives en Ciutat Vella, La Saïdia, Benicalap, Quart de Poblet u otra zona cercana, escríbeme
        y te confirmo si llego.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Tarifas para gatos</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Visita estándar (45-60 min): 24 €</li>
        <li>Visita ampliada (75-90 min): 35 €</li>
        <li>Plan medicación (2 visitas de 30 min): 38 €</li>
        <li>Compañía prolongada (4 horas): 90 €</li>
        <li>Hasta 3 mascotas incluidas. Mascota adicional: +3 € por visita</li>
        <li>Pre-visita y entrega de llaves: 15 €</li>
      </ul>
      <p className="mb-8">
        El precio es el mismo todos los días del año, sin recargos por fines de semana ni festivos.
        En Alginet y Benifaió el desplazamiento está incluido; en el resto de zonas te indico el
        suplemento en el presupuesto. Consulta las{" "}
        <Link href="/condiciones-de-reserva" className="text-green-700 underline hover:text-green-900">
          condiciones de reserva y cancelación
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mb-4">Cómo reservar en 3 pasos</h2>
      <ol className="mb-4 grid gap-4 md:grid-cols-3">
        <li className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-semibold text-green-700">1. Escríbeme</p>
          <p className="mt-1">
            Cuéntame por WhatsApp las fechas, tu barrio y cómo es tu gato. Te confirmo
            disponibilidad y presupuesto.
          </p>
        </li>
        <li className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-semibold text-green-700">2. Nos conocemos</p>
          <p className="mt-1">
            En la pre-visita (15 €) conozco a tu gato, repasamos sus rutinas, apuntamos su
            veterinario y me entregas las llaves.
          </p>
        </li>
        <li className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-semibold text-green-700">3. Viaja tranquilo</p>
          <p className="mt-1">
            Abonas el servicio y tus fechas quedan reservadas. Cada día recibes fotos, vídeos e
            informe.
          </p>
        </li>
      </ol>
      <p className="mb-8 text-sm text-gray-600">
        Trato directo, sin comisiones de plataformas. Pago por Bizum, transferencia o en efectivo.
        Cancelación con reembolso del 100 % con más de 7 días de antelación. Más detalles en las{" "}
        <Link href="/condiciones-de-reserva" className="text-green-700 underline hover:text-green-900">
          condiciones de reserva
        </Link>
        .
      </p>

      <MedicacionInfo animal="tu gato" />


      <h2 className="text-2xl font-semibold mb-4">Preguntas frecuentes</h2>
      <div className="mb-8 space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-xl font-semibold mb-2">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <ResenaGoogle />

      <h2 className="text-2xl font-semibold mb-4">Solicitar información</h2>
      <p className="mb-6">
        Si buscas un cat sitter o un cuidador de gatos en Valencia o la Ribera Alta, escríbeme y te
        paso presupuesto sin compromiso.
      </p>

      <p className="mb-4">
        <a
          href={
            "https://wa.me/34654533971?text=" +
            encodeURIComponent("Hola, quiero información sobre el cuidado de mi gato.")
          }
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Solicitar presupuesto por WhatsApp
        </a>
      </p>
      <p>
        También puedes llamar al{" "}
        <a href="tel:+34654533971" className="text-green-700 underline hover:text-green-900">
          654 53 39 71
        </a>
        .
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}