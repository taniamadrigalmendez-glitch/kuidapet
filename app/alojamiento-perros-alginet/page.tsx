import type { Metadata } from "next";
import Link from "next/link";
import BanderaUK from "../components/BanderaUK";
import ResenasGoogle from "../components/ResenasGoogle";
import CalendarioDisponibilidad from "../components/CalendarioDisponibilidad";
import { faqVeterinario, faqAntelacion } from "../components/faqsComunes";
import { NOCHE, NOCHE_ESPECIAL, DIA_EXCLUSIVA, PLAZAS_ALOJAMIENTO, SENAL } from "../components/pagos";

const url = "https://kuidapet.es/alojamiento-perros-alginet";
const title = "Alternativa a la residencia canina en Alginet | KuidaPet";
const description = `¿Buscas residencia canina cerca de Alzira, Algemesí o Carlet? Tu perro se queda en mi piso de Alginet, sin jaulas y con ${PLAZAS_ALOJAMIENTO} perros como máximo. ${NOCHE} €/noche.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { es: url, en: "https://kuidapet.es/en/dog-boarding-alginet" } },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: [{ url: "/fotos/piso/tres-perros.jpg", width: 1600, height: 900 }] },
};

const WHATSAPP =
  "https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero consultar fechas para alojar a mi perro en tu piso de Alginet.");

const piso = [
  { t: "Sin jaulas ni boxes", d: "Tu perro está suelto por el piso, duerme dentro de casa y nunca se queda encerrado." },
  { t: "Puede subirse al sofá y a la cama", d: "Como en casa: si tu perro está acostumbrado a dormir en la cama o echarse en el sofá, aquí también puede." },
  { t: "Climatizado", d: "Calefacción en invierno y aire acondicionado en verano. Nada de pasar frío o calor." },
  { t: `Máximo ${PLAZAS_ALOJAMIENTO} perros`, d: "Pocos perros, poco ruido y atención para cada uno." },
  { t: "Sin niños", d: "Un ambiente tranquilo, ideal para perros mayores, miedosos o que se estresan con facilidad." },
  { t: "Sin fumadores", d: "Aire limpio, importante para perros mayores o con problemas respiratorios." },
  { t: "Siempre la misma persona", d: "Sin turnos ni personal que cambia: tu perro está conmigo todo el tiempo." },
  { t: "Salidas tranquilas", d: "Sale varias veces al día a hacer sus necesidades, sin prisas y a su ritmo." },
];

const comparativa = [
  ["Dónde duerme", "En un box o jaula", "Dentro de casa, sin jaula"],
  ["Salidas", "Patio o pista con muchos perros", "Salidas tranquilas, a su ritmo"],
  ["Sofá y cama", "Normalmente no", "Sí, como en casa"],
  ["Cuántos perros", "Muchos perros a la vez", `Máximo ${PLAZAS_ALOJAMIENTO}`],
  ["Quién lo cuida", "Personal por turnos", "Siempre la misma persona"],
  ["Por la noche", "Normalmente solo", "Acompañado"],
  ["Ruido", "Ladridos constantes", "Ambiente de casa tranquila"],
  ["Medicación y curas", "Según la residencia", "Siguiendo la pauta de su veterinario, al minuto"],
  ["Noticias de tu perro", "Según la residencia", "Fotos, vídeos e informe cada día"],
];

const conviene = [
  "Tu perro es mayor y necesita calma, siestas y salidas cortas y tranquilas.",
  "Está enfermo, toma medicación o se recupera de una operación.",
  "Tiene ansiedad, es miedoso o lo pasa mal con ruido y perros desconocidos.",
  "No se lleva bien con otros perros: puede quedarse en exclusiva.",
  "Es pequeño o sensible y nunca ha dormido en un box.",
  "Es la primera vez que te separas de él y quieres saber cómo está cada día.",
  "No quieres que pase las noches solo en su casa mientras estás fuera.",
];

const especiales = [
  {
    t: "Perros mayores",
    d: "Respeto su ritmo, sus siestas y sus salidas cortas. Si tiene movilidad reducida o incontinencia, me adapto.",
    foto: "/fotos/piso/perro-mayor-manta.jpg",
    alt: "Un perro mayor descansando tapado con una manta",
  },
  {
    t: "Enfermos o en recuperación",
    d: "Medicación, reposo después de una operación y curas sencillas de heridas pequeñas, siempre con la pauta de su veterinario.",
    foto: "/fotos/piso/perrita-sofa-manta.jpg",
    alt: "Una perrita dormida en el sofá sobre una manta",
  },
  {
    t: "Pequeños, sensibles o con ansiedad",
    d: "Perros pequeños que nunca han dormido fuera de casa, miedosos o que se estresan con el ruido: piso tranquilo, sin niños, pocos perros, rutinas fijas y mucha paciencia.",
    foto: "/fotos/piso/westie-calma.jpg",
    alt: "Un westie tranquilo tumbado en casa",
  },
  {
    t: "Que no pueden estar con otros",
    d: "Se quedan en exclusiva. Esos días no acepto más perros.",
    foto: "/fotos/piso/westie-cama.jpg",
    alt: "Un westie descansando solo en la cama",
  },
];

const pasos = [
  { t: "Visita previa gratis", d: "Venís al piso, conozco a tu perro y vemos que está a gusto." },
  { t: "Reserva", d: `Con una señal de ${SENAL} € por Bizum que se descuenta del total. El resto, al dejar a tu perro.` },
  { t: "Durante la estancia", d: "Mantengo sus horarios de comida y medicación, sale tranquilo varias veces al día y te mando fotos, vídeos e informe cada día." },
  { t: "Recogida", d: "Te cuento cómo ha comido, dormido y cómo se ha encontrado." },
];

const faqs = [
  {
    q: "¿Cuánto cuesta dejar a mi perro en tu piso?",
    a: `${NOCHE} € la noche. Si necesita cuidados especiales (medicación compleja, curas, postoperatorio), ${NOCHE_ESPECIAL} € la noche. Si tiene que estar en exclusiva, sin otros perros en el piso, ${DIA_EXCLUSIVA} € al día.`,
  },
  {
    q: "¿Es una residencia canina?",
    a: `No. Es mi piso, donde vivo yo. Tu perro convive conmigo, sin jaulas ni boxes, y con ${PLAZAS_ALOJAMIENTO} perros como máximo. Si buscas una residencia o un hotel para perros pero te preocupa que lo pase mal, esta es la alternativa.`,
  },
  {
    q: "¿Puedo dejar a mi perro si vivo en Alzira, Algemesí o Carlet?",
    a: "Sí. Lo traes a mi piso de Alginet y lo recoges a la vuelta. Antes hacemos una visita previa gratis para que os conozca.",
  },
  {
    q: "¿Usáis jaulas o boxes?",
    a: "No, nunca. Tu perro está suelto por el piso, como en su casa, y duerme dentro, acompañado.",
  },
  {
    q: "¿Mi perro puede subirse al sofá o a la cama?",
    a: "Sí. Puede subirse a los muebles y a la cama, como en su casa. Si en casa no le dejas, dímelo y respetamos tus normas.",
  },
  {
    q: "¿Es una casa con patio?",
    a: "No, es un piso en Alginet, climatizado, sin niños y sin fumadores. No hay patio: tu perro sale varias veces al día a hacer sus necesidades, con calma y a su ritmo.",
  },
  {
    q: "¿Cuántos perros cuidas a la vez?",
    a: `Como máximo ${PLAZAS_ALOJAMIENTO} perros pequeños o medianos, y solo si se llevan bien. Los perros grandes, y los que no pueden convivir con otros, se quedan en exclusiva: esos días no acepto más perros.`,
  },
  {
    q: "Mi perro tiene ansiedad o no se lleva bien con otros perros. ¿Puede quedarse?",
    a: "Sí, y es justo el tipo de perro con el que más me gusta trabajar. En la visita previa lo conozco, respetamos su ritmo y, si lo necesita, se queda en exclusiva, sin otros perros.",
  },
  {
    q: "Mi perro es mayor o está enfermo. ¿Lo puedes cuidar?",
    a: "Sí. Cuido perros mayores, con enfermedades crónicas, en recuperación de una operación o con movilidad reducida. Doy la medicación y hago curas sencillas de heridas pequeñas, siempre siguiendo la pauta de su veterinario. No hago tratamientos veterinarios: si noto algo raro, te aviso y, si hace falta, lo llevo a su veterinario.",
  },
  {
    q: "¿Cuándo es mejor una residencia?",
    a: "Si tu perro es joven, muy sociable y con mucha energía, y lo que necesita es correr al aire libre con otros perros, una residencia con instalaciones exteriores puede encajarle mejor. Mi piso está pensado para perros que necesitan tranquilidad y atención.",
  },
  {
    q: "¿Qué tengo que traer?",
    a: "Su comida, su medicación con la pauta del veterinario por escrito, su cama o una manta con su olor, la correa y, si tiene, su juguete favorito. También necesito su cartilla con las vacunas y la desparasitación al día.",
  },
  {
    q: "¿Cómo reservo?",
    a: `Me escribes por WhatsApp con las fechas. Si hay plaza, quedamos para la visita previa, que es gratis, y, si tu perro está a gusto, reservas con una señal de ${SENAL} € por Bizum que se descuenta del total. El resto lo pagas el día que dejas a tu perro.`,
  },
  {
    q: "¿Y si tengo que cancelar?",
    a: "Si cancelas con 7 días o más de antelación te devuelvo el 100 % de lo pagado, señal incluida. Entre 6 y 4 días antes, el 50 %. Con 3 días o menos, no hay reembolso. Tienes todos los detalles en las condiciones de reserva.",
  },
  {
    q: "¿Dónde está el piso?",
    a: "En Alginet. Por seguridad de los perros que cuido, te doy la dirección exacta cuando quedamos para la visita previa.",
  },
  {
    q: "¿Hablas inglés?",
    a: "Sí, hablo español e inglés. I speak English too.",
  },
  faqVeterinario("mi perro", "tu perro"),
  faqAntelacion(),
];

// Fotos reales de perros que se han quedado en el piso, con permiso de sus dueños.
function Foto({ src, alt, ancho, alto, prioridad, pos }: { src: string; alt: string; ancho: number; alto: number; prioridad?: boolean; pos?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={ancho}
      height={alto}
      loading={prioridad ? undefined : "lazy"}
      fetchPriority={prioridad ? "high" : undefined}
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}

export default function Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main data-portada className="p2 p3">
      {/* PORTADA */}
      <section className="p3-hero">
        <div className="p2-wrap p3-hero__rejilla">
          <div className="p3-hero__texto">
            <p className="p3-miga"><Link href="/">KuidaPet</Link> / Estancia en mi piso</p>
            <h1 className="p3-titular">Alojamiento para perros <span>sin jaulas</span> en Alginet</h1>
            <p className="p2-lead">
              <strong>Tu perro no duerme en una jaula: duerme en mi piso, conmigo, y si quiere, en el sofá o en la cama.</strong>{" "}
              Cuido como máximo {PLAZAS_ALOJAMIENTO} perros a la vez en un piso tranquilo y climatizado de
              Alginet. Me especializo en los perros que peor lo pasan en una residencia: los mayores, los
              enfermos, los que tienen ansiedad y los que no pueden estar con otros perros. Es una
              alternativa a la residencia canina para familias de Alginet, Alzira, Algemesí, Carlet y toda
              la Ribera.
            </p>
            <ul className="p3-chips">
              <li>Sin jaulas</li>
              <li>Climatizado</li>
              <li>Sin niños</li>
              <li>Sin fumadores</li>
              <li>Máx. {PLAZAS_ALOJAMIENTO} perros</li>
            </ul>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario p3-btn">
                Consultar fechas por WhatsApp
              </a>
              <a href="#tarifas" className="p2-btn p3-btn p3-btn--borde">Desde {NOCHE} € la noche</a>
            </div>
            <ResenasGoogle className="mt-5" />
            <p className="p3-idioma">
              Hablo español e inglés · <Link href="/en/dog-boarding-alginet" lang="en"><BanderaUK /> English version</Link>
            </p>
          </div>
          <div className="p3-hero__foto p3-hero__foto--alta">
            <Foto src="/fotos/piso/pastor-sofa.jpg" alt="Un perro tumbado en el sofá del piso, tranquilo" ancho={900} alto={1600} prioridad pos="50% 55%" />
          </div>
        </div>
      </section>

      {/* CÓMO ES MI PISO */}
      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Cómo es mi piso</h2>
            <p className="p2-sub">Un hogar de verdad, pensado para que tu perro esté tranquilo.</p>
          </div>
          <ul className="p3-rasgos">
            {piso.map((p) => (
              <li key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
          <ul className="p3-galeria" aria-label="Perros que se han quedado en el piso">
            <li><Foto src="/fotos/piso/perros-regazo.jpg" alt="Dos perros descansando en el regazo de la cuidadora" ancho={1600} alto={900} /></li>
            <li><Foto src="/fotos/piso/dos-perros-peluche.jpg" alt="Dos perros pequeños compartiendo un peluche" ancho={900} alto={1600} /></li>
            <li><Foto src="/fotos/piso/perrita-juguete.jpg" alt="Una perrita jugando con su juguete" ancho={900} alto={1600} /></li>
          </ul>
        </div>
      </section>

      {/* COMPARATIVA */}
      <section className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>¿Por qué mi piso y no una residencia u hotel canino?</h2>
          </div>
          <div className="p3-tabla">
            <table>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Aspecto</span></th>
                  <th scope="col">Residencia típica</th>
                  <th scope="col" className="p3-tabla__mia">Mi piso</th>
                </tr>
              </thead>
              <tbody>
                {comparativa.map(([fila, residencia, kuidapet]) => (
                  <tr key={fila}>
                    <th scope="row">{fila}</th>
                    <td>{residencia}</td>
                    <td className="p3-tabla__mia">{kuidapet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="p3-foto-ancha">
            <Foto src="/fotos/piso/tres-perros.jpg" alt="Tres perros pequeños juntos en el salón del piso" ancho={1600} alto={900} pos="60% 60%" />
            <figcaption>Tres perros que se llevan bien, juntos en el piso: nunca más de 3 a la vez.</figcaption>
          </figure>
        </div>
      </section>

      {/* CUÁNDO CONVIENE */}
      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap p3-sobre">
          <div className="p3-sobre__foto p3-sobre__foto--alta">
            <Foto src="/fotos/piso/perrita-manta-gris.jpg" alt="Una perrita acurrucada en una manta gris" ancho={900} alto={1600} />
          </div>
          <div>
            <h2>Cuándo te conviene</h2>
            <p className="p2-sub">Mi piso es la mejor opción si:</p>
            <ul className="p3-checks">
              {conviene.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="p3-aviso">
              Si tu perro es joven, muy sociable y lo que necesita es correr al aire libre con otros perros,
              una residencia con instalaciones exteriores puede encajarle mejor. Te lo digo con sinceridad
              en la visita previa.
            </p>
          </div>
        </div>
      </section>

      {/* CUIDADO ESPECIAL */}
      <section className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Perros que necesitan un cuidado especial</h2>
            <p className="p2-sub">No todos los perros necesitan los mismos cuidados. Los que peor lo pasan en una residencia son justo los que mejor conozco.</p>
          </div>
          <ul className="p3-tarjetas p3-tarjetas--cuatro">
            {especiales.map((e) => (
              <li key={e.t} className="p3-tarjeta">
                <div className="p3-tarjeta__foto">
                  <Foto src={e.foto} alt={e.alt} ancho={900} alto={1600} />
                </div>
                <div className="p3-tarjeta__cuerpo">
                  <h3>{e.t}</h3>
                  <p>{e.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="p3-aviso p3-aviso--centro">
            Antes de la estancia te pido la pauta del veterinario por escrito (foto de la receta o del
            informe). La sigo al pie de la letra, no cambio dosis y no hago tratamientos veterinarios: si
            noto algo raro, te aviso enseguida y, si hace falta, lo llevo a su veterinario.
          </p>
        </div>
      </section>

      {/* CÓMO ES UNA ESTANCIA */}
      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Cómo es una estancia</h2>
          </div>
          <ol className="p3-pasos">
            {pasos.map((p, i) => (
              <li key={p.t}>
                <span className="p3-pasos__num">{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PLAZAS LIBRES */}
      <section id="plazas" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Plazas libres</h2>
            <p className="p2-sub">Cuántos perros más caben cada noche. Para confirmar tus fechas, escríbeme por WhatsApp.</p>
          </div>
          <CalendarioDisponibilidad />
        </div>
      </section>

      {/* TARIFAS */}
      <section id="tarifas" className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Tarifas</h2>
          </div>
          <ul className="p3-precios">
            <li>
              <span className="p3-precios__nombre">Estancia</span>
              <span className="p3-precios__cifra">{NOCHE} €</span>
              <span>por noche</span>
            </li>
            <li>
              <span className="p3-precios__nombre">Necesidades especiales</span>
              <span className="p3-precios__cifra">{NOCHE_ESPECIAL} €</span>
              <span>por noche · medicación compleja, curas o postoperatorio</span>
            </li>
            <li>
              <span className="p3-precios__nombre">En exclusiva</span>
              <span className="p3-precios__cifra">{DIA_EXCLUSIVA} €</span>
              <span>por día · sin otros perros en el piso</span>
            </li>
          </ul>
          <p className="p3-aviso p3-aviso--centro">
            Plazas limitadas: como máximo {PLAZAS_ALOJAMIENTO} perros pequeños o medianos a la vez. Los
            perros grandes se aceptan cuando no hay otras reservas esos días. En Navidad, Semana Santa,
            Fallas y verano las fechas se llenan pronto.
          </p>
          <div className="p2-caja p3-requisitos">
            <h3>Requisitos</h3>
            <ul className="p2-lista-info">
              <li>Vacunas y desparasitación al día (cartilla).</li>
              <li>Pauta del veterinario por escrito si toma medicación o necesita curas.</li>
              <li>Visita previa gratis antes de la primera estancia.</li>
            </ul>
            <p>
              <Link href="/condiciones-de-reserva#alojamiento">Condiciones del alojamiento y cancelación</Link>
            </p>
          </div>
        </div>
      </section>

      {/* PREGUNTAS */}
      <section className="p3-seccion">
        <div className="p2-wrap p2-split p2-split--arriba">
          <div className="p2-col">
            <h2>Preguntas frecuentes</h2>
            <div className="p2-faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="p2-foto p2-foto--fija">
            <Foto src="/fotos/piso/perro-mayor-manta-2.jpg" alt="Un perro mayor durmiendo con su manta" ancho={1600} alto={900} pos="40% 50%" />
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="p3-seccion p3-cierre">
        <div className="p2-wrap">
          <div className="p3-cierre__caja">
            <div>
              <h2>¿Tienes fechas? Mira si queda plaza</h2>
              <p className="p2-sub">Respondo en menos de una hora, de 8:00 a 20:00. En español o en inglés.</p>
            </div>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p3-btn p3-btn--blanco">
                Consultar fechas por WhatsApp
              </a>
              <a href="tel:+34654533971" className="p2-btn p3-btn p3-btn--transparente">Llamar al 654 53 39 71</a>
            </div>
            <p className="p3-correo">
              Escríbeme también por correo: <a href="mailto:kuidapetvalencia@gmail.com">kuidapetvalencia@gmail.com</a>
            </p>
          </div>
          <p className="p3-aviso p3-aviso--centro">
            ¿Prefieres que tu perro se quede en su casa? Hago visitas a domicilio en{" "}
            <Link href="/cuidador-perros-alginet">Alginet</Link>,{" "}
            <Link href="/cuidador-perros-benifaio">Benifaió</Link> y el resto de la{" "}
            <Link href="/cuidador-mascotas-ribera-alta">Ribera Alta</Link>.
          </p>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
