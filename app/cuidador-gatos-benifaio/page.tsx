import type { Metadata } from "next";
import Link from "next/link";
import GatosPuebloPage from "../components/GatosPuebloPage";

const url = "https://kuidapet.es/cuidador-gatos-benifaio";
const title = "Cuidador de gatos a domicilio en Benifaió | Cat sitter | KuidaPet";
const description =
  "Cat sitter en Benifaió: visitas a domicilio para tu gato con comida, arenero, juego, medicación, fotos, vídeos e informe. Desplazamiento incluido. Desde 24 €.";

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
      pueblo="Benifaió"
      intro={
        <>
          <p>
            Cuido a tu gato en su propia casa en Benifaió mientras estás de vacaciones, de viaje de
            trabajo o fuera unos días. Tu gato se queda tranquilo en su entorno y tú recibes fotos,
            vídeos e informe después de cada visita.
          </p>
          <p>
            Benifaió está junto a Alginet, donde tengo mi base, así que el desplazamiento está
            incluido y puedo adaptarme a los horarios que necesite tu gato.
          </p>
        </>
      }
      porQue={
        <>
          <p>
            Llevar a un gato a una residencia o a casa de otra persona suele estresarlo: cambian los
            olores, los ruidos y la rutina. Con visitas a domicilio mantiene sus horarios de comida,
            su arenero y sus escondites de siempre.
          </p>
          <p>
            Es una opción especialmente buena para gatos mayores, con enfermedades crónicas o con
            medicación diaria, que necesitan estabilidad y que alguien vigile cómo comen y beben.
          </p>
        </>
      }
      otrosEnlaces={
        <p>
          ¿Tienes también perro u otras mascotas? Mira el{" "}
          <Link href="/cuidador-mascotas-benifaio" className={enlace}>
            cuidado de mascotas en Benifaió
          </Link>{" "}
          y la{" "}
          <Link href="/alojamiento-perros-alginet" className={enlace}>
            estancia de perros sin jaulas en Alginet
          </Link>
          . También cuido gatos en{" "}
          <Link href="/cuidador-gatos-alginet" className={enlace}>
            Alginet
          </Link>
          , en{" "}
          <Link href="/cuidador-mascotas-ribera-alta" className={enlace}>
            Almussafes y el resto de la Ribera Alta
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
          q: "¿Cubres todo Benifaió?",
          a: "Sí. Cubro todo Benifaió, pisos, casas y chalets, con el desplazamiento incluido.",
        },
        {
          q: "¿Puedo pedir visitas solo algunos días?",
          a: "Sí. Puedes reservar visitas sueltas, por ejemplo un fin de semana, o todos los días durante tus vacaciones. Me escribes por WhatsApp con las fechas y lo organizamos.",
        },
      ]}
    />
  );
}
