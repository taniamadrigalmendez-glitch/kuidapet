import type { Metadata } from "next";
import Link from "next/link";
import BanderaUK from "./components/BanderaUK";
import EnlacesServicios from "./components/EnlacesServicios";
import CalendarioDisponibilidad from "./components/CalendarioDisponibilidad";
import { faqReserva } from "./components/faqsComunes";
import { MED_SENCILLA, MED_COMPLEJA } from "./components/MedicacionInfo";
import { SENAL, PREVISITA, NOCHE, NOCHE_ESPECIAL, DIA_EXCLUSIVA, PLAZAS_ALOJAMIENTO } from "./components/pagos";
import { resenas } from "./components/resenas";
import ResenasGoogleLista from "./components/ResenasGoogleLista";
import TarifasPestanas from "./components/home/TarifasPestanas";
import CalculadoraPresupuesto from "./components/home/CalculadoraPresupuesto";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { es: "/", en: "/en" } },
};

const WHATSAPP =
  "https://wa.me/34654533971?text=Hola,%20he%20encontrado%20KuidaPet%20y%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20el%20cuidado%20de%20mi%20mascota.";

const enlace = "text-green-700 font-semibold hover:underline";

const faqs = [
  {
    q: "¿Cómo funciona la entrega de llaves?",
    a: "La entrega de llaves se realiza durante la pre-visita. En ese momento conocemos a las mascotas, revisamos sus rutinas y resolvemos cualquier duda.",
  },
  {
    q: "¿Qué pasa si mi mascota enferma o necesita ir al veterinario?",
    a: "Te aviso enseguida y, si hace falta, llevo a tu mascota al veterinario que tú me indiques. En la pre-visita apuntamos sus datos y los de tu veterinario de confianza. Los gastos veterinarios corren por cuenta del dueño.",
  },
  {
    q: "¿Con cuánta antelación tengo que reservar?",
    a: "Lo ideal es reservar con 1 o 2 semanas de antelación. En temporada alta (Navidad, Semana Santa, julio, agosto y puentes) te recomiendo hacerlo con 3 o 4 semanas, porque las fechas se llenan antes. Si es de última hora, escríbeme igualmente: si tengo hueco, te ayudo.",
  },
  {
    q: "¿Aceptas estancias largas?",
    a: "Sí, acepto reservas de larga duración, de varias semanas o más. Cuido de tu mascota con la misma rutina todos los días, te envío fotos, vídeos e informe en cada visita y te aviso con tiempo si queda poca comida, arena o medicación.",
  },
  {
    q: "¿Mi perro puede quedarse en tu piso?",
    a: `Sí. En mi piso de Alginet acojo como máximo ${PLAZAS_ALOJAMIENTO} perros a la vez, sin jaulas ni boxes: duermen en el sofá o en la cama, el piso está climatizado y no hay niños ni fumadores. Es ideal para perros mayores, enfermos, recién operados o con ansiedad. Desde ${NOCHE} € la noche.`,
  },
  {
    q: "¿Recibiré fotos y vídeos?",
    a: "Sí. Después de cada visita recibirás fotos, vídeos e información sobre el estado de tu mascota.",
  },
  {
    q: "¿Administras medicación?",
    a: "Sí. La medicación sencilla (pastilla en la comida, pipeta, jarabe o gotas una vez por visita) está incluida. La compleja (pastilla directa en la boca, insulina, o varias medicaciones o limpieza básica de una herida) tiene un suplemento de 3 € por visita. Para tratamientos de dos tomas al día, como la insulina, existe el Plan Medicación (2 visitas de 30 min) por 38 €.",
  },
  {
    q: "¿Regáis las plantas?",
    a: "Sí, es un extra gratis: durante las visitas programadas riego tus plantas sin coste adicional, para que al volver encuentres la casa como la dejaste.",
  },
  {
    q: "¿Qué zonas cubrís?",
    a: "En Alginet, Benifaió y el resto de la Ribera Alta (Algemesí, Carlet, L'Alcúdia, Almussafes y poblaciones cercanas) cuido gatos, perros y pequeñas mascotas a domicilio, y en Alginet tu perro también puede quedarse en mi piso. En Valencia capital solo cuido gatos, en un radio de unos 5 km alrededor de la Avenida Pérez Galdós.",
  },
  {
    q: "¿Cuántas mascotas están incluidas?",
    a: "Las tarifas para gatos y pequeñas mascotas incluyen hasta 3 mascotas. A partir de la cuarta mascota se aplica un suplemento de 3 € por visita.",
  },
  {
    q: "¿Hay suplemento por perros adicionales?",
    a: "Sí. Los perros adicionales compatibles tienen un suplemento de 8 € por visita.",
  },
  { q: "¿Cómo reservo y qué pasa si cancelo?", a: faqReserva().a },
  {
    q: "¿Hablas inglés?",
    a: "Sí, hablo español e inglés. If you prefer, we can talk in English by WhatsApp.",
  },
];

