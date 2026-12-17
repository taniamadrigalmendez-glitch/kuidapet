import type { Metadata } from "next";
import Link from "next/link";
import ResenasGoogle from "../components/ResenasGoogle";
import { faqVeterinario, faqAntelacion, faqLargaDuracion, faqReserva } from "../components/faqsComunes";
import MedicacionInfo from "../components/MedicacionInfo";
import { MANADA, RUTA_MANADA } from "../components/PaseoManada";

const url = "https://kuidapet.es/cuidador-perros-alginet";
const title = "Cuidado de perros a domicilio en Alginet: visitas y paseos | KuidaPet";
const description =
  "Cuidado de perros a domicilio en Alginet: visitas desde 25 €, paseos desde 13 € y paseo en manada. Tu perro en su casa, con fotos e informe. Pide presupuesto.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const faqs = [
  {
    q: "¿Cuánto cuesta cuidar a un perro a domicilio en Alginet?",
    a: "Una visita estándar de 45-60 minutos para un perro cuesta 25 €, y 33 € para dos perros compatibles. En Alginet el desplazamiento está incluido.",
  },
  {
    q: "¿Tenéis residencia o guardería para perros en Alginet?",
    a: "Residencia no, pero tu perro puede quedarse en mi piso de Alginet: sin jaulas, climatizado, como máximo 3 perros y con cuidado especial para perros mayores, enfermos o con ansiedad. Si prefieres que se quede en su propia casa, voy a verlo, le doy de comer, lo saco a pasear y le hago compañía.",
  },
  {
    q: "Trabajo todo el día. ¿Puedes venir a mediodía a sacar a mi perro?",
    a: "Sí. Puedes reservar una visita a mediodía (25 €) o un paseo de 30 o 60 minutos (13 € o 22 €). Si lo necesitas varios días a la semana, el paseo en manada con bono mensual sale a 7,50 € por paseo.",
  },
  {
    q: "¿Mi perro estará más tranquilo en casa que en una residencia?",
    a: "Muchos perros llevan mejor quedarse en su entorno habitual, con sus rutinas, su cama y sus olores. Por eso puedo cuidarlo en su casa o, si lo prefieres, en mi piso, sin jaulas y con pocos perros y sin el ruido de una residencia.",
  },
  {
    q: "¿Recibiré información durante las visitas?",
    a: "Sí. Después de cada visita recibes fotos, vídeos y un informe personalizado con cómo ha comido, cómo está y cómo ha ido la visita.",
  },
  {
    q: "¿Cómo se entregan las llaves?",
    a: "Durante la pre-visita (15 €). Así conozco a tu perro, repasamos sus rutinas y resolvemos cualquier duda antes de empezar.",
  },
  {
    q: "¿Puedes dar medicación a mi perro?",
    a: "Sí, siguiendo las pautas del veterinario. La medicación sencilla (pastilla en la comida, pipeta, jarabe o gotas una vez por visita) está incluida. La compleja (pastilla directa en la boca, insulina, o varias medicaciones o limpieza básica de una herida) tiene un suplemento de 3 € por visita.",
  },
  faqVeterinario("mi perro", "tu perro"),
  faqReserva(),
  faqAntelacion(),
  faqLargaDuracion("tu perro"),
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

      <h1>Cuidado de perros a domicilio en Alginet</h1>
      <ResenasGoogle className="mb-4" />
      <p>
        Tu perro no tiene por qué pasar tus días fuera en una residencia. En KuidaPet voy a tu casa en
        Alginet para darle de comer, hacerle compañía, sacarlo a hacer sus necesidades y mantener su
        rutina. Tú recibes fotos, vídeos e informe después de cada visita, estés donde estés.
      </p>

      <h2>Todo el cuidado de tu perro en Alginet</h2>
      <ul>
        <li>
          <strong>Visitas a domicilio (desde 25 €):</strong> cuando te vas de viaje, de fin de semana o
          pasas el día fuera. Comida, agua, salida para sus necesidades, compañía y medicación.
        </li>
        <li>
          <strong>Paseos individuales (desde 13 €):</strong> 30 o 60 minutos solo para tu perro, ideal
          para perros que no se llevan bien con otros o que necesitan su propio ritmo. Más información
          en <Link href="/paseador-perros-alginet">paseos para perros en Alginet</Link>.
        </li>
        <li>
          <strong>Paseo en manada (bono de 20 paseos al mes por {MANADA.mensual1} €):</strong> 45 minutos
          con uno o dos perros compatibles por los caminos de la huerta, de lunes a viernes. Más
          información en el <Link href={RUTA_MANADA}>paseo de perros en grupo</Link>.
        </li>
      </ul>

      <h2>Si trabajas todo el día</h2>
      <p>
        Muchas familias de Alginet salen a trabajar por la mañana y no vuelven hasta la tarde. Para un
        perro son muchas horas sin salir y sin compañía. Una visita o un paseo a mediodía le permite
        hacer sus necesidades, moverse y volver a casa más tranquilo. Si es algo de todos los días, el
        paseo en manada con bono mensual es la opción más económica. Te lo explicamos con más detalle en
        la guía{" "}
        <Link href="/guias/cuantas-horas-puede-estar-solo-un-perro">¿cuántas horas puede estar solo un perro?</Link>.
      </p>

      <h2>Si te vas de viaje: tu perro se queda en casa</h2>
      <p>
        En lugar de llevarlo a una residencia, tu perro se queda en su casa, con su cama, sus olores y su
        rutina. Vengo una, dos o tres veces al día según lo que necesite, lo saco a pasear y te mando
        fotos y un informe de cada visita. Muchos perros comen y duermen mejor así, sobre todo los
        mayores, los miedosos o los que no se llevan bien con otros perros.
      </p>

      <h2>Perros mayores, con medicación o en recuperación</h2>
      <p>
        Si tu perro es mayor, toma medicación o se está recuperando de una operación, cuido de él
        siguiendo siempre la pauta de su veterinario: le doy la medicación, vigilo que coma, beba y haga
        sus necesidades, respeto su reposo y te aviso enseguida si noto algo raro. No hago tratamientos
        veterinarios: para eso está su veterinario.
      </p>

      <h2>Qué incluye cada visita</h2>
      <ul>
        <li>Alimentación y agua fresca.</li>
        <li>Compañía y enriquecimiento.</li>
        <li>Salida corta para necesidades y seguimiento.</li>
        <li>Medicación pautada por el veterinario.</li>
        <li>Fotos, vídeos e informe personalizado.</li>
        <li>🌿 Extra gratis: riego de tus plantas durante las visitas.</li>
      </ul>

      <h2>Para quién es este servicio</h2>
      <p>
        Para familias de Alginet que se van de vacaciones o de fin de semana, para quien trabaja
        jornadas largas y quiere una visita a mediodía, y para perros que necesitan medicación o que no
        llevan bien cambiar de entorno.
      </p>

      <h2>Tarifas para perros en Alginet</h2>
      <h3>Visitas a domicilio</h3>
      <ul>
        <li>1 perro (45-60 min): 25 €</li>
        <li>2 perros compatibles (45-60 min): 33 €</li>
        <li>Visita ampliada (75-90 min): 36 €</li>
        <li>Plan medicación (2 visitas de 30 min): 38 €</li>
        <li>Compañía prolongada (4 horas): 90 €</li>
        <li>Perro adicional compatible: +8 € por visita</li>
        <li>Pre-visita y entrega de llaves: 15 €</li>
      </ul>
      <h3>Paseos</h3>
      <ul>
        <li>Paseo individual de 30 minutos: 13 € (perro adicional compatible: +9 €)</li>
        <li>Paseo individual de 60 minutos: 22 € (perro adicional compatible: +15 €)</li>
        <li>Paseo en manada, bono de 20 paseos al mes: {MANADA.mensual1} € (7,50 € por paseo)</li>
        <li>Paseo en manada, bono de 10 paseos: {MANADA.bono10_1} €</li>
      </ul>
      <p>En Alginet el desplazamiento está incluido.</p>

      <h2>Otros servicios en Alginet</h2>
      <p>
        Mira también los <Link href="/paseador-perros-alginet">paseos para perros en Alginet</Link> y
        el <Link href="/cuidador-mascotas-alginet">cuidado de mascotas a domicilio en Alginet</Link>.
        Si vives en Benifaió, consulta el <Link href="/cuidador-perros-benifaio">cuidado de perros en Benifaió</Link>.
      </p>

      <h2>¿Y si tu perro se queda en mi piso?</h2>
      <p>
        También puedo alojar a tu perro en mi piso de Alginet: sin jaulas, climatizado y con un máximo de 3 perros.
        Es ideal para perros mayores, enfermos, con ansiedad o que no se llevan bien con otros. Mira el{" "}
        <Link href="/alojamiento-perros-alginet">alojamiento para perros en Alginet</Link>.
      </p>

      <MedicacionInfo animal="tu perro" />


      <h2>Preguntas frecuentes</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <p>
        <a
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero información sobre el cuidado de mi perro en Alginet.")}
          style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}
        >
          Solicitar presupuesto por WhatsApp
        </a>
      </p>
      <p>También puedes llamar al <a href="tel:+34654533971">654 53 39 71</a>.</p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}