import type { Metadata } from "next";
import Link from "next/link";
import { guias } from "./guias";

const url = "https://kuidapet.es/guias";
const title = "Guías para cuidar a tu gato y tu mascota | KuidaPet";
const description =
  "Consejos prácticos para cuidar a tu gato, perro o pequeña mascota cuando te vas de viaje: visitas, medicación, residencia o cuidador y cómo preparar tu casa.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const enlace = "text-green-700 underline hover:text-green-900";

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 leading-relaxed text-gray-900">
      <p className="mb-6">
        <Link href="/" className={enlace}>
          ← Volver a KuidaPet
        </Link>
      </p>
      <h1 className="text-4xl font-bold mb-4">Guías para cuidar a tu mascota</h1>
      <p className="mb-10 text-lg text-gray-600">
        Respuestas claras a las dudas más habituales cuando te vas de viaje y tu gato, tu perro o tu
        pequeña mascota se queda en casa.
      </p>
      <div className="grid gap-5">
        {guias.map((g) => (
          <Link
            key={g.slug}
            href={`/guias/${g.slug}`}
            className="block rounded-xl border border-gray-200 bg-white p-6 hover:border-green-400"
          >
            <h2 className="text-xl font-semibold mb-1 text-green-800">{g.titulo}</h2>
            <p className="text-gray-700">{g.resumen}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
