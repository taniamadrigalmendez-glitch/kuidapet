import type { Metadata } from "next";
import Link from "next/link";

const url = "https://kuidapet.es/cuidador-mascotas-ribera-alta";
const title = "Cuidador de mascotas a domicilio en la Ribera Alta | KuidaPet";
const description =
  "Cuidado de mascotas a domicilio en Carlet, L'Alcúdia, Algemesí, Almussafes, Catadau, Guadassuar y pueblos cercanos de la Ribera Alta. Pide presupuesto por WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet" },
};

const faqs = [
  {
    q: "¿En qué pueblos de la Ribera Alta trabajas?",
    a: "Además de Alginet y Benifaió, cuido mascotas a domicilio en Carlet, L'Alcúdia, Algemesí, Almussafes, Catadau, Guadassuar y pueblos cercanos. Si el tuyo no aparece, escríbeme y lo miramos.",
  },
  {
    q: "¿Hay suplemento por desplazamiento fuera de Alginet y Benifaió?",
    a: "Sí, en el resto de pueblos se aplica un suplemento de desplazamiento. En Alginet y Benifaió el desplazamiento está incluido. Te confirmo el importe exacto al presupuestar.",
  },
  {
    q: "¿Qué animales cuidas?",
    a: "Gatos, perros y pequeñas mascotas: conejos, cobayas, hámsters, jerbos, ratones, hurones, aves domésticas, tortugas y peces ornamentales.",
  },
  {
    q: "¿Recibiré fotos y un informe de cada visita?",
    a: "Sí. Después de cada visita recibes fotos, vídeos e informe personalizado de cómo ha ido.",
  },
  {
    q: "¿Los paseos de perros están disponibles en toda la zona?",
    a: "Los paseos están disponibles exclusivamente en Alginet y Benifaió. En el resto de pueblos ofrezco visitas a domicilio.",
  },
];

const pueblos = [
  "Carlet",
  "L'Alcúdia",
  "Algemesí",
  "Almussafes",
  "Catadau",
  "Guadassuar",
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

      <h1>Cuidador de mascotas a domicilio en la Ribera Alta</h1>
      <p>
        En KuidaPet cuido gatos, perros y pequeñas mascotas en su propia casa en Alginet, Benifaió y en
        los pueblos de alrededor de la Ribera Alta. Tu mascota se queda en su entorno, con su rutina,
        y tú recibes fotos, vídeos e informe después de cada visita.
      </p>

      <h2>Pueblos donde trabajo</h2>
      <ul>
        <li><strong>Alginet</strong> y <strong>Benifaió</strong>: desplazamiento incluido.</li>
        {pueblos.map((p) => (
          <li key={p}><strong>{p}</strong>: con suplemento de desplazamiento.</li>
        ))}
        <li>Y poblaciones cercanas: consúltame por WhatsApp.</li>
      </ul>

      <h2>Qué incluye cada visita</h2>
      <ul>
        <li>Alimentación y agua fresca.</li>
        <li>Limpieza básica y compañía.</li>
        <li>Administración de medicación pautada por el veterinario.</li>
        <li>Fotos, vídeos e informe personalizado.</li>
        <li>Riego de plantas incluido sin coste adicional.</li>
      </ul>

      <h2>Servicios disponibles</h2>
      <p>
        Mira el detalle por servicio y pueblo: <Link href="/cuidador-mascotas-alginet">mascotas en Alginet</Link>,{" "}
        <Link href="/cuidador-mascotas-benifaio">mascotas en Benifaió</Link>,{" "}
        <Link href="/cuidador-perros-alginet">perros en Alginet</Link>,{" "}
        <Link href="/cuidador-perros-benifaio">perros en Benifaió</Link> y{" "}
        <Link href="/cuidador-gatos-valencia">gatos a domicilio</Link>.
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
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero información sobre el cuidado de mi mascota en la Ribera Alta.")}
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