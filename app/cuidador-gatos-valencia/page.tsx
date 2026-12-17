import type { Metadata } from "next";
import Link from "next/link";
import { faqVeterinario, faqAntelacion, faqLargaDuracion, faqReserva } from "../components/faqsComunes";
import MedicacionInfo from "../components/MedicacionInfo";
import ComoReservar from "../components/ComoReservar";
import { barrios } from "./barrios";
import ResenaGoogle from "../components/ResenaGoogle";
import QuienValencia from "../components/QuienValencia";
import QueIncluye from "../components/QueIncluye";
import ResenasGoogle from "../components/ResenasGoogle";

const url = "https://kuidapet.es/cuidador-gatos-valencia";
const title = "Cuidador de gatos en Valencia a domicilio | Cat sitter | KuidaPet";
const description = `Cuidador de gatos en Valencia a domicilio, zona Pérez Galdós: comida, arenero, medicación, fotos e informe en cada visita. Desde 24 €, sin suplemento.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
    languages: { es: url, en: "https://kuidapet.es/en/cat-sitter-valencia" },
  },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const servicioLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cuidador de gatos a domicilio en Valencia",
  serviceType: "Cuidado de gatos a domicilio (cat sitter)",
  url,
  provider: { "@id": "https://kuidapet.es/#negocio" },
  areaServed: {
    "@type": "GeoCircle",
    name: "Valencia capital, alrededor de la Avenida Pérez Galdós",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: 39.4699, longitude: -0.3894 },
    geoRadius: 5000,
  },
  offers: {
    "@type": "Offer",
    price: "24",
    priceCurrency: "EUR",
    description: "Visita de 50 minutos, hasta 3 gatos, sin suplemento de desplazamiento",
  },
};

const faqs = [
  {
    q: `¿Qué es un cat sitter y qué hace?`,
    a: `Un cat sitter es una persona que cuida de tu gato en tu propia casa mientras tú estás fuera. Voy a tu domicilio para darle de comer, cambiarle el agua, limpiar el arenero, jugar con él, darle medicación si hace falta y enviarte fotos, vídeos e informe de cada visita.`,
  },
  {
    q: `¿En qué zonas de Valencia cuidas gatos?`,
    a: `En Valencia ciudad cuidamos gatos en la zona de la Avenida Pérez Galdós y alrededores. En Valencia ciudad solo ofrezco cuidado de gatos, no de perros. Si tu barrio queda cerca, escríbenos y lo miramos.`,
  },
  {
    q: `¿Cuántas visitas al día necesita mi gato?`,
    a: `Depende de cada gato. Para muchos gatos adultos basta con una visita al día, mientras que cachorros, gatos mayores o con medicación pueden necesitar más. Lo hablamos antes de empezar y lo ajustamos a su rutina.`,
  },
  {
    q: `¿Cuánto cuesta un cuidador de gatos a domicilio?`,
    a: `La visita estándar de 50 minutos cuesta 24 € e incluye hasta 3 mascotas. La visita ampliada de 75-90 minutos cuesta 35 €. Te confirmo el presupuesto final por WhatsApp.`,
  },
  {
    q: `¿Puedes darle medicación a mi gato?`,
    a: `Sí, siguiendo siempre las pautas de tu veterinario. La medicación sencilla (pastilla en la comida, pipeta, jarabe o gotas una vez por visita) está incluida. La compleja (pastilla directa en la boca, insulina, o varias medicaciones o limpieza básica de una herida) tiene un suplemento de 3 € por visita. También existe el Plan Medicación (2 visitas de 30 minutos) por 38 €.`,
  },
  faqReserva(true),
  {
    q: `Mi gato es muy tímido y se esconde. ¿Qué haces?`,
    a: `Es muy habitual. No lo forzamos: comprobamos que come, bebe y usa el arenero, le dejamos su espacio y le damos tiempo para acercarse. En el informe te contamos cómo ha estado aunque no haya salido a saludar.`,
  },
  faqVeterinario("mi gato", "tu gato", true),
  faqAntelacion(true),
  faqLargaDuracion("tu gato", true),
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
      <p className="mb-6 flex flex-wrap gap-4">
        <Link href="/" className="text-green-700 underline hover:text-green-900">
          ← Volver a KuidaPet
        </Link>
        <Link href="/en/cat-sitter-valencia" hrefLang="en" className="text-green-700 underline hover:text-green-900">
          English version
        </Link>
      </p>

      <h1 className="text-4xl font-bold mb-2">Cuidador de gatos a domicilio en Valencia</h1>
      <p className="mb-4 text-lg text-gray-600">Cat sitter en la zona de la Avenida Pérez Galdós</p>
      <ResenasGoogle className="mb-6" />

      <p className="mb-6">
        Si buscas un cuidador de gatos en Valencia de confianza, en KuidaPet cuidamos a tu gato en su
        propia casa, rodeado de sus olores, rutinas y espacios habituales, para reducir el estrés que pueden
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

      <QuienValencia />

      <h2 className="text-2xl font-semibold mb-4">Ventajas del cuidado de gatos a domicilio</h2>
      <p className="mb-6">
        La mayoría de los gatos se adaptan mucho mejor cuando permanecen en su entorno habitual.
        Mantener sus horarios y su territorio ayuda a reducir el estrés y favorece su bienestar
        durante vacaciones, viajes o ausencias.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Cuidador de gatos o residencia felina: ¿qué es mejor?</h2>
      <p className="mb-4">
        Para la mayoría de los gatos, quedarse en casa es la opción más tranquila. Un gato es un animal
        territorial: el transportín, el coche y un espacio desconocido lleno de olores de otros
        animales le generan estrés, y es habitual que deje de comer o se esconda durante días.
      </p>
      <p className="mb-8">
        Con un cuidador de gatos a domicilio, tu gato mantiene su territorio, sus horarios y sus
        escondites. Además, no hay riesgo de contagios entre animales y tú sabes cada día cómo está
        gracias a las fotos, los vídeos y el informe. La residencia puede tener sentido para estancias
        muy largas o gatos que necesitan vigilancia las 24 horas; para todo lo demás, el cuidado en
        casa suele ser mejor para él. Lo explicamos con más detalle en la guía{" "}
        <Link href="/guias/gato-de-vacaciones-residencia-o-cuidador" className="text-green-700 underline hover:text-green-900">
          ¿residencia o cuidador para mi gato?
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mb-4">Gatos mayores, tímidos o con medicación</h2>
      <p className="mb-8">
        Son los que más agradecen quedarse en casa. Damos la medicación siguiendo las pautas de tu
        veterinario, también la insulina para gatos diabéticos, y respetamos el ritmo de los gatos
        tímidos: no los forzamos, les dejamos su espacio y comprobamos que comen, beben y usan el
        arenero. Si tu gato necesita dos tomas al día, el Plan Medicación (2 visitas de 30 minutos)
        cuesta 38 €.
      </p>

      <h2 className="text-2xl font-semibold mb-4">¿Cuánto cuesta un cuidador de gatos en Valencia?</h2>
      <p className="mb-8">
        La visita estándar de 50 minutos cuesta 24 € e incluye hasta 3 gatos, medicación sencilla,
        fotos, vídeos e informe. Dentro de unos 5 km alrededor de la Avenida Pérez Galdós no hay
        suplemento de desplazamiento, y el precio es el mismo todos los días del año, también en
        Navidad, puentes y verano. La pre-visita para conocer a tu gato y recoger las llaves cuesta
        15 €.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Zonas de servicio</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          <strong>Valencia ciudad:</strong> zona de la Avenida Pérez Galdós y alrededores. En Valencia
          ciudad solo cuidamos gatos.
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

      <h2 className="text-2xl font-semibold mb-4">Barrios de Valencia donde cuidamos gatos</h2>
      <p className="mb-4">
        Cuidamos gatos en un radio de unos 5 km alrededor de la Avenida Pérez Galdós. Estas son las zonas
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
        Si vives en Ciutat Vella, La Saïdia, Benicalap, Quart de Poblet u otra zona cercana, escríbenos
        y te confirmamos si llegamos.
      </p>

      <QueIncluye desplazamiento="Y sin suplemento de desplazamiento en unos 5 km alrededor de la Avenida Pérez Galdós." />

      <h2 className="text-2xl font-semibold mb-4">Tarifas para gatos</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Visita estándar (50 min): 24 €</li>
        <li>Visita ampliada (75-90 min): 35 €</li>
        <li>Plan medicación (2 visitas de 30 min): 38 €</li>
        <li>Compañía prolongada (4 horas): 90 €</li>
        <li>Hasta 3 mascotas incluidas. Mascota adicional: +3 € por visita</li>
        <li>Pre-visita y entrega de llaves: 15 €</li>
      </ul>
      <p className="mb-8">
        El precio es el mismo todos los días del año, sin recargos por fines de semana ni festivos.
        En Valencia capital (unos 5 km alrededor de la Avenida Pérez Galdós), Alginet y Benifaió el
        desplazamiento está incluido. En el resto de pueblos de la Ribera Alta te indico el
        suplemento en el presupuesto. Consulta las{" "}
        <Link href="/condiciones-de-reserva" className="text-green-700 underline hover:text-green-900">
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

      <ComoReservar mascota="tu gato" zona="tu barrio" intro="En Valencia capital cuidamos solo gatos." plural />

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
        Si buscas un cat sitter o un cuidador de gatos en Valencia o la Ribera Alta, escríbenos y te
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicioLd) }} />
    </main>
  );
}