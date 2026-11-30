import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guias, guiaPorSlug } from "../guias";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }));
}

const tituloSeo = (t: string) => ((t + " | KuidaPet").length <= 65 ? t + " | KuidaPet" : t);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guiaPorSlug((await params).slug);
  if (!g) return {};
  const url = `https://kuidapet.es/guias/${g.slug}`;
  const title = tituloSeo(g.titulo);
  return {
    title,
    description: g.descripcion,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: g.descripcion,
      url,
      type: "article",
      locale: "es_ES",
      siteName: "KuidaPet",
      images: ["/logo-kuidapet.png"],
    },
  };
}

const enlace = "text-green-700 underline hover:text-green-900";

export default async function Page({ params }: Props) {
  const g = guiaPorSlug((await params).slug);
  if (!g) notFound();
  const url = `https://kuidapet.es/guias/${g.slug}`;

  const articuloLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.titulo,
    description: g.descripcion,
    datePublished: g.fecha,
    dateModified: g.fecha,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "KuidaPet", url: "https://kuidapet.es/" },
    publisher: { "@id": "https://kuidapet.es/#negocio" },
    image: "https://kuidapet.es/logo-kuidapet.png",
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const otras = guias.filter((o) => o.slug !== g.slug);

  return (
    <main className="max-w-3xl mx-auto px-6 py-16 leading-relaxed text-gray-900">
      <p className="mb-6 flex flex-wrap gap-4 text-sm">
        <Link href="/" className={enlace}>
          KuidaPet
        </Link>
        <span aria-hidden="true">›</span>
        <Link href="/guias" className={enlace}>
          Guías
        </Link>
      </p>

      <h1 className="text-4xl font-bold mb-4">{g.titulo}</h1>
      <p className="mb-10 text-lg text-gray-600">{g.descripcion}</p>

      {g.secciones.map((s) => (
        <section key={s.h2} className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">{s.h2}</h2>
          {s.bloques.map((b, i) =>
            b.tipo === "p" ? (
              <p key={i} className="mb-4">
                {b.texto}
              </p>
            ) : b.tipo === "aviso" ? (
              <p key={i} className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
                {b.texto}
              </p>
            ) : (
              <ul key={i} className="mb-4 list-disc space-y-2 pl-6">
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}

      <section className="mb-10 rounded-xl border border-green-200 bg-green-50 p-6">
        <p className="mb-4">
          {g.enlace.frase}{" "}
          <Link href={g.enlace.href} className={enlace}>
            {g.enlace.texto}
          </Link>
          . Visitas a domicilio con fotos, vídeos e informe en cada visita.
        </p>
        <a
          href={
            "https://wa.me/34654533971?text=" +
            encodeURIComponent("Hola, he leído vuestra guía y me gustaría información sobre el cuidado de mi mascota.")
          }
          className="inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white"
        >
          Consultar por WhatsApp
        </a>
      </section>

      <h2 className="text-2xl font-semibold mb-4">Preguntas frecuentes</h2>
      <div className="mb-10 space-y-6">
        {g.faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-xl font-semibold mb-2">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mb-4">Otras guías</h2>
      <ul className="list-disc space-y-2 pl-6">
        {otras.map((o) => (
          <li key={o.slug}>
            <Link href={`/guias/${o.slug}`} className={enlace}>
              {o.titulo}
            </Link>
          </li>
        ))}
      </ul>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articuloLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