function Precio({ texto, precio }: { texto: string; precio: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-dashed border-gray-200 py-2.5">
      <span>{texto}</span>
      <strong className="text-green-700 whitespace-nowrap">{precio}</strong>
    </li>
  );
}

const pestanas = [
  {
    id: "estancia",
    titulo: "Estancia en mi piso",
    contenido: (
      <div>
        <h3 className="text-xl font-semibold mb-3">Estancia de perros en mi piso de Alginet</h3>
        <ul>
          <Precio texto="Noche de estancia" precio={`${NOCHE} €`} />
          <Precio texto="Perro con necesidades especiales (medicación compleja, curas, postoperatorio)" precio={`${NOCHE_ESPECIAL} €`} />
          <Precio texto="Perro en exclusiva, sin otros perros en el piso (por día)" precio={`${DIA_EXCLUSIVA} €`} />
        </ul>
        <p className="mt-4 text-sm text-gray-600">
          Sin jaulas ni boxes, piso climatizado, sin niños ni fumadores y como máximo {PLAZAS_ALOJAMIENTO} perros a la vez.
        </p>
        <p className="mt-6">
          <Link href="/alojamiento-perros-alginet" className={enlace}>Así es la estancia en mi piso →</Link>
        </p>
      </div>
    ),
  },
  {
    id: "gatos",
    titulo: "Gatos y pequeñas mascotas",
    contenido: (
      <div>
        <h3 className="text-xl font-semibold mb-3">Gatos y pequeñas mascotas</h3>
        <ul>
          <Precio texto="Visita estándar (50 min)" precio="24 €" />
          <Precio texto="Visita ampliada (75-90 min)" precio="35 €" />
          <Precio texto="Plan medicación (2 visitas de 30 min)" precio="38 €" />
          <Precio texto="Compañía prolongada (4 horas)" precio="90 €" />
        </ul>
        <div className="mt-4 text-sm text-gray-600">
          <p><strong>Hasta 3 mascotas incluidas.</strong> Mascota adicional: <strong>+3 € por visita</strong></p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Conejos", "Cobayas y hámsters", "Ratones y jerbos", "Hurones", "Aves domésticas", "Tortugas", "Peces ornamentales"].map((a) => (
              <span key={a} className="rounded-full bg-gray-100 px-3 py-1">{a}</span>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/cuidador-gatos-valencia" className={enlace}>Cuidador de gatos en Valencia →</Link>
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "perros",
    titulo: "Perros a domicilio",
    contenido: (
      <div>
        <h3 className="text-xl font-semibold mb-3">Perros a domicilio</h3>
        <ul>
          <Precio texto="1 perro (50 min)" precio="25 €" />
          <Precio texto="2 perros compatibles (50 min)" precio="33 €" />
          <Precio texto="Visita ampliada (75-90 min)" precio="36 €" />
          <Precio texto="Plan medicación (2 visitas de 30 min)" precio="38 €" />
          <Precio texto="Compañía prolongada (4 horas)" precio="90 €" />
          <Precio texto="Perro adicional compatible" precio="+8 € por visita" />
        </ul>
        <p className="mt-6">
          <Link href="/cuidador-mascotas-alginet" className={enlace}>
            Más información sobre el cuidado de mascotas en Alginet →
          </Link>
        </p>
      </div>
    ),
  },
  {
    id: "extras",
    titulo: "Pre-visita y extras",
    contenido: (
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Pre-visita (cuidado a domicilio)</h3>
          <ul>
            <Precio texto="Pre-visita presencial y entrega de llaves" precio={`${PREVISITA} €`} />
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Desplazamientos</h3>
          <p>
            En Alginet, Benifaió y Valencia capital (unos 5 km alrededor de la Avenida Pérez Galdós) el
            desplazamiento está incluido.
          </p>
          <p className="mt-2">En el resto de pueblos de la Ribera Alta se aplica un pequeño suplemento según la distancia.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Información sobre la medicación</h3>
          <p className="mb-2 font-semibold">Sencilla: incluida en la visita</p>
          <ul className="list-disc pl-6 mb-3 space-y-1">
            {MED_SENCILLA.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="mb-2 font-semibold">Compleja: <strong>+3 € por visita</strong></p>
          <ul className="list-disc pl-6 mb-3 space-y-1">
            {MED_COMPLEJA.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p>
            El Plan Medicación (38 €) está pensado para tratamientos con dos tomas diarias, como la
            insulina. Siempre sigo las pautas de tu veterinario.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Extra gratis: riego de plantas</h3>
          <p>Durante las visitas también puedo encargarme del riego de tus plantas sin coste adicional.</p>
        </div>
      </div>
    ),
  },
];

// Fotos de la portada: generadas con IA, solo para esta página. No muestran el piso ni a la titular.
// En las páginas interiores se usan fotos reales (public/fotos/piso), con permiso de los dueños.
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

// Iconos de trazo sencillo (24×24), del mismo color que el texto.
const iconos = {
  casa: <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5h4v5" />,
  camara: <path d="M4 8h3l2-2.5h6L17 8h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />,
  corazon: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />,
  escudo: <path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6zM8.8 12l2.2 2.2 4.3-4.4" />,
  estrella: <path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 15.9l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" />,
  reloj: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2" />,
  mensaje: <path d="M4 5h16v11H9l-5 4zM8 10h8M8 13h5" />,
  mapa: <path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  llave: <path d="M14.5 9.5a4 4 0 1 1-3.2 3.9L4 20.5M6.5 18l2 2M8.5 16l1.5 1.5" />,
  avion: <path d="m3 13 18-8-6 16-3-7zM12 14l3.5-3.5" />,
};

function Icono({ nombre }: { nombre: keyof typeof iconos }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconos[nombre]}
    </svg>
  );
}

const ventajas = [
  { icono: "casa" as const, titulo: "En mi piso o a domicilio", texto: "Tú eliges dónde" },
  { icono: "camara" as const, titulo: "Fotos y vídeos diarios", texto: "Para que estés tranquilo" },
  { icono: "corazon" as const, titulo: "Cuidado personalizado", texto: "Respeto sus rutinas" },
  { icono: "escudo" as const, titulo: "De confianza", texto: "Y con experiencia" },
];

const servicios = [
  {
    etiqueta: "En mi piso",
    titulo: "Estancia de perros en mi piso",
    texto: `Tu perro se queda conmigo en Alginet, como en casa: sin jaulas, en el sofá o en la cama, con el piso climatizado y como máximo ${PLAZAS_ALOJAMIENTO} perros. Ideal para perros mayores, enfermos o con ansiedad.`,
    precio: `Desde ${NOCHE} € / noche`,
    foto: "/fotos/portada/perro-cama-piso.jpg",
    alt: "Un perro pequeño descansando tranquilo en una cama",
    href: "/alojamiento-perros-alginet",
    boton: "Ver la estancia",
  },
  {
    etiqueta: "En su casa",
    titulo: "Cuidado de perros y gatos a domicilio",
    texto: "Voy a tu casa y tu mascota sigue con su rutina: visitas de 50 minutos con comida, agua, arenero o salida, juego, medicación si la necesita y riego de plantas.",
    precio: "Desde 24 € por visita",
    foto: "/fotos/portada/beagle-gato.jpg",
    alt: "Un beagle y un gato tumbados juntos en una cama para mascotas",
    href: "#tarifas",
    boton: "Ver precios a domicilio",
  },
  {
    etiqueta: "Pequeñas mascotas",
    titulo: "Pequeñas mascotas y cuidados especiales",
    texto: "Conejos, cobayas, hámsters, hurones, aves, tortugas y peces. También medicación, insulina, curas sencillas y compañía de 4 horas para quien no lleva bien la soledad.",
    precio: "Hasta 3 mascotas incluidas",
    foto: "/fotos/portada/pequenas-mascotas.jpg",
    alt: "Un conejo, una cobaya y otras pequeñas mascotas",
    href: "#tarifas",
    boton: "Ver tarifas",
  },
];

const pasos = [
  { icono: "mensaje" as const, titulo: "Escríbeme", texto: "Cuéntame por WhatsApp las fechas, tu zona y cómo es tu mascota. Te respondo en menos de 1 hora con disponibilidad y presupuesto." },
  { icono: "llave" as const, titulo: `Reserva con ${SENAL} €`, texto: `Una señal de ${SENAL} € por Bizum bloquea tus fechas. Se descuenta del total.` },
  { icono: "corazon" as const, titulo: "Nos conocemos", texto: `A domicilio: en la pre-visita (${PREVISITA} €) conozco a tu mascota, repasamos sus rutinas y me das las llaves. Si se queda en mi piso, venís a conocerlo antes.` },
  { icono: "avion" as const, titulo: "Viaja tranquilo", texto: "Cada día recibes fotos, vídeos e informe de cómo está. Estés donde estés." },
];

const visita = [
  { titulo: "Antes", texto: "En la pre-visita apunto horarios, comidas y manías, y recojo las llaves." },
  { titulo: "Durante", texto: "Comida, agua fresca, arenero o salida, juego y compañía. Si hace falta, medicación y riego de plantas." },
  { titulo: "Después", texto: "Te llegan fotos, vídeos y un informe de cómo ha estado." },
];

export default function Home() {
  const notaTexto = resenas.nota.toFixed(1).replace(".", ",");

  return (
    <main data-portada className="p2 p3">
      {/* PORTADA */}
      <section id="inicio" className="p3-hero">
        <div className="p2-wrap p3-hero__rejilla">
          <div className="p3-hero__texto">
            <h1 className="p3-h1">Cuidado de mascotas en la Ribera Alta, alojamiento de perros en Alginet y gatos en Valencia</h1>
            <p className="p3-titular">
              Cuidado de mascotas con la opción que <span>mejor se adapta a vosotros</span>
            </p>
            <p className="p2-lead">
              Cuido a tu gato en su propia casa en Valencia capital (zona Avenida Pérez Galdós)
              y en la Ribera Alta, donde también atiendo perros y pequeñas mascotas. Y si lo
              prefieres, tu perro se queda en mi piso de Alginet, sin jaulas. Medicación, fotos,
              vídeos e informe en cada servicio. Desde 24&nbsp;€.
            </p>
            <ul className="p3-ventajas">
              {ventajas.map((v) => (
                <li key={v.titulo}>
                  <span className="p3-ventajas__icono"><Icono nombre={v.icono} /></span>
                  <strong>{v.titulo}</strong>
                  <small>{v.texto}</small>
                </li>
              ))}
            </ul>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario p3-btn">
                Pedir presupuesto por WhatsApp
              </a>
              <a href="#tarifas" className="p2-btn p3-btn p3-btn--borde">Ver precios</a>
            </div>
            <p className="p3-idioma">
              Hablo español e inglés · <Link href="/en" lang="en"><BanderaUK /> English version</Link>
            </p>
          </div>
          <div className="p3-hero__foto">
            <Foto
              src="/fotos/portada/cuidadora-perro-gato.jpg"
              alt="Una cuidadora acaricia a un perro y a un gato en un salón luminoso"
              ancho={1600}
              alto={900}
              prioridad
              pos="62% 50%"
            />
          </div>
        </div>

        {/* BARRA DE CONFIANZA */}
        <div className="p2-wrap">
          <ul className="p3-confianza">
            <li>
              <span className="p3-confianza__icono p3-confianza__icono--miel"><Icono nombre="estrella" /></span>
              <span>
                <strong>{notaTexto}/5 en Google</strong>
                <a href={resenas.verUrl} target="_blank" rel="noopener noreferrer">{resenas.total} reseñas reales</a>
              </span>
            </li>
            <li>
              <span className="p3-confianza__icono"><Icono nombre="reloj" /></span>
              <span><strong>Todos los días</strong>De 8:00 a 20:00</span>
            </li>
            <li>
              <span className="p3-confianza__icono"><Icono nombre="mensaje" /></span>
              <span><strong>Respondo en menos de 1 hora</strong>Por WhatsApp</span>
            </li>
            <li>
              <span className="p3-confianza__icono"><Icono nombre="mapa" /></span>
              <span><strong>Servicio local</strong>Valencia, Alginet y Ribera Alta</span>
            </li>
          </ul>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>¿Cómo quieres que cuidemos de tu mascota?</h2>
            <p className="p2-sub">Elige la opción que mejor encaja con tu mascota y con tu viaje.</p>
          </div>
          <ul className="p3-tarjetas">
            {servicios.map((s) => (
              <li key={s.titulo} className="p3-tarjeta">
                <div className="p3-tarjeta__foto">
                  <Foto src={s.foto} alt={s.alt} ancho={1000} alto={1000} />
                  <span className="p3-tarjeta__etiqueta">{s.etiqueta}</span>
                </div>
                <div className="p3-tarjeta__cuerpo">
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <p className="p3-tarjeta__precio">{s.precio}</p>
                  {s.href.startsWith("/") ? (
                    <Link href={s.href} className="p3-tarjeta__boton">{s.boton}</Link>
                  ) : (
                    <a href={s.href} className="p3-tarjeta__boton">{s.boton}</a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Así funciona KuidaPet</h2>
            <p className="p2-sub">Cuatro pasos y trato directo conmigo, sin plataformas ni comisiones.</p>
          </div>
          <ol className="p3-pasos">
            {pasos.map((p, i) => (
              <li key={p.titulo}>
                <span className="p3-pasos__icono"><Icono nombre={p.icono} /></span>
                <span className="p3-pasos__num">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
          <div className="p3-visita">
            <h3>Así es una visita a domicilio</h3>
            <ul>
              {visita.map((v) => (
                <li key={v.titulo}>
                  <strong>{v.titulo}</strong>
                  {v.texto}
                </li>
              ))}
            </ul>
          </div>
          <p className="p3-letra">
            Reservas de 1 o 2 visitas: pagas el servicio al reservar. La señal por Bizum y el resto por
            Bizum, transferencia o en efectivo. Si cancelas con más de 7 días de antelación, te devuelvo
            el 100 % de lo pagado. Más detalles en las{" "}
            <Link href="/condiciones-de-reserva">condiciones de reserva</Link>.
          </p>
        </div>
      </section>

      {/* OPINIONES */}
      <section id="opiniones" className="p3-seccion">
        <div className="p2-wrap">
          {/* Nota y número de reseñas: se leen de Google al compilar (components/resenas.ts). */}
          <div className="p3-opiniones">
            <div>
              <h2>Lo que opinan nuestros clientes</h2>
              <p className="p2-sub">Todas las opiniones son reales y se actualizan solas desde mi ficha de Google.</p>
            </div>
            <div className="p3-nota">
              <span className="p3-nota__numero">{notaTexto}</span>
              <span className="p3-nota__estrellas" aria-hidden="true">{"★".repeat(Math.round(resenas.nota))}</span>
              <span>{resenas.total} reseñas en Google<span className="sr-only"> (valoración {notaTexto} de 5)</span></span>
              <div className="p3-nota__botones">
                <a href={resenas.verUrl} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario p3-btn">
                  Ver todas las opiniones en Google
                </a>
                <a href={resenas.escribirUrl} target="_blank" rel="noopener noreferrer" className="p2-btn p3-btn p3-btn--borde">
                  Deja tu opinión
                </a>
              </div>
            </div>
          </div>
          {/* Textos de las reseñas, solo si se han leído de Google al compilar. */}
          <ResenasGoogleLista dentro />
        </div>
      </section>

      {/* PRECIOS */}
      <section id="tarifas" className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Precios</h2>
            <p className="p2-sub">
              Todas las visitas incluyen fotos, vídeos, informe y, como extra gratis, el riego de tus plantas.
            </p>
          </div>
          <div className="p2-caja">
            <ul className="p2-lista-info">
              <li>Visitas a domicilio de 50 minutos</li>
              <li>Hasta 3 pequeñas mascotas incluidas; mascota adicional, +3 € por visita</li>
              <li>Perro adicional compatible: +8 € por visita</li>
              <li>Medicación compleja: +3 € por visita</li>
              <li>Desplazamiento incluido en Alginet, Benifaió y Valencia capital</li>
              <li>
                Perros compatibles: se llevan bien y tienen un tamaño y un ritmo parecidos. Lo
                comprobamos antes de empezar
              </li>
            </ul>
          </div>
          <TarifasPestanas pestanas={pestanas} />
        </div>
      </section>

      {/* CALCULADORA */}
      <section id="presupuesto" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-banner">
            <div className="p3-banner__texto">
              <h2>Calcula tu presupuesto</h2>
              <p className="p2-sub">
                Elige tu zona, el servicio y los días, y mira el precio al momento. Después me lo envías por
                WhatsApp con un clic y te confirmo la disponibilidad.
              </p>
            </div>
            <div className="p3-banner__foto">
              <Foto src="/fotos/portada/beagle-cama.jpg" alt="Un beagle tumbado en una cama mirando a cámara" ancho={1000} alto={1000} />
            </div>
          </div>
          <CalculadoraPresupuesto />
        </div>
      </section>

      {/* SOBRE MÍ */}
      <section id="sobre-mi" className="p3-seccion p2-superficie">
        <div className="p2-wrap p3-sobre">
          <div className="p3-sobre__foto">
            <Foto src="/fotos/portada/perro-caricia.jpg" alt="Una mano acariciando a un perro que descansa tranquilo" ancho={1000} alto={1000} />
          </div>
          <div className="p2-texto">
            <h2>¿Quién va a cuidar de tu mascota?</h2>
            <p>
              Sé lo que se siente al cerrar la puerta de casa y dejar atrás a quien más te espera. Por eso quiero que me conozcas un poco antes de confiarme a tu mascota.
            </p>
            <p>
              Soy la persona que está detrás de KuidaPet. Durante muchos años trabajé en atención al cliente: aprendí a escuchar, a explicar las cosas con claridad y a no olvidar ningún detalle. Pero era un ritmo muy exigente, y sentía que necesitaba algo más tranquilo y con más sentido.
            </p>
            <p>
              Hace cinco años llegué a España y tuve que empezar de cero. Me apunté a una plataforma para cuidar perros y, visita a visita, descubrí una vocación que no sabía que tenía. Los animales me han encantado desde niña, pero fue entonces cuando aprendí de verdad a conocerlos.
            </p>
            <p>
              Cada mascota tiene su personalidad: lo que le gusta y lo que no, cómo pide mimos o cuándo prefiere estar a su aire. Me atrevería a decir que son como nosotros, pero con la inocencia y el amor de un niño. Yo me adapto a su ritmo, les hablo aunque no me entiendan y respeto sus rutinas para que te echen de menos lo justo.
            </p>
            <p>
              En casa vive <strong>Kira</strong>, mi perrita. Ella me acompañó en una etapa difícil y me enseñó todo lo que un animal puede darte: calma, cariño y muy buena energía. Por eso cuido de tu mascota como me gustaría que cuidaran de Kira. KuidaPet es un negocio familiar: en Valencia capital, las visitas a los gatos las hace mi madre, con el mismo método y el mismo cariño.
            </p>
            <p>
              Y a ti no te dejo con la duda: después de cada visita recibes fotos, vídeos y un informe de cómo ha estado. Para que estés tranquilo estés donde estés.
            </p>
            <p className="p3-ingles">
              <strong>Hablo español e inglés.</strong>{" "}
              <span lang="en">I speak English, so we can talk in English too.</span>{" "}
              <Link href="/en" lang="en"><BanderaUK /> English version →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ZONAS */}
      <section id="zonas" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Zonas donde trabajo</h2>
          </div>
          <div className="p3-zonas">
            <div className="p2-caja">
              <h3>Ribera Alta</h3>
              <p>
                Gatos, perros y pequeñas mascotas a domicilio en Alginet, Benifaió, Algemesí, Carlet,
                L&apos;Alcúdia, Almussafes y alrededores.
              </p>
              <Link href="/cuidador-mascotas-alginet" className="p2-enlace">Cuidado de mascotas en Alginet</Link>
            </div>
            <div className="p2-caja">
              <h3>Mi piso en Alginet</h3>
              <p>
                Estancia de perros sin jaulas, con un máximo de {PLAZAS_ALOJAMIENTO} perros. La dirección exacta te la doy al
                confirmar la visita.
              </p>
              <Link href="/alojamiento-perros-alginet" className="p2-enlace">Estancia de perros en Alginet</Link>
            </div>
            <div className="p2-caja">
              <h3>Valencia capital</h3>
              <p>Solo cuidado de gatos, en un radio de unos 5 km alrededor de la Avenida Pérez Galdós.</p>
              <Link href="/cuidador-gatos-valencia" className="p2-enlace">Cuidador de gatos en Valencia</Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISPONIBILIDAD */}
      <section id="disponibilidad" className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <h2>Plazas en mi piso</h2>
          <p className="p2-sub">
            Noches libres para la estancia de perros en Alginet. Para confirmar tus fechas, escríbeme por WhatsApp.
          </p>
          <CalendarioDisponibilidad />
          <p className="p3-aviso p3-aviso--centro">
            <strong>Visitas a domicilio:</strong> no salen en el calendario porque casi siempre hay hueco.{" "}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Escríbeme tus fechas</a> y te
            confirmo en menos de 1 hora.
          </p>
        </div>
      </section>

      {/* PREGUNTAS */}
      <section id="preguntas" className="p3-seccion">
        <div className="p2-wrap p2-split p2-split--arriba">
          <div className="p2-col">
            <h2>Preguntas sobre el cuidado</h2>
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
            <Foto src="/fotos/portada/perro-gato-cama.jpg" alt="Un perro y un gato durmiendo juntos en la cama" ancho={1000} alto={1000} />
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="p3-seccion p3-cierre">
        <div className="p2-wrap">
          <div className="p3-cierre__caja">
            <div>
              <h2>Cuéntame qué necesita tu mascota</h2>
              <p className="p2-sub">Respondo en menos de una hora, de 8:00 a 20:00. En español o en inglés.</p>
            </div>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p3-btn p3-btn--blanco">
                Pedir presupuesto por WhatsApp
              </a>
              <a href="tel:+34654533971" className="p2-btn p3-btn p3-btn--transparente">Llamar al 654 53 39 71</a>
            </div>
            <p className="p3-correo">
              Escríbeme también por correo: <a href="mailto:kuidapetvalencia@gmail.com">kuidapetvalencia@gmail.com</a>
            </p>
          </div>
        </div>
      </section>

      <div className="p2-wrap">
        <EnlacesServicios />
      </div>
    </main>
  );
}
