// Bloque que hace visible todo lo que incluye la visita estándar de gatos,
// para que el precio se compare con lo que se recibe, no solo con la cifra.
const incluido = [
  { t: "Visita de 45 a 60 minutos", d: "Tiempo real para comer, limpiar, jugar y mimar, sin prisas." },
  { t: "Hasta 3 gatos sin coste extra", d: "Muchos servicios cobran aparte desde el segundo o el tercero." },
  { t: "Medicación sencilla incluida", d: "Pastilla en la comida, pipeta, jarabe o gotas, sin suplemento." },
  { t: "Fotos, vídeos e informe", d: "En cada visita, para que sepas cómo está sin tener que preguntar." },
  { t: "Mismo precio todo el año", d: "Sin recargos en fines de semana, festivos ni Navidad." },
  { t: "Riego de plantas gratis", d: "Tus plantas también se quedan cuidadas." },
];

export default function QueIncluye({ desplazamiento }: { desplazamiento: string }) {
  return (
    <section className="my-8 rounded-xl border border-green-200 bg-white p-6 text-gray-900">
      <h2 className="text-2xl font-semibold mb-1">Qué incluye la visita de 24 €</h2>
      <p className="mb-5 text-gray-600">{desplazamiento}</p>
      <ul className="grid list-none gap-4 pl-0 sm:grid-cols-2">
        {incluido.map((i) => (
          <li key={i.t} className="flex gap-3">
            <span aria-hidden="true" className="mt-0.5 text-green-600">
              ✔
            </span>
            <span>
              <strong className="block">{i.t}</strong>
              <span className="text-sm text-gray-600">{i.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
