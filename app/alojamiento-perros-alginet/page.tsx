import type { Metadata } from "next";
import Link from "next/link";
import ResenasGoogle from "../components/ResenasGoogle";
import { faqVeterinario, faqAntelacion } from "../components/faqsComunes";
import { NOCHE, NOCHE_ESPECIAL, PLAZAS_ALOJAMIENTO, SENAL } from "../components/pagos";

const url = "https://kuidapet.es/alojamiento-perros-alginet";
const title = "Alojamiento para perros sin jaulas en Alginet: perros mayores, enfermos o con ansiedad | KuidaPet";
const description = `Tu perro se queda en mi piso de Alginet: sin jaulas, climatizado, sin niños ni fumadores y con un máximo de ${PLAZAS_ALOJAMIENTO} perros. Ideal para perros mayores, enfermos o con ansiedad. ${NOCHE} € la noche.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const piso = [
  { t: "Sin jaulas ni boxes", d: "Tu perro está suelto por el piso, duerme dentro de casa y nunca se queda encerrado." },
  { t: "Puede subirse al sofá y a la cama", d: "Como en casa: si tu perro está acostumbrado a dormir en la cama o echarse en el sofá, aquí también puede." },
  { t: "Paseos tranquilos por la huerta", d: "Varias veces al día por los caminos de la huerta de Alginet: sin tráfico, sin ruido y al ritmo de tu perro." },
  { t: "Climatizado", d: "Calefacción en invierno y aire acondicionado en verano. Nada de pasar frío o calor." },
  { t: `Máximo ${PLAZAS_ALOJAMIENTO} perros`, d: "Pocos perros, poco ruido y atención para cada uno." },
  { t: "Sin niños", d: "Un ambiente tranquilo, ideal para perros mayores, miedosos o que se estresan con facilidad." },
  { t: "Sin fumadores", d: "Aire limpio, importante para perros mayores o con problemas respiratorios." },
  { t: "Siempre la misma persona", d: "Sin turnos ni personal que cambia: tu perro está conmigo todo el tiempo." },
];

const comparativa = [
  ["Dónde duerme", "En un box o jaula", "Dentro de casa, sin jaula"],
  ["Paseos", "Patio o pista con muchos perros", "Paseos tranquilos por la huerta"],
  ["Sofá y cama", "Normalmente no", "Sí, como en casa"],
  ["Cuántos perros", "Muchos perros a la vez", `Máximo ${PLAZAS_ALOJAMIENTO}`],
  ["Quién lo cuida", "Personal por turnos", "Siempre la misma persona"],
  ["Por la noche", "Normalmente solo", "Acompañado"],
  ["Ruido", "Ladridos constantes", "Ambiente de casa tranquila"],
  ["Medicación y curas", "Según la residencia", "Siguiendo la pauta de su veterinario, al minuto"],
  ["Noticias de tu perro", "Según la residencia", "Fotos, vídeos e informe cada día"],
];

const conviene = [
  "Tu perro es mayor y necesita calma, siestas y paseos cortos y tranquilos por la huerta.",
  "Está enfermo, toma medicación o se recupera de una operación.",
  "Tiene ansiedad, es miedoso o lo pasa mal con ruido y perros desconocidos.",
  "No se lleva bien con otros perros: puede quedarse en exclusiva.",
  "Es pequeño o sensible y nunca ha dormido en un box.",
  "Es la primera vez que te separas de él y quieres saber cómo está cada día.",
  "No quieres que pase las noches solo en su casa mientras estás fuera.",
];

const faqs = [
  {
    q: "¿Cuánto cuesta dejar a mi perro en tu piso?",
    a: `${NOCHE} € la noche. Si necesita cuidados especiales (medicación compleja, curas, postoperatorio) o tiene que estar en exclusiva, sin otros perros, son ${NOCHE_ESPECIAL} € la noche.`,
  },
  {
    q: "¿Usáis jaulas o boxes?",
    a: "No, nunca. Tu perro está suelto por el piso, como en su casa, y duerme dentro, acompañado.",
  },
  {
    q: "¿Mi perro puede subirse al sofá o a la cama?",
    a: "Sí. Puede subirse a los muebles y a la cama, como en su casa. Si en casa no le dejas, dímelo y respetamos tus normas.",
  },
  {
    q: "¿Es una casa con patio?",
    a: "No, es un piso en Alginet, climatizado, sin niños y sin fumadores. No hay patio, pero sí algo mejor: paseos tranquilos por los caminos de la huerta de Alginet varias veces al día, sin tráfico ni ruido y al ritmo de cada perro.",
  },
  {
    q: "¿Cuántos perros cuidas a la vez?",
    a: `Como máximo ${PLAZAS_ALOJAMIENTO} perros pequeños o medianos, y solo si se llevan bien. Los perros grandes, y los que no pueden convivir con otros, se quedan en exclusiva: esos días no acepto más perros.`,
  },
  {
    q: "Mi perro tiene ansiedad o no se lleva bien con otros perros. ¿Puede quedarse?",
    a: "Sí, y es justo el tipo de perro con el que más me gusta trabajar. En la visita previa lo conozco, respetamos su ritmo y, si lo necesita, se queda en exclusiva, sin otros perros.",
  },
  {
    q: "Mi perro es mayor o está enfermo. ¿Lo puedes cuidar?",
    a: "Sí. Cuido perros mayores, con enfermedades crónicas, en recuperación de una operación o con movilidad reducida. Doy la medicación y hago curas sencillas de heridas pequeñas, siempre siguiendo la pauta de su veterinario. No hago tratamientos veterinarios: si noto algo raro, te aviso y, si hace falta, lo llevo a su veterinario.",
  },
  {
    q: "¿Cuándo es mejor una residencia?",
    a: "Si tu perro es joven, muy sociable y con mucha energía, y lo que necesita es correr al aire libre con otros perros, una residencia con instalaciones exteriores puede encajarle mejor. Mi piso está pensado para perros que necesitan tranquilidad y atención.",
  },
  {
    q: "¿Qué tengo que traer?",
    a: "Su comida, su medicación con la pauta del veterinario por escrito, su cama o una manta con su olor, la correa y, si tiene, su juguete favorito. También necesito su cartilla con las vacunas y la desparasitación al día.",
  },
  {
    q: "¿Cómo reservo?",
    a: `Me escribes por WhatsApp con las fechas. Si hay plaza, quedamos para la visita previa y, si tu perro está a gusto, reservas con una señal de ${SENAL} € por Bizum que se descuenta del total.`,
  },
  {
    q: "¿Dónde está el piso?",
    a: "En Alginet. Por seguridad de los perros que cuido, te doy la dirección exacta cuando quedamos para la visita previa.",
  },
  faqVeterinario("mi perro", "tu perro"),
  faqAntelacion(),
];

const celda = { border: "1px solid #e5e7eb", padding: "8px 10px", verticalAlign: "top" as const };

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

      <h1>Alojamiento para perros sin jaulas en Alginet</h1>
      <ResenasGoogle className="mb-4" />
      <p>
        <strong>Tu perro no duerme en una jaula: duerme en mi piso, conmigo, y si quiere, en el sofá o en la cama.</strong> Cuido como
        máximo {PLAZAS_ALOJAMIENTO} perros a la vez en un piso tranquilo y climatizado de Alginet, con
        paseos sin prisas por la huerta. Me
        especializo en los perros que peor lo pasan en una residencia: los mayores, los enfermos, los
        que tienen ansiedad y los que no pueden estar con otros perros.
      </p>
      <p>
        <a
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero consultar fechas para alojar a mi perro en tu piso de Alginet.")}
          style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}
        >
          Consultar fechas por WhatsApp
        </a>
      </p>

      <h2>Cómo es mi piso</h2>
      <ul>
        {piso.map((p) => (
          <li key={p.t}>
            <strong>{p.t}:</strong> {p.d}
          </li>
        ))}
      </ul>

      <h2>¿Por qué mi piso y no una residencia u hotel canino?</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 15 }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={celda}></th>
              <th style={celda}>Residencia típica</th>
              <th style={celda}>Mi piso</th>
            </tr>
          </thead>
          <tbody>
            {comparativa.map(([fila, residencia, kuidapet]) => (
              <tr key={fila}>
                <td style={celda}><strong>{fila}</strong></td>
                <td style={celda}>{residencia}</td>
                <td style={celda}>{kuidapet}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Cuándo te conviene</h2>
      <p>Mi piso es la mejor opción si:</p>
      <ul>
        {conviene.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p>
        Si tu perro es joven, muy sociable y lo que necesita es correr al aire libre con otros perros,
        una residencia con instalaciones exteriores puede encajarle mejor. Te lo digo con sinceridad
        en la visita previa.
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
          <strong>Perros con ansiedad o miedosos:</strong> piso tranquilo, sin niños, pocos perros,
          rutinas fijas y mucha paciencia.
        </li>
        <li>
          <strong>Perros que no pueden estar con otros:</strong> se quedan en exclusiva. Esos días no
          acepto más perros.
        </li>
      </ul>
      <p>
        Antes de la estancia te pido la pauta del veterinario por escrito (foto de la receta o del
        informe). La sigo al pie de la letra, no cambio dosis y no hago tratamientos veterinarios: si
        noto algo raro, te aviso enseguida y, si hace falta, lo llevo a su veterinario.
      </p>

      <h2>Cómo es una estancia</h2>
      <ol>
        <li><strong>Visita previa:</strong> venís al piso, conozco a tu perro y vemos que está a gusto.</li>
        <li><strong>Reserva:</strong> con una señal de {SENAL} € por Bizum que se descuenta del total.</li>
        <li><strong>Durante la estancia:</strong> mantengo sus horarios de comida y medicación, salimos a pasear tranquilos por la huerta varias veces al día y te mando fotos, vídeos e informe cada día.</li>
        <li><strong>Recogida:</strong> te cuento cómo ha comido, dormido y cómo se ha encontrado.</li>
      </ol>

      <h2>Tarifas</h2>
      <ul>
        <li>Alojamiento por noche: <strong>{NOCHE} €</strong></li>
        <li>
          Con cuidados especiales (medicación compleja, curas, postoperatorio) o en exclusiva, sin
          otros perros: <strong>{NOCHE_ESPECIAL} € la noche</strong>
        </li>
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

      <h2>Preguntas frecuentes</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <p>
        <a
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero consultar fechas para alojar a mi perro en tu piso de Alginet.")}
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
