import { resenas } from "./resenas";

// Reseñas de la ficha de Google, leídas al compilar. El texto se muestra
// entero y sin cambios, con el nombre de quien la escribió y la atribución
// a Google Maps. Sin reseñas de Google (por ejemplo, sin clave) no se muestra nada.

const formatoFecha = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" });

function fecha(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : formatoFecha.format(d);
}

// Con `dentro`, solo la lista y el pie, para meterla en una sección que ya tiene título
// (la de «Lo que opinan nuestros clientes» de la portada).
export default function ResenasGoogleLista({ dentro = false }: { dentro?: boolean }) {
  const { lista, verUrl, escribirUrl } = resenas;
  if (lista.length === 0) return null;

  const contenido = (
    <>
      <ul className="p2-resenas__lista">
        {lista.map((r, i) => {
          const cuando = fecha(r.fecha);
          const estrellas = Math.round(r.nota ?? 0);
          return (
            <li key={`${r.autor}-${i}`} className="p2-caja p2-resena">
              {estrellas > 0 && (
                <p className="p2-resena__estrellas">
                  <span aria-hidden="true">
                    {"★".repeat(estrellas)}
                    <span className="p2-resena__vacias">{"★".repeat(5 - estrellas)}</span>
                  </span>
                  <span className="sr-only">{r.nota} de 5</span>
                </p>
              )}
              <blockquote className="p2-resena__texto" lang={r.idioma ?? undefined}>
                {r.texto}
              </blockquote>
              <p className="p2-resena__autor">
                {r.autorUrl ? (
                  <a href={r.autorUrl} target="_blank" rel="noopener noreferrer nofollow">
                    {r.autor}
                  </a>
                ) : (
                  r.autor
                )}
                {cuando && <span> · {cuando}</span>}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="p2-resenas__pie">
        Reseñas de{" "}
        <span className="p2-atribucion-google" translate="no">
          Google Maps
        </span>
        .{" "}
        <a href={verUrl} target="_blank" rel="noopener noreferrer">
          Ver todas
        </a>{" "}
        ·{" "}
        <a href={escribirUrl} target="_blank" rel="noopener noreferrer">
          Deja la tuya
        </a>
      </p>
    </>
  );

  if (dentro) return contenido;

  return (
    <section id="resenas" className="p2-seccion">
      <div className="p2-wrap">
        <h2>Lo que dicen en Google</h2>
        {contenido}
      </div>
    </section>
  );
}
