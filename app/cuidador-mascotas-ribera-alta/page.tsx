import type { Metadata } from "next";
import Link from "next/link";
import { faqVeterinario, faqAntelacion, faqLargaDuracion, faqReserva } from "../components/faqsComunes";
import MedicacionInfo from "../components/MedicacionInfo";
import ComoReservar from "../components/ComoReservar";
import { supDe } from "../components/pueblosRibera";

const url = "https://kuidapet.es/cuidador-mascotas-ribera-alta";
const title = `Cuidador de gatos y mascotas en la Ribera Alta | KuidaPet`;
const description = `Cuidado de gatos, perros y pequeñas mascotas a domicilio en Carlet, L'Alcúdia, Algemesí y Almussafes. Pisos, chalets y fincas. Presupuesto por WhatsApp.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

// ===== Los suplementos se cambian en app/components/pueblosRibera.ts =====
const pueblos = [
  {
    slug: "carlet",
    nombre: `Carlet`,
    distancia: `7 km de Alginet`,
    sup: supDe("carlet"),
    texto: `Cubro todo el término de Carlet: casco urbano, chalets y fincas. Está a unos 7 km de Alginet, así que puedo ir a diario, también si tu gato necesita dos visitas al día o tu perro medicación.`,
  },
  {
    slug: "alcudia",
    nombre: `L'Alcúdia`,
    distancia: `8 km de Alginet`,
    sup: supDe("alcudia"),
    texto: `Cubro todo L'Alcúdia, tanto pisos como chalets y fincas. Está a unos 8 km de Alginet y organizo mis rutas para llegar a tu casa en los horarios que necesite tu mascota.`,
  },
  {
    slug: "algemesi",
    nombre: `Algemesí`,
    distancia: `9 km de Alginet`,
    sup: supDe("algemesi"),
    texto: `Cubro todo Algemesí, con sus pisos, chalets y fincas de los alrededores. Está a unos 9 km de Alginet, y también atiendo gatos, perros y pequeñas mascotas en tu domicilio.`,
  },
  {
    slug: "almussafes",
    nombre: `Almussafes`,
    distancia: `Cerca de Benifaió`,
    sup: supDe("almussafes"),
    texto: `Cubro todo Almussafes, en pisos, chalets o fincas, tanto para gatos como para perros y pequeñas mascotas.`,
  },
];

const BASE_GATO = 24;
const ejemplo = (sup: number) => 7 * (BASE_GATO + sup);

const faqs = [
  {
    q: `¿Cubres todo el pueblo o solo algunas zonas?`,
    a: `Cubro el pueblo entero en Carlet, L'Alcúdia, Algemesí y Almussafes, incluidos chalets y fincas de los alrededores.`,
  },
  {
    q: `¿Cuánto es el suplemento de desplazamiento?`,
    a: `Se aplica por visita: ${pueblos.map((p) => `${p.nombre} ${p.sup} €`).join(", ")}. En Alginet y Benifaió el desplazamiento está incluido.`,
  },
  {
    q: `¿Qué animales cuidas en estos pueblos?`,
    a: `Gatos, perros y pequeñas mascotas: conejos, cobayas, hámsters, jerbos, ratones, hurones, aves domésticas, tortugas y peces ornamentales.`,
  },
  {
    q: `¿Ofreces paseos de perros en estos pueblos?`,
    a: `No. Los paseos están disponibles exclusivamente en Alginet y Benifaió. En el resto de pueblos hago visitas a domicilio.`,
  },
  {
    q: `¿Cuidas gatos en Valencia ciudad?`,
    a: `Sí, pero solo gatos y en un radio de unos 5 km alrededor de la Avenida Pérez Galdós, con el desplazamiento incluido.`,
  },
  faqReserva(),
  faqVeterinario("mi mascota", "tu mascota"),
  faqAntelacion(),
  faqLargaDuracion("tu mascota"),
];

