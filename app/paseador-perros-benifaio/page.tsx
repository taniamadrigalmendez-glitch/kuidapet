import type { Metadata } from "next";
import Link from "next/link";
import { faqVeterinario, faqReserva } from "../components/faqsComunes";
import { ResumenManada } from "../components/PaseoManada";

const url = "https://kuidapet.es/paseador-perros-benifaio";
const title = "Paseador de perros en Benifaió | KuidaPet";
const description =
  "Paseador de perros en Benifaió: paseos individuales desde 13 € y paseo en manada con bono de 20 paseos al mes por 150 €. Fotos en cada paseo. Pide presupuesto por WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const faqs = [
  {
    q: "¿Cuánto cuesta un paseo de perros en Benifaió?",
    a: "Un paseo de 30 minutos para un perro cuesta 13 €, y de 60 minutos 22 €. Cada perro adicional compatible suma 9 € en el paseo de 30 minutos y 15 € en el de 60 minutos.",
  },
  {
    q: "¿Puedo pasear a más de un perro a la vez?",
    a: "Sí, siempre que sean compatibles entre ellos. Cada perro adicional compatible suma 9 € en el paseo de 30 minutos y 15 € en el de 60 minutos. Por ejemplo, dos perros pagan 22 € (30 minutos) o 37 € (60 minutos).",
  },
  {
    q: "¿Qué significa que dos perros sean compatibles?",
    a: "Que pueden pasear juntos con seguridad: se llevan bien entre ellos, tienen un tamaño y un ritmo de paseo parecidos, caminan bien con correa y no reaccionan mal al cruzarse con otros perros. Tampoco paseo juntos a una hembra en celo y a un macho sin castrar. Lo comprobamos en la pre-visita y, si no es así, cada perro pasea por separado.",
  },
  {
    q: "¿Cuánto dura un paseo?",
    a: "Hay dos opciones: 30 minutos o 60 minutos, según la energía de tu perro y lo que necesites.",
  },
  {
    q: "¿Tengo que dejarte las llaves?",
    a: "Para recogerlo en casa, sí: lo coordinamos en una pre-visita (15 €), donde también conozco a tu perro y repasamos sus hábitos.",
  },
  {
    q: "¿Paseas en otros pueblos?",
    a: "Los paseos están disponibles exclusivamente en Alginet y Benifaió.",
  },
  faqVeterinario("mi perro", "tu perro"),
  faqReserva(),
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

      <h1>Paseador de perros en Benifaió</h1>
      <p>
        Si tu perro pasa muchas horas solo, un paseo a mediodía le cambia el día: sale, se mueve, hace
        sus necesidades y recibe atención. En KuidaPet paseo perros en Benifaió con trato personalizado
        y te mando una foto o un vídeo para que veas cómo lo ha pasado.
      </p>

      <h2>Tarifas de paseos en Benifaió</h2>
      <p>
        <strong>¿Qué es un perro compatible?</strong> Dos o más perros son compatibles cuando se
        llevan bien entre ellos, tienen un tamaño y un ritmo de paseo parecidos y caminan bien juntos
        con correa. Lo comprobamos en la pre-visita; si no lo son, cada perro pasea por separado.
      </p>
      <ul>
        <li>30 minutos (1 perro): 13 €</li>
        <li>Cada perro adicional compatible en el paseo de 30 minutos: +9 €</li>
        <li>60 minutos (1 perro): 22 €</li>
        <li>Cada perro adicional compatible en el paseo de 60 minutos: +15 €</li>
      </ul>
      <p>Ejemplo: 2 perros compatibles, 30 minutos = 22 €; 60 minutos = 37 €.</p>
      <p>El desplazamiento en Benifaió está incluido.</p>

      <ResumenManada />

      <h2>Para qué perros es ideal</h2>
      <p>
        Para perros que se quedan solos mientras trabajas, para los que necesitan gastar energía a
        mitad del día, para cachorros y para perros mayores que agradecen una salida tranquila.
      </p>

      <h2>Más que un paseo</h2>
      <p>
        Si además necesitas que alguien cuide a tu perro mientras viajas, mira el
        servicio de <Link href="/cuidador-perros-benifaio">cuidado de perros a domicilio en Benifaió</Link>.
        Y si vives en Alginet, tienes los <Link href="/paseador-perros-alginet">paseos en Alginet</Link>.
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
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero información sobre paseos para mi perro en Benifaió.")}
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