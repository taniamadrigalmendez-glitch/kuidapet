import type { Metadata } from "next";
import Link from "next/link";
import EnlacesServicios from "./components/EnlacesServicios";
import CalendarioDisponibilidad from "./components/CalendarioDisponibilidad";
import ResenasGoogle from "./components/ResenasGoogle";
import ResenasGoogleLista from "./components/ResenasGoogleLista";
import ComoReservar from "./components/ComoReservar";
import { faqReserva } from "./components/faqsComunes";
import { MED_SENCILLA, MED_COMPLEJA } from "./components/MedicacionInfo";
import { MANADA, RUTA_MANADA } from "./components/PaseoManada";
import TarifasPestanas from "./components/home/TarifasPestanas";
import CalculadoraPresupuesto from "./components/home/CalculadoraPresupuesto";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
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
    a: "En Alginet, Benifaió y el resto de la Ribera Alta (Algemesí, Carlet, L'Alcúdia, Almussafes y poblaciones cercanas) cuido gatos, perros y pequeñas mascotas; los paseos de perros son solo en Alginet y Benifaió. En Valencia capital solo cuido gatos, en un radio de unos 5 km alrededor de la Avenida Pérez Galdós.",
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
    q: "¿Las visitas mantienen la misma duración en temporada alta?",
    a: "Durante periodos de alta demanda, como vacaciones, puentes o festivos, las visitas pueden ajustarse a una duración aproximada de entre 30 y 45 minutos para poder atender correctamente a todos los clientes. Los cuidados contratados seguirán realizándose con normalidad, incluyendo alimentación, limpieza, medicación cuando corresponda, fotos, vídeos e informe de seguimiento.",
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
    id: "gatos",
    titulo: "Gatos y pequeñas mascotas",
    contenido: (
      <div>
        <h3 className="text-xl font-semibold mb-3">Gatos y pequeñas mascotas</h3>
        <ul>
          <Precio texto="Visita estándar (45-60 min)" precio="24 €" />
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
    titulo: "Perros",
    contenido: (
      <div>
        <h3 className="text-xl font-semibold mb-3">Perros</h3>
        <ul>
          <Precio texto="1 perro (45-60 min)" precio="25 €" />
          <Precio texto="2 perros compatibles (45-60 min)" precio="33 €" />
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
    id: "paseos",
    titulo: "Paseos",
    contenido: (
      <div>
        <h3 className="text-xl font-semibold mb-2">Paseos</h3>
        <p className="text-red-600 font-bold mb-3">* Servicio disponible exclusivamente en Alginet y Benifaió</p>
        <p className="mb-4 text-gray-700">
          <strong>¿Qué es un perro compatible?</strong> Dos o más perros son compatibles cuando se
          llevan bien entre ellos, tienen un tamaño y un ritmo de paseo parecidos y caminan bien juntos
          con correa. Lo comprobamos en la pre-visita; si no lo son, cada perro pasea por separado.
        </p>
        <ul>
          <Precio texto="30 minutos (1 perro)" precio="13 €" />
          <Precio texto="Cada perro adicional compatible en el paseo de 30 minutos" precio="+9 €" />
          <Precio texto="60 minutos (1 perro)" precio="22 €" />
          <Precio texto="Cada perro adicional compatible en el paseo de 60 minutos" precio="+15 €" />
        </ul>
        <p className="mt-3 text-sm text-gray-600">Ejemplo: 2 perros compatibles, 30 minutos = 22 €; 60 minutos = 37 €.</p>

        <div className="mt-6 rounded-xl bg-green-50 border border-green-200 p-5">
          <h4 className="text-lg font-semibold">Paseo en manada (2 o 3 perros, 45 minutos)</h4>
          <ul className="mt-2">
            <Precio texto="Bono mensual de 20 paseos (lunes a viernes)" precio={`${MANADA.mensual1} € (2 perros: ${MANADA.mensual2} €)`} />
            <Precio texto="Bono de 10 paseos, válido 3 meses" precio={`${MANADA.bono10_1} € (2 perros: ${MANADA.bono10_2} €)`} />
          </ul>
          <p className="mt-2 text-sm text-gray-600">
            Recogida y vuelta a casa incluidas. Los perros potencialmente peligrosos (PPP) y las hembras en
            celo no pueden ir en manada.
          </p>
          <Link href={RUTA_MANADA} className={"inline-block mt-2 " + enlace}>
            Ver horarios, plazas libres y normas del paseo en manada →
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/paseador-perros-alginet" className={enlace}>Más información sobre paseos de perros en Alginet →</Link>
          <Link href="/paseador-perros-benifaio" className={enlace}>Paseos de perros en Benifaió →</Link>
        </div>
      </div>
    ),
  },
  {
    id: "extras",
    titulo: "Pre-visita y extras",
    contenido: (
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Pre-visita</h3>
          <ul>
            <Precio texto="Pre-visita presencial y entrega de llaves" precio="15 €" />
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


// Fotos propias: solo mascotas, nunca la cara de la titular (hasta el alta, 28/12/2026).
// Las de mascotas de clientes necesitan permiso del dueño por escrito.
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

function Fila({ nombre, detalle, precio }: { nombre: string; detalle: string; precio: string }) {
  return (
    <li>
      <span className="p2-fila__nombre">
        {nombre}
        <small>{detalle}</small>
      </span>
      <span className="p2-fila__precio">{precio}</span>
    </li>
  );
}

const capitulos = [
  {
    n: "01",
    titulo: "Antes: la pre-visita",
    texto: "Nos conocemos en tu casa, recojo las llaves y apunto horarios, comidas y manías. Cuesta 15 €.",
    foto: "/fotos/gato-alfombra.jpg",
    alt: "Un gato gris tumbado en la alfombra rodeado de juguetes",
    ancho: 1600,
    alto: 1000,
  },
  {
    n: "02",
    titulo: "Durante: su rutina de siempre",
    texto: "Comida, agua fresca, arenero o salida, juego y compañía. Si hace falta, la medicación y el riego de tus plantas.",
    foto: "/fotos/gato-jugando.jpg",
    alt: "Un gato gris jugando en casa",
    ancho: 1600,
    alto: 900,
  },
  {
    n: "03",
    titulo: "Después: fotos e informe",
    texto: "Al terminar te llegan fotos, vídeos y un informe de cómo ha estado, estés donde estés.",
    foto: "/fotos/perro-jirafa.jpg",
    alt: "Un jack russell descansando en su manta de jirafas",
    ancho: 1600,
    alto: 900,
  },
];

export default function Home() {
  return (
    <main data-portada className="p2">
      {/* PORTADA */}
      <section id="inicio" className="p2-hero">
        <div className="p2-wrap p2-split">
          <div className="p2-hero__texto">
            <p className="p2-kicker">Valencia capital, Alginet y Ribera Alta</p>
            <h1>Cuidador de gatos y mascotas a domicilio en Valencia, Alginet, Benifaió y la Ribera Alta</h1>
            <p className="p2-lead">
              Cuido a tu gato en su propia casa en Valencia capital (zona Avenida Pérez Galdós)
              y en la Ribera Alta, donde también atiendo perros y pequeñas mascotas. Visitas
              personalizadas, medicación, fotos, vídeos e informe en cada servicio. Desde 24&nbsp;€.
            </p>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario">
                Pedir presupuesto por WhatsApp
              </a>
              <a href="#servicios" className="p2-btn p2-btn--tonal">Ver los precios</a>
            </div>
            <ResenasGoogle className="mt-5" />
          </div>
          <div className="p2-foto p2-hero__foto">
            <Foto src="/fotos/hero-gato.jpg" alt="Una gata gris de ojos amarillos tumbada en casa" ancho={1200} alto={1600} prioridad pos="50% 40%" />
            <div className="p2-flotante">
              <span className="p2-flotante__fila"><span className="p2-punto" aria-hidden="true" /> Todos los días <span>8:00 a 20:00</span></span>
              <strong>Respondo en menos de 1 hora</strong>
            </div>
          </div>
        </div>
      </section>

      {/* PRECIOS */}
      <section id="servicios" className="p2-seccion">
        <div className="p2-wrap p2-split">
          <div className="p2-col">
            <h2>Precios del cuidado a domicilio</h2>
            <p className="p2-sub">Precio por visita. La medicación sencilla va incluida.</p>
            <ul className="p2-filas">
              <Fila nombre="Visita a gatos" detalle="45 a 60 minutos, hasta 3 gatos" precio="24 €" />
              <Fila nombre="Visita a perros" detalle="Comida, salida corta y compañía" precio="25 €" />
              <Fila nombre="Dos perros que conviven" detalle="Una sola visita" precio="33 €" />
              <Fila nombre="Plan medicación" detalle="2 visitas de 30 minutos al día" precio="38 €" />
              <Fila nombre="Compañía de 4 horas" detalle="Para quien no lleva bien la soledad" precio="90 €" />
            </ul>
            <a href="#tarifas" className="p2-enlace">Ver todas las tarifas y extras</a>
          </div>
          <div className="p2-foto">
            <Foto src="/fotos/perro-manta.jpg" alt="Un perro de ojo azul acurrucado en una manta gris" ancho={1200} alto={1500} />
          </div>
        </div>
      </section>

      {/* ASÍ ES UNA VISITA */}
      <section id="visita" className="p2-seccion">
        <div className="p2-wrap">
          <h2>Así es una visita</h2>
          <p className="p2-sub">Siempre en el mismo orden, para que tu mascota no note el cambio.</p>
          <ol className="p2-capitulos">
            {capitulos.map((c) => (
              <li key={c.n} className="p2-capitulo">
                <div className="p2-foto">
                  <Foto src={c.foto} alt={c.alt} ancho={c.ancho} alto={c.alto} />
                </div>
                <div className="p2-capitulo__tarjeta">
                  <span className="p2-capitulo__num">{c.n} / 03</span>
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PASEOS */}
      <section id="paseos" className="p2-seccion p2-oscuro">
        <div className="p2-wrap p2-split">
          <div className="p2-col">
            <p className="p2-etiqueta">Nuevo en Alginet y Benifaió · Plazas limitadas</p>
            <h2>Paseos en manada por la huerta</h2>
            <p className="p2-sub">
              Que tu perro no pase el día solo. De lunes a viernes por la mañana, 45 minutos entre
              naranjos con 2 o 3 perros que se llevan bien, con recogida y vuelta a casa.
            </p>
            <ul className="p2-filas">
              <Fila nombre="Paseo suelto" detalle="30 o 60 minutos" precio="desde 13 €" />
              <Fila nombre="Bono de 10 paseos" detalle={`En manada, válido 3 meses · 2 perros: ${MANADA.bono10_2} €`} precio={`${MANADA.bono10_1} €`} />
              <Fila nombre="Bono de 20 paseos al mes" detalle={`7,50 € cada paseo · 2 perros: ${MANADA.mensual2} €`} precio={`${MANADA.mensual1} €`} />
            </ul>
            <div className="p2-botones">
              <Link href={RUTA_MANADA} className="p2-btn p2-btn--claro">Ver plazas libres</Link>
            </div>
          </div>
          <div className="p2-foto">
            <Foto src="/fotos/paseo-huerta.jpg" alt="Dos perros paseando por un camino junto a los naranjos" ancho={1200} alto={1600} />
          </div>
        </div>
      </section>

      {/* TARIFAS COMPLETAS */}
      {/* RESEÑAS DE GOOGLE (solo si se han leído de Google al compilar) */}
      <ResenasGoogleLista />

      <section id="tarifas" className="p2-seccion p2-superficie">
        <div className="p2-wrap">
          <h2>Todas las tarifas</h2>
          <p className="p2-sub">
            Todas las visitas incluyen fotos, vídeos, informe y, como extra gratis, el riego de tus plantas.
          </p>
          <div className="p2-caja">
            <ul className="p2-lista-info">
              <li>Hasta 3 pequeñas mascotas incluidas; mascota adicional, +3 € por visita</li>
              <li>Perro adicional compatible: +8 € por visita</li>
              <li>Paseos: +9 € por perro adicional en 30 minutos y +15 € en 60 minutos</li>
              <li>Medicación compleja: +3 € por visita</li>
              <li>Desplazamiento incluido en Alginet, Benifaió y Valencia capital</li>
              <li>En temporada alta las visitas pueden durar entre 30 y 45 minutos</li>
              <li>
                Perros compatibles: se llevan bien, tienen un tamaño y un ritmo parecidos y pueden pasear
                juntos con seguridad. Lo comprobamos en la pre-visita
              </li>
            </ul>
          </div>
          <TarifasPestanas pestanas={pestanas} />
        </div>
      </section>

      {/* CALCULADORA */}
      <section id="presupuesto" className="p2-seccion">
        <div className="p2-wrap">
          <h2>Calcula tu presupuesto</h2>
          <p className="p2-sub">
            Elige tu zona, el servicio y los días, y mira el precio al momento. Después me lo envías por
            WhatsApp con un clic y te confirmo la disponibilidad.
          </p>
          <CalculadoraPresupuesto />
        </div>
      </section>

      {/* SOBRE MÍ */}
      <section id="sobre-mi" className="p2-seccion p2-superficie">
        <div className="p2-wrap p2-texto">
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
          <p className="p2-nota">Hablo español e inglés.</p>
        </div>
      </section>

      {/* ZONAS */}
      <section id="zonas" className="p2-seccion">
        <div className="p2-wrap">
          <h2>Zonas del cuidado a domicilio</h2>
          <div className="p2-dos">
            <div className="p2-caja">
              <h3>Ribera Alta</h3>
              <p>
                Gatos, perros y pequeñas mascotas en Alginet, Benifaió, Algemesí, Carlet, L&apos;Alcúdia,
                Almussafes y alrededores. Paseos de perros solo en Alginet y Benifaió.
              </p>
              <Link href="/cuidador-mascotas-alginet" className="p2-enlace">Cuidado de mascotas en Alginet</Link>
            </div>
            <div className="p2-caja">
              <h3>Valencia capital</h3>
              <p>Solo cuidado de gatos, en un radio de unos 5 km alrededor de la Avenida Pérez Galdós.</p>
              <Link href="/cuidador-gatos-valencia" className="p2-enlace">Cuidador de gatos en Valencia</Link>
            </div>
          </div>
          <ComoReservar />
        </div>
      </section>

      {/* DISPONIBILIDAD */}
      <section id="disponibilidad" className="p2-seccion p2-superficie">
        <div className="p2-wrap">
          <h2>Disponibilidad</h2>
          <p className="p2-sub">Calendario orientativo. Para confirmar tus fechas, escríbeme por WhatsApp.</p>
          <CalendarioDisponibilidad />
        </div>
      </section>

      {/* PREGUNTAS */}
      <section id="preguntas" className="p2-seccion">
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
            <Foto src="/fotos/gato-blanconegro.jpg" alt="Un gato blanco y negro de pelo largo descansando en casa" ancho={1000} alto={1250} />
          </div>
        </div>
      </section>

      {/* CIERRE */}
      <section id="reservar" className="p2-seccion p2-cierre">
        <div className="p2-wrap">
          <div className="p2-cierre__cabeza">
            <div>
              <h2>Cuéntame qué necesita tu mascota</h2>
              <p className="p2-sub">Respondo en menos de una hora, de 8:00 a 20:00.</p>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario">
              Pedir presupuesto por WhatsApp
            </a>
          </div>
          <div className="p2-foto p2-cierre__foto">
            <Foto src="/fotos/perro-juguete.jpg" alt="Un perro tricolor tumbado en su manta mirando a cámara" ancho={1440} alto={656} />
          </div>
        </div>
      </section>

      <div className="p2-wrap">
        <EnlacesServicios />
      </div>
    </main>
  );
}
