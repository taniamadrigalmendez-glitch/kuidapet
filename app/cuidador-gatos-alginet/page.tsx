import type { Metadata } from "next";
import Link from "next/link";
import GatosPuebloPage from "../components/GatosPuebloPage";

const url = "https://kuidapet.es/cuidador-gatos-alginet";
const title = "Cuidador de gatos a domicilio en Alginet | Cat sitter | KuidaPet";
const description =
  "Cat sitter en Alginet: cuido a tu gato en su casa con comida, arenero, juego, medicación (también insulina), fotos, vídeos e informe. Desplazamiento incluido. Desde 24 €.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const enlace = "text-green-700 underline hover:text-green-900";

export default function Page() {
  return (
    <GatosPuebloPage
      pueblo="Alginet"
      intro={
        <>
          <p>
            Si te vas de viaje, trabajas muchas horas o tienes que pasar unos días fuera, cuido a tu
            gato en su propia casa en Alginet. Así no tiene que meterse en el transportín ni
            adaptarse a una residencia: sigue con su territorio, sus olores y su rutina.
          </p>
          <p>
            KuidaPet está en Alginet, así que llego rápido a cualquier punto del pueblo, tanto al
            casco urbano como a chalets y casas de las afueras. Después de cada visita te envío fotos,
            vídeos y un informe de cómo ha estado.
          </p>
        </>
      }
      porQue={
        <>
          <p>
            Los gatos son muy territoriales y los cambios de entorno les generan estrés. Quedarse en
            casa con visitas diarias suele ser la opción más tranquila para ellos, sobre todo si son
            mayores, tímidos o necesitan medicación.
          </p>
          <p>
            Al estar en el mismo pueblo, es fácil organizar dos visitas al día cuando tu gato lo
            necesita, por ejemplo en tratamientos con insulina o en cachorros que comen varias veces.
          </p>
        </>
      }
      otrosEnlaces={
        <p>
          ¿Tienes también perro u otras mascotas? Mira el{" "}
          <Link href="/cuidador-mascotas-alginet" className={enlace}>
            cuidado de mascotas en Alginet
          </Link>{" "}
          y los{" "}
          <Link href="/paseador-perros-alginet" className={enlace}>
            paseos para perros en Alginet
          </Link>
          . Si vives cerca, también cuido gatos en{" "}
          <Link href="/cuidador-gatos-benifaio" className={enlace}>
            Benifaió
          </Link>
          , en el{" "}
          <Link href="/cuidador-mascotas-ribera-alta" className={enlace}>
            resto de la Ribera Alta
          </Link>{" "}
          y en{" "}
          <Link href="/cuidador-gatos-valencia" className={enlace}>
            Valencia capital
          </Link>
          .
        </p>
      }
      faqsPropias={[
        {
          q: "¿Cubres todo Alginet?",
          a: "Sí. Cubro todo el pueblo, tanto el casco urbano como chalets y casas de las afueras, y el desplazamiento está incluido.",
        },
        {
          q: "¿Cuántas visitas al día necesita mi gato?",
          a: "Para muchos gatos adultos basta con una visita al día. Cachorros, gatos mayores o con medicación pueden necesitar dos. Como estoy en Alginet, es fácil organizarlo: lo hablamos en la pre-visita.",
        },
      ]}
    />
  );
}
