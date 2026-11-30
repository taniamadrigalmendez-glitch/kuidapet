import type { Metadata } from "next";
import Link from "next/link";
import { faqVeterinario, faqReserva } from "../components/faqsComunes";
import PaseoManada, { faqsManada, MANADA, RUTA_MANADA } from "../components/PaseoManada";
import ManadaIlustracion from "../components/ManadaIlustracion";

const url = `https://kuidapet.es${RUTA_MANADA}`;
const title = "Paseo de perros en grupo en Alginet y Benifaió | KuidaPet";
const description = `Paseo en manada para perros en Alginet y Benifaió: grupos de 2 o 3 perros, 45 minutos, recogida en casa. Bono de 20 paseos al mes por ${MANADA.mensual1} € o 10 paseos por ${MANADA.bono10_1} €. Consulta las plazas libres.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const faqs = [...faqsManada(), faqVeterinario("mi perro", "tu perro"), faqReserva()];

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

      <h1>Paseo de perros en grupo en Alginet y Benifaió</h1>
      <div style={{ margin: "16px 0 24px" }}>
        <ManadaIlustracion />
      </div>
      <p>
        <strong>Que tu perro no pase el día solo.</strong> En el paseo en manada sale con 1 o 2 perros
        compatibles de la zona durante 45 minutos por los caminos de la huerta. Lo recojo en casa, lo
        devuelvo y te mando una foto o un vídeo al terminar. Hace ejercicio, se relaciona con otros
        perros y vuelve a casa más tranquilo.
      </p>
      <p>
        <strong>Bono de 20 paseos al mes, de lunes a viernes, por {MANADA.mensual1} €</strong>: solo
        7,50 € por paseo. Siempre la misma cuidadora y grupos de 3 perros como máximo.
      </p>

      <h2>Por qué es importante que no pase tantas horas solo</h2>
      <p>
        La Ley 7/2023 de bienestar animal prohíbe dejar a un perro solo más de 24 horas seguidas. Pero
        incluso una jornada de trabajo de 8 o 9 horas se le hace muy larga: sin salir, sin hacer sus
        necesidades y sin compañía, muchos perros acaban con estrés, ladridos, destrozos o sobrepeso.
        Un paseo a mitad del día le ayuda a gastar energía, se relaciona con otros perros y vuelve a
        casa cansado y tranquilo.
      </p>

      <PaseoManada />

      <h2>¿Prefieres un paseo solo para tu perro?</h2>
      <p>
        Si tu perro no es compatible con otros perros, es un PPP o necesitas otro horario, tienes el
        paseo individual de 30 o 60 minutos en{" "}
        <Link href="/paseador-perros-alginet">Alginet</Link> y en{" "}
        <Link href="/paseador-perros-benifaio">Benifaió</Link>.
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
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero información sobre el paseo en manada para mi perro.")}
          style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}
        >
          Pedir información por WhatsApp
        </a>
      </p>
      <p>También puedes llamar al <a href="tel:+34654533971">654 53 39 71</a>.</p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