const celda = { border: "1px solid #d1d5db", padding: "10px 14px", textAlign: "left" as const };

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

      <h1>Cuidador de gatos y mascotas a domicilio en Carlet, L&apos;Alcúdia, Algemesí y Almussafes</h1>
      <p>
        Cuido gatos, perros y pequeñas mascotas en su propia casa en los pueblos de la Ribera Alta que
        rodean Alginet. Tu mascota se queda en su entorno, con su rutina, y tú recibes fotos, vídeos e
        informe después de cada visita.
      </p>

      <h2>Pueblos y suplemento de desplazamiento</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={celda}>Pueblo</th>
              <th style={celda}>Distancia</th>
              <th style={celda}>Suplemento por visita</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={celda}>Alginet</td>
              <td style={celda}>Base</td>
              <td style={celda}>Incluido</td>
            </tr>
            <tr>
              <td style={celda}>Benifaió</td>
              <td style={celda}>Cerca de Alginet</td>
              <td style={celda}>Incluido</td>
            </tr>
            {pueblos.map((p) => (
              <tr key={p.nombre}>
                <td style={celda}>{p.nombre}</td>
                <td style={celda}>{p.distancia}</td>
                <td style={celda}>{p.sup} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Ejemplo: una semana de visitas diarias a un gato (visita estándar de {BASE_GATO} €) en Carlet
        cuesta {ejemplo(pueblos[0].sup)} € en total, desplazamiento incluido.
      </p>

      {pueblos.map((p) => (
        <section key={p.nombre}>
          <h2>Cuidador de gatos y mascotas en {p.nombre}</h2>
          <p>{p.texto}</p>
          <p>El suplemento de desplazamiento en {p.nombre} es de {p.sup} € por visita.</p>
          <p>
            Más información en la página de{" "}
            <Link href={`/cuidador-gatos-${p.slug}`}>cuidador de gatos en {p.nombre}</Link>.
          </p>
        </section>
      ))}

      <h2>Cuidado de gatos en la Ribera Alta</h2>
      <p>
        Los gatos son quienes más ganan quedándose en casa: mantienen su territorio, su arenero y sus
        rutinas, sin el estrés del transportín ni de una residencia. En todos estos pueblos hago
        visitas diarias o dos visitas al día si tu gato necesita medicación, por ejemplo insulina.
        Si vives en Alginet o Benifaió, mira el{" "}
        <Link href="/cuidador-gatos-alginet">cuidador de gatos en Alginet</Link> y el{" "}
        <Link href="/cuidador-gatos-benifaio">cuidador de gatos en Benifaió</Link>, con
        desplazamiento incluido.
      </p>

      <h2>Valencia ciudad: solo gatos</h2>
      <p>
        En Valencia ciudad solo cuido gatos, en un radio de unos 5 km alrededor de la Avenida Pérez
        Galdós. Más información en la página de{" "}
        <Link href="/cuidador-gatos-valencia">cat sitter en Valencia</Link>.
      </p>

      <h2>Qué incluye cada visita</h2>
      <ul>
        <li>Alimentación y agua fresca.</li>
        <li>Limpieza básica y compañía.</li>
        <li>Administración de medicación pautada por el veterinario.</li>
        <li>Fotos, vídeos e informe personalizado.</li>
        <li>🌿 Extra gratis: riego de tus plantas durante las visitas.</li>
      </ul>

      <h2>Más información por servicio</h2>
      <p>
        <Link href="/cuidador-gatos-alginet">Gatos en Alginet</Link>,{" "}
        <Link href="/cuidador-gatos-benifaio">gatos en Benifaió</Link>,{" "}
        <Link href="/cuidador-mascotas-alginet">mascotas en Alginet</Link>,{" "}
        <Link href="/cuidador-mascotas-benifaio">mascotas en Benifaió</Link>,{" "}
        <Link href="/cuidador-perros-alginet">perros en Alginet</Link>,{" "}
        <Link href="/cuidador-perros-benifaio">perros en Benifaió</Link> y{" "}
        <Link href="/condiciones-de-reserva">condiciones de reserva</Link>.
      </p>

      <ComoReservar />

      <MedicacionInfo animal="tu mascota" />


      <h2>Preguntas frecuentes</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <p>
        <a
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero información sobre el cuidado de mi mascota en mi pueblo.")}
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