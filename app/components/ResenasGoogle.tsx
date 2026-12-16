import { resenas } from "./resenas";

// Recuadro con la nota de la ficha de Google y enlaces para ver y dejar reseñas.
// Solo texto y enlaces: no carga nada de Google ni marca las reseñas como datos estructurados.
export default function ResenasGoogle({ className = "" }: { className?: string }) {
  const { nota, total, verUrl, escribirUrl } = resenas;
  if (total < 1) return null;

  const notaTexto = nota.toFixed(1).replace(".", ",");
  const llenas = Math.round(nota);
  const palabra = total === 1 ? "reseña" : "reseñas";

  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${className}`}>
      <span className="text-base tracking-wider text-amber-500" aria-hidden="true">
        {"★".repeat(llenas)}
        <span className="text-gray-300">{"★".repeat(5 - llenas)}</span>
      </span>
      <span>
        <strong>{notaTexto}</strong> en Google · {total} {palabra}
        <span className="sr-only"> (valoración {notaTexto} de 5)</span>
      </span>
      <a
        href={verUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-green-800 underline underline-offset-2 hover:text-green-950"
      >
        Ver reseñas
      </a>
      <a
        href={escribirUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-green-800 underline underline-offset-2 hover:text-green-950"
      >
        Deja la tuya
      </a>
    </div>
  );
}
