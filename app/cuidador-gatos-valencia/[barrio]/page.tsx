import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GatosPuebloPage from "../../components/GatosPuebloPage";
import { barrios, barrioPorSlug } from "../barrios";
import QuienValencia from "../../components/QuienValencia";

type Props = { params: Promise<{ barrio: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return barrios.map((b) => ({ barrio: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = barrioPorSlug((await params).barrio);
  if (!b) return {};
  const url = `https://kuidapet.es/cuidador-gatos-valencia/${b.slug}`;
  const title = `Cuidador de gatos a domicilio en ${b.nombre} | KuidaPet`;
  const description = `Cat sitter en ${b.nombre} (Valencia): cuidamos a tu gato en su casa con comida, arenero, juego, medicación, fotos e informe en cada visita. Desde 24 €.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "es_ES",
      siteName: "KuidaPet",
      images: ["/logo-kuidapet.png"],
    },
  };
}

const enlace = "text-green-700 underline hover:text-green-900";

export default async function Page({ params }: Props) {
  const b = barrioPorSlug((await params).barrio);
  if (!b) notFound();

  const cercanos = b.cerca.map(barrioPorSlug).filter((x) => x !== undefined);

  return (
    <GatosPuebloPage
      pueblo={b.nombre}
      volver={{ href: "/cuidador-gatos-valencia", texto: "← Cuidador de gatos en Valencia" }}
      reservar={{ zona: "tu barrio", intro: "En Valencia capital cuidamos solo gatos." }}
      plural
      quien={<QuienValencia />}
      desplazamiento={`En ${b.nombre} el desplazamiento está incluido, sin suplementos.`}
      intro={b.intro.map((t) => (
        <p key={t}>{t}</p>
      ))}
      porQue={b.porQue.map((t) => (
        <p key={t}>{t}</p>
      ))}
      otrosEnlaces={
        <p>
          También cuidamos gatos en{" "}
          {cercanos.map((c, i) => (
            <span key={c.slug}>
              <Link href={`/cuidador-gatos-valencia/${c.slug}`} className={enlace}>
                {c.nombre}
              </Link>
              {i < cercanos.length - 1 ? ", " : ""}
            </span>
          ))}{" "}
          y en el resto de la zona de Pérez Galdós. Consulta el servicio de{" "}
          <Link href="/cuidador-gatos-valencia" className={enlace}>
            cuidador de gatos en Valencia
          </Link>
          . En Valencia capital solo cuidamos gatos; perros, paseos y pequeñas mascotas los atendemos en{" "}
          <Link href="/cuidador-mascotas-alginet" className={enlace}>
            Alginet
          </Link>
          ,{" "}
          <Link href="/cuidador-mascotas-benifaio" className={enlace}>
            Benifaió
          </Link>{" "}
          y la{" "}
          <Link href="/cuidador-mascotas-ribera-alta" className={enlace}>
            Ribera Alta
          </Link>
          .
        </p>
      }
      faqsPropias={b.faqs}
    />
  );
}
