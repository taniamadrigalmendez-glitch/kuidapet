import type { Metadata } from "next";
import Link from "next/link";
import ResenasGoogle from "../components/ResenasGoogle";
import { faqVeterinario, faqAntelacion, faqReserva } from "../components/faqsComunes";
import MedicacionInfo from "../components/MedicacionInfo";
import { NOCHE, NOCHE_ESPECIAL, PLAZAS_ALOJAMIENTO, PREVISITA } from "../components/pagos";

const url = "https://kuidapet.es/alojamiento-perros-alginet";
const title = "Alojamiento para perros mayores, enfermos o con ansiedad en Alginet | KuidaPet";
const description = `Tu perro se queda en mi casa de Alginet: máximo ${PLAZAS_ALOJAMIENTO} perros, sin jaulas. Especialista en perros mayores, enfermos, con ansiedad o que no conviven con otros. Desde ${NOCHE} € la noche.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const faqs = [
  {
    q: "¿Cuánto cuesta dejar a mi perro en tu casa?",
    a: `${NOCHE} € la noche. Si tu perro necesita cuidados especiales (medicación compleja, curas, postoperatorio) o tiene que estar solo, sin otros perros, son ${NOCHE_ESPECIAL} € la noche. La visita previa para conocernos cuesta ${PREVISITA} €.`,
  },
  {
    q: "¿Cuántos perros cuidas a la vez?",
    a: `Como máximo ${PLAZAS_ALOJAMIENTO} perros pequeños o medianos, y solo si se llevan bien. Los perros grandes, y los que no pueden convivir con otros, se quedan en exclusiva: ese día no acepto más perros.`,
  },
  {
    q: "Mi perro tiene ansiedad o no se lleva bien con otros perros. ¿Puede quedarse?",
    a: "Sí, y es justo el tipo de perro con el que más me gusta trabajar. Hacemos una visita previa para conocerlo, respetamos su ritmo y, si lo necesita, se queda en exclusiva, sin otros perros en casa. Así no tiene que convivir con perros desconocidos como en una residencia.",
  },
  {
    q: "Mi perro es mayor o está enfermo. ¿Lo puedes cuidar?",
    a: "Sí. Cuido perros mayores, con enfermedades crónicas, en recuperación de una operación o con movilidad reducida. Doy la medicación y hago curas sencillas de heridas pequeñas siempre siguiendo la pauta de su veterinario. No hago tratamientos veterinarios: si noto algo raro, te aviso y, si hace falta, lo llevo a su veterinario.",
  },
  {
    q: "¿Por qué no dejarlo en una residencia canina?",
    a: "Una residencia es una buena opción para perros jóvenes, sanos y sociables. Para un perro mayor, enfermo o nervioso, el ruido, los boxes y convivir con muchos perros desconocidos pueden ser demasiado. En mi casa está tranquilo, con pocos perros y siempre la misma persona pendiente de él.",
  },
  {
    q: "¿Qué tengo que traer?",
    a: "Su comida, su medicación con la pauta del veterinario por escrito, su cama o una manta con su olor, la correa y, si tiene, su juguete favorito. También necesito su cartilla con las vacunas y la desparasitación al día.",
  },
  {
    q: "¿Recibiré noticias de mi perro?",
    a: "Sí. Cada día te mando fotos, vídeos y un informe de cómo ha comido, dormido y cómo se encuentra.",
  },
  {
    q: "¿Dónde está tu casa?",
    a: "En Alginet. Por seguridad de los perros que cuido, te doy la dirección exacta cuando confirmamos la visita previa.",
  },
  faqVeterinario("mi perro", "tu perro"),
  faqReserva(),
  faqAntelacion(),
];

export default function Page() {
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
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px", lineHeight: 1.7 }}>
      <p><Link href="/">← Volver a KuidaPet</Link></p>

      <h1>Alojamiento para perros en mi casa de Alginet</h1>
      <ResenasGoogle className="mb-4" />
      <p>
        Hay perros que lo pasan mal en una residencia: los mayores, los que están enfermos o
        recuperándose de una operación, los nerviosos y los que no se llevan bien con otros perros.
        Para ellos existe KuidaPet. Tu perro se queda en mi casa, sin jaulas ni boxes, con un máximo
        de {PLAZAS_ALOJAMIENTO} perros y siempre conmigo pendiente de él.
      </p>

      <h2>Perros que necesitan un cuidado especial</h2>
      <ul>
        <li>
          <strong>Perros mayores:</strong> respeto su ritmo, sus siestas y sus paseos cortos. Si tiene
          movilidad reducida o incontinencia, me adapto.
        </li>
        <li>
          <strong>Perros enfermos o en recuperación:</strong> medicación, reposo después de una
          operación y curas sencillas de heridas pequeñas, siempre con la pauta de su veterinario.
        </li>
        <li>
          <strong>Perros con ansiedad o miedosos:</strong> casa tranquila, pocos perros, rutinas fijas
          y paciencia. Nada de ruido de residencia.
        </li>
        <li>
          <strong>Perros que no pueden estar con otros:</strong> se quedan en exclusiva. Ese día no
          acepto más perros.
        </li>
      </ul>
      <p>
        No hago tratamientos veterinarios: para eso está su veterinario. Lo que hago es seguir sus
        indicaciones al pie de la letra, vigilar que coma, beba y haga sus necesidades, y avisarte
        enseguida si noto algo raro.
      </p>

      <h2>Cómo es una estancia</h2>
      <ul>
        <li>Visita previa en mi casa para conocernos y ver que tu perro está cómodo.</li>
        <li>Mantengo sus horarios de comida, paseo y medicación.</li>
        <li>Paseos diarios a su ritmo, solo o con perros compatibles.</li>
        <li>Duerme dentro de casa, nunca en un box.</li>
        <li>Fotos, vídeos e informe todos los días.</li>
      </ul>

      <h2>Tarifas</h2>
      <ul>
        <li>Alojamiento por noche: <strong>{NOCHE} €</strong></li>
        <li>
          Con cuidados especiales (medicación compleja, curas, postoperatorio) o en exclusiva, sin
          otros perros: <strong>{NOCHE_ESPECIAL} € la noche</strong>
        </li>
        <li>Visita previa: {PREVISITA} €</li>
      </ul>
      <p>
        Plazas limitadas: como máximo {PLAZAS_ALOJAMIENTO} perros pequeños o medianos a la vez. Los
        perros grandes se aceptan cuando no hay otras reservas esos días. En Navidad, Semana Santa,
        Fallas y verano las fechas se llenan pronto.
      </p>

      <h2>Requisitos</h2>
      <ul>
        <li>Vacunas y desparasitación al día (cartilla).</li>
        <li>Pauta del veterinario por escrito si toma medicación o necesita curas.</li>
        <li>Visita previa antes de la primera estancia.</li>
      </ul>

      <MedicacionInfo animal="tu perro" />

      <h2>¿Prefieres que se quede en su casa?</h2>
      <p>
        Si tu perro está mejor en su propia casa, también voy a verlo:{" "}
        <Link href="/cuidador-perros-alginet">cuidado de perros a domicilio en Alginet</Link> y{" "}
        <Link href="/cuidador-perros-benifaio">en Benifaió</Link>.
      </p>

      <h2>Preguntas frecuentes</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <p>
        <a
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero información sobre el alojamiento de mi perro en tu casa de Alginet.")}
          style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}
        >
          Consultar fechas por WhatsApp
        </a>
      </p>
      <p>También puedes llamar al <a href="tel:+34654533971">654 53 39 71</a>.</p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
