import type { Metadata } from "next";
import Link from "next/link";
import GatosPuebloPage from "./GatosPuebloPage";
import { puebloRiberaPorSlug, pueblosRibera } from "./pueblosRibera";

// Página de gatos para un pueblo de la Ribera Alta con suplemento de desplazamiento.

export function metadataRibera(slug: string): Metadata {
  const p = puebloRiberaPorSlug(slug)!;
  const url = `https://kuidapet.es/cuidador-gatos-${p.slug}`;
  const title = `Cuidador de gatos a domicilio en ${p.nombre} | KuidaPet`;
  const description = `Cuidado de gatos a domicilio en ${p.nombre}: comida, arenero, juego, medicación, fotos e informe en cada visita. Desde 24 € + ${p.sup} € de desplazamiento.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
  };
}

const enlace = "text-green-700 underline hover:text-green-900";

export default function GatosRiberaPage({ slug }: { slug: string }) {
  const p = puebloRiberaPorSlug(slug)!;
  const vecinos = p.vecinos.map((v) => pueblosRibera.find((x) => x.slug === v)!).filter(Boolean);

  return (
    <GatosPuebloPage
      pueblo={p.nombre}
      desplazamiento={`En ${p.nombre} se suma un suplemento de desplazamiento de ${p.sup} € por visita.`}
      intro={p.intro.map((t) => (
        <p key={t}>{t}</p>
      ))}
      porQue={p.porQue.map((t) => (
        <p key={t}>{t}</p>
      ))}
      otrosEnlaces={
        <p>
          En {p.nombre} también cuido perros y pequeñas mascotas: mira el{" "}
          <Link href="/cuidador-mascotas-ribera-alta" className={enlace}>
            cuidado de mascotas en la Ribera Alta
          </Link>
          . Si te vas varios días y tu perro no puede quedarse solo en casa, puede alojarse en mi{" "}
          <Link href="/alojamiento-perros-alginet" className={enlace}>
            piso de Alginet, sin jaulas
          </Link>
          . También cuido gatos en{" "}
          {vecinos.map((v, i) => (
            <span key={v.slug}>
              <Link href={`/cuidador-gatos-${v.slug}`} className={enlace}>
                {v.nombre}
              </Link>
              {i < vecinos.length - 1 ? ", " : ""}
            </span>
          ))}
          ,{" "}
          <Link href="/cuidador-gatos-alginet" className={enlace}>
            Alginet
          </Link>
          ,{" "}
          <Link href="/cuidador-gatos-benifaio" className={enlace}>
            Benifaió
          </Link>{" "}
          y{" "}
          <Link href="/cuidador-gatos-valencia" className={enlace}>
            Valencia capital
          </Link>
          .
        </p>
      }
      queIncluyeDesp={`En ${p.nombre} se suman ${p.sup} € de desplazamiento por visita.`}
      faqsPropias={p.faqs}
    />
  );
}
