import Link from "next/link";
import { barrios } from "../cuidador-gatos-valencia/barrios";
import { pueblosRibera } from "./pueblosRibera";

const grupos = [
  {
    titulo: "Valencia capital (solo gatos)",
    enlaces: [
      { href: "/cuidador-gatos-valencia", texto: "Cuidador de gatos en Valencia" },
      ...barrios.map((b) => ({
        href: `/cuidador-gatos-valencia/${b.slug}`,
        texto: `Gatos en ${b.nombre}`,
      })),
    ],
  },
  {
    titulo: "Alginet",
    enlaces: [
      { href: "/cuidador-gatos-alginet", texto: "Cuidador de gatos en Alginet" },
      { href: "/cuidador-mascotas-alginet", texto: "Cuidado de mascotas en Alginet" },
      { href: "/alojamiento-perros-alginet", texto: "Alojamiento de perros sin jaulas" },
      { href: "/cuidador-perros-alginet", texto: "Cuidador de perros en Alginet" },
      { href: "/paseador-perros-alginet", texto: "Paseador de perros en Alginet" },
    ],
  },
  {
    titulo: "Benifaió",
    enlaces: [
      { href: "/cuidador-gatos-benifaio", texto: "Cuidador de gatos en Benifaió" },
      { href: "/cuidador-mascotas-benifaio", texto: "Cuidado de mascotas en Benifaió" },
      { href: "/cuidador-perros-benifaio", texto: "Cuidador de perros en Benifaió" },
      { href: "/paseador-perros-benifaio", texto: "Paseador de perros en Benifaió" },
    ],
  },
  {
    titulo: "Más zonas y servicios",
    enlaces: [
      { href: "/cuidador-mascotas-ribera-alta", texto: "Cuidador de mascotas en la Ribera Alta" },
      ...pueblosRibera.map((p) => ({ href: `/cuidador-gatos-${p.slug}`, texto: `Gatos en ${p.nombre}` })),
      { href: "/guias", texto: "Guías para cuidar a tu mascota" },
      { href: "/condiciones-de-reserva", texto: "Reservas y cancelación" },
    ],
  },
];

export default function EnlacesServicios() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Servicios por zona</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {grupos.map((g) => (
          <div key={g.titulo} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-xl font-semibold mb-3">{g.titulo}</h3>
            <ul className="space-y-2">
              {g.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="text-green-700 underline hover:text-green-900">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}