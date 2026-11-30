import type { Metadata } from "next";
import Link from "next/link";
import EnlacesServicios from "./components/EnlacesServicios";
import ResenaGoogle from "./components/ResenaGoogle";
import CalendarioDisponibilidad from "./components/CalendarioDisponibilidad";
import ComoReservar from "./components/ComoReservar";
import { faqReserva } from "./components/faqsComunes";
import { MED_SENCILLA, MED_COMPLEJA } from "./components/MedicacionInfo";
import { MANADA, RUTA_MANADA } from "./components/PaseoManada";
import ManadaIlustracion from "./components/ManadaIlustracion";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-8">
<div className="flex justify-center mb-0">
  <img
    src="/logo-kuidapet.webp"
    fetchPriority="high"
    alt="KuidaPet, cuidado de gatos y mascotas a domicilio"
    width={384}
    height={384}
    className="w-72 md:w-96 h-auto"
  />
</div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-center">
  Cuidador de gatos y mascotas a domicilio en Valencia, Alginet, Benifaió y la Ribera Alta
</h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 text-center">
  Cuido a tu gato en su propia casa en Valencia capital (zona Avenida Pérez Galdós)
  y en la Ribera Alta, donde también atiendo perros y pequeñas mascotas. Visitas
  personalizadas, medicación, fotos, vídeos e informe en cada servicio.
</p>


        <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm md:text-base">
          <div>✅ Respuesta en 1 hora como máximo</div>
          <div>✅ Español e inglés</div>
          <div>✅ Medicación</div>
          <div>✅ Fotos y vídeos</div>
          <div>✅ Extra gratis: riego de plantas</div>
        </div>
<div className="flex justify-center">
        <a
          href="https://wa.me/34654533971?text=Hola,%20he%20encontrado%20KuidaPet%20y%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20el%20cuidado%20de%20mi%20mascota."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl bg-green-600 px-8 py-4 text-white font-semibold hover:bg-green-700"
        >
          Solicitar presupuesto por WhatsApp
        </a>
       </div>

      </section>

      {/* DESTACADO: PASEO EN MANADA */}
      <section className="max-w-6xl mx-auto px-6 pb-10">
        <Link
          href={RUTA_MANADA}
          aria-label="Ver horarios, plazas libres y normas del paseo en manada"
          className="group rounded-2xl border-2 border-green-500 bg-green-50 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition hover:shadow-lg hover:-translate-y-0.5 hover:bg-green-100"
        >
          <div className="w-full md:w-64 shrink-0">
            <ManadaIlustracion alto={160} />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-green-700 mb-1">
              Nuevo en Alginet y Benifaió · Plazas limitadas
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              🐕 Paseo en manada: que tu perro no pase el día solo
            </h2>
            <p className="text-gray-700">
              Grupos de 2 o 3 perros compatibles, 45 minutos por la huerta, con recogida y vuelta a
              casa. <strong>Bono de 20 paseos al mes por {MANADA.mensual1} €</strong>, solo 7,50 € por paseo.
            </p>
          </div>
          <span className="shrink-0 inline-block rounded-xl bg-green-600 px-6 py-3 text-white font-semibold group-hover:bg-green-700 text-center">
            Ver plazas libres →
          </span>
        </Link>
      </section>

      {/* BENEFICIOS */}
      <section className="bg-gray-50 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-10">
            ¿Por qué elegir KuidaPet?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white rounded-xl p-6 border">
              <h3 className="font-semibold mb-2">
                Atención personalizada
              </h3>

              <p>
                Cada mascota recibe atención adaptada a sus necesidades y rutina.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border">
              <h3 className="font-semibold mb-2">
                Seguimiento diario
              </h3>

              <p>
                Fotos, vídeos e informe personalizado después de cada visita.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border">
              <h3 className="font-semibold mb-2">
                Extra gratis
              </h3>

              <p>
                Riego de tus plantas durante las visitas, sin coste adicional.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* SERVICIOS */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-3xl font-bold mb-10">
          Servicios
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="border rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              🐱 Gatos y pequeñas mascotas
            </h3>

            <p>
  Alimentación, agua fresca, limpieza básica,
  compañía, fotos, vídeos e informe personalizado.
</p>

<div className="mt-4 text-sm text-gray-600">
  <p className="mb-3 font-medium">
    También cuidamos:
  </p>

  <ul className="space-y-1">
    <li>🐰 Conejos</li>
    <li>🐹 Cobayas y hámsters</li>
    <li>🐭 Ratones y jerbos</li>
    <li>🦦 Hurones</li>
    <li>🐦 Aves domésticas</li>
    <li>🐢 Tortugas</li>
    <li>🐠 Peces ornamentales</li>
  </ul>
</div>
          </div>

          <div className="border rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              🐶 Perros
            </h3>

            <p>
              Alimentación, compañía, enriquecimiento,
              salida corta para necesidades y seguimiento.
            </p>
          </div>

          <div className="border rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              💊 Administración de medicación
            </h3>

            <p>
              Siguiendo siempre las pautas facilitadas por el veterinario.
            </p>
          </div>

          <div className="border rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3">
              🚶 Paseos para perros
          </h3>

            <p>
                Servicio disponible exclusivamente en Alginet y Benifaió.
            </p>

            <Link
              href="/paseador-perros-alginet"
              className="inline-block mt-3 text-green-600 font-semibold hover:underline"
            >
              Más información sobre paseos →
            </Link>
          </div>

        </div>

      </section>

      {/* TARIFAS */}
      <section className="bg-gray-50 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-4">
            Tarifas
          </h2>

          <p className="text-gray-600 mb-10">
            Todas las visitas incluyen fotos, vídeos, informe personalizado y, como extra gratis, riego de plantas.
          </p>
<div className="bg-amber-50 border border-amber-300 rounded-xl p-6 mb-8">
  <h3 className="font-bold text-lg mb-3">
    ℹ️ Información importante
  </h3>

  <ul className="space-y-2">
    <li>✅ Hasta 3 pequeñas mascotas incluidas</li>
    <li>✅ Mascota adicional: +3 € por visita</li>
    <li>✅ Perros compatibles: se llevan bien entre ellos, tienen un tamaño y un ritmo parecidos y pueden estar y pasear juntos con seguridad. Lo comprobamos en la pre-visita</li>
    <li>✅ Perro adicional compatible: +8 € por visita</li>
    <li>✅ Paseos: +9 € por cada perro adicional compatible en el paseo de 30 minutos y +15 € en el de 60 minutos</li>
    <li>✅ Medicación compleja: +3 € por visita</li>
    <li>✅ Extra gratis: riego de plantas</li>
    <li>✅ Desplazamiento incluido en Alginet, Benifaió y Valencia capital</li>
    <li>✅ En temporada alta las visitas pueden ajustarse a una duración aproximada de entre 30 y 45 minutos</li>

  </ul>
</div>
          <div className="space-y-8">

            <details className="bg-white border rounded-xl p-6">
  <summary className="text-2xl font-semibold cursor-pointer list-none">
    🐱🐰🐹 Gatos y pequeñas mascotas
  </summary>

  <div className="mt-4">
    <ul className="space-y-2">
      <li>Visita estándar (45-60 min): <strong>24 €</strong></li>
      <li>Visita ampliada (75-90 min): <strong>35 €</strong></li>
      <li>Plan medicación (2 visitas de 30 min): <strong>38 €</strong></li>
      <li>Compañía prolongada (4 horas): <strong>90 €</strong></li>
    </ul>

    <div className="mt-4 text-sm text-gray-600">
      <p><strong>Hasta 3 mascotas incluidas.</strong></p>
      <p>Mascota adicional: <strong>+3 € por visita</strong></p>

      <div className="mt-4 flex flex-wrap gap-4">
        <span>🐰 Conejos</span>
        <span>🐹 Cobayas y hámsters</span>
        <span>🐭 Ratones y jerbos</span>
        <span>🦦 Hurones</span>
        <span>🐦 Aves domésticas</span>
        <span>🐢 Tortugas</span>
        <span>🐠 Peces ornamentales</span>
      </div>
      <div className="mt-6">
  <Link
    href="/cuidador-gatos-valencia"
    className="text-green-600 font-semibold hover:underline"
  >
    Cuidador de gatos en Valencia →
  </Link>
</div>
    </div>
  </div>
</details>

            <details className="bg-white border rounded-xl p-6">
  <summary className="text-2xl font-semibold cursor-pointer list-none">
    🐶 Perros
  </summary>

  <div className="mt-4">
    <ul className="space-y-2">
      <li>1 perro (45-60 min): <strong>25 €</strong></li>
      <li>2 perros compatibles (45-60 min): <strong>33 €</strong></li>
      <li>Visita ampliada (75-90 min): <strong>36 €</strong></li>
      <li>Plan medicación (2 visitas de 30 min): <strong>38 €</strong></li>
      <li>Compañía prolongada (4 horas): <strong>90 €</strong></li>
    </ul>

    <p>
  Perro adicional compatible:
  <strong> +8 € por visita</strong>
</p>

<div className="mt-6">
  <Link
    href="/cuidador-mascotas-alginet"
    className="text-green-600 font-semibold hover:underline"
  >
    Más información sobre el cuidado de mascotas en Alginet →
  </Link>
</div>

</div>
</details>

           <details className="bg-white border rounded-xl p-6">
  <summary className="text-2xl font-semibold cursor-pointer list-none">
    🚶 Paseos
  </summary>

  <div className="mt-4">

    <p className="text-red-600 font-bold mb-3">
      * Servicio disponible exclusivamente en Alginet y Benifaió
    </p>

    <p className="mb-4 text-gray-700">
      <strong>¿Qué es un perro compatible?</strong> Dos o más perros son compatibles cuando se
      llevan bien entre ellos, tienen un tamaño y un ritmo de paseo parecidos y caminan bien juntos
      con correa. Lo comprobamos en la pre-visita; si no lo son, cada perro pasea por separado.
    </p>

    <ul className="space-y-2">
      <li>30 minutos (1 perro): <strong>13 €</strong></li>
      <li>Cada perro adicional compatible en el paseo de 30 minutos: <strong>+9 €</strong></li>
      <li>60 minutos (1 perro): <strong>22 €</strong></li>
      <li>Cada perro adicional compatible en el paseo de 60 minutos: <strong>+15 €</strong></li>
    </ul>

    <p className="mt-3 text-sm text-gray-600">
      Ejemplo: 2 perros compatibles, 30 minutos = 22 €; 60 minutos = 37 €.
    </p>

    <h4 className="mt-6 text-lg font-semibold">Paseo en manada (2 o 3 perros, 45 minutos)</h4>
    <ul className="space-y-2 mt-2">
      <li>Bono mensual de 20 paseos (lunes a viernes): <strong>150 €</strong> (2 perros de la misma casa: <strong>220 €</strong>)</li>
      <li>Bono de 10 paseos, válido 3 meses: <strong>80 €</strong> (2 perros de la misma casa: <strong>120 €</strong>)</li>
    </ul>
    <p className="mt-2 text-sm text-gray-600">
      Recogida y vuelta a casa incluidas. Los perros potencialmente peligrosos (PPP) y las hembras en
      celo no pueden ir en manada.
    </p>
    <Link
      href={RUTA_MANADA}
      className="inline-block mt-2 text-green-600 font-semibold hover:underline"
    >
      Ver horarios, plazas libres y normas del paseo en manada →
    </Link>

    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
      <Link
        href="/paseador-perros-alginet"
        className="text-green-600 font-semibold hover:underline"
      >
        Más información sobre paseos de perros en Alginet →
      </Link>
      <Link
        href="/paseador-perros-benifaio"
        className="text-green-600 font-semibold hover:underline"
      >
        Paseos de perros en Benifaió →
      </Link>
    </div>

  </div>
</details>

            <details className="bg-white border rounded-xl p-6">
  <summary className="text-2xl font-semibold cursor-pointer list-none">
    🔑 Pre-visita
  </summary>

  <div className="mt-4">
    <p>
      Pre-visita presencial y entrega de llaves:
      <strong> 15 €</strong>
    </p>
  </div>
</details>

            <div className="bg-white border rounded-xl p-6">
              <h3 className="text-2xl font-semibold mb-4">
                🚗 Desplazamientos
              </h3>

              <p>
                En Alginet, Benifaió y Valencia capital (unos 5 km alrededor de la Avenida Pérez Galdós) el desplazamiento está incluido.
              </p>

              <p className="mt-3">
                En el resto de pueblos de la Ribera Alta se aplica un pequeño suplemento según la distancia.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">
                💊 Información sobre la medicación
              </h3>

              <p className="mb-2 font-semibold">Sencilla: incluida en la visita</p>
              <ul className="list-disc pl-6 mb-3 space-y-1">
                {MED_SENCILLA.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>

              <p className="mb-2 font-semibold">
                Compleja: <strong>+3 € por visita</strong>
              </p>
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

            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">
                🌿 Extra gratis: riego de plantas
              </h3>

              <p>
                Durante las visitas también puedo encargarme del riego de tus plantas sin coste adicional.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* SOBRE MÍ */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-3xl mx-auto px-6 text-lg leading-relaxed">
          <h2 className="text-3xl font-bold mb-6">¿Quién va a cuidar de tu mascota?</h2>
          <p className="mb-4">
            Sé lo que se siente al cerrar la puerta de casa y dejar atrás a quien más te espera. Por eso quiero que me conozcas un poco antes de confiarme a tu mascota.
          </p>
          <p className="mb-4">
            Soy la persona que está detrás de KuidaPet. Durante muchos años trabajé en atención al cliente: aprendí a escuchar, a explicar las cosas con claridad y a no olvidar ningún detalle. Pero era un ritmo muy exigente, y sentía que necesitaba algo más tranquilo y con más sentido.
          </p>
          <p className="mb-4">
            Hace cinco años llegué a España y tuve que empezar de cero. Me apunté a una plataforma para cuidar perros y, visita a visita, descubrí una vocación que no sabía que tenía. Los animales me han encantado desde niña, pero fue entonces cuando aprendí de verdad a conocerlos.
          </p>
          <p className="mb-4">
            Cada mascota tiene su personalidad: lo que le gusta y lo que no, cómo pide mimos o cuándo prefiere estar a su aire. Me atrevería a decir que son como nosotros, pero con la inocencia y el amor de un niño. Yo me adapto a su ritmo, les hablo aunque no me entiendan 😄 y respeto sus rutinas para que te echen de menos lo justo.
          </p>
          <p className="mb-4">
            En casa vive <strong>Kira</strong>, mi perrita. Ella me acompañó en una etapa difícil y me enseñó todo lo que un animal puede darte: calma, cariño y muy buena energía. Por eso cuido de tu mascota como me gustaría que cuidaran de Kira. KuidaPet es un negocio familiar: en Valencia capital, las visitas a los gatos las hace mi madre, con el mismo método y el mismo cariño.
          </p>
          <p className="mb-4">
            Y a ti no te dejo con la duda: después de cada visita recibes fotos, vídeos y un informe de cómo ha estado. Para que estés tranquilo estés donde estés.
          </p>
          <p className="text-base text-gray-600">Hablo español e inglés.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6">
        <ResenaGoogle />
      </div>

      {/* ZONAS */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-3xl font-bold mb-10">
          Zonas de servicio
        </h2>

        <div className="space-y-6">

          <div>
            <h3 className="font-semibold text-xl">
              Ribera Alta
            </h3>

            <p>
              Gatos, perros y pequeñas mascotas en Alginet, Benifaió, Algemesí, Carlet, L&apos;Alcúdia,
              Almussafes y alrededores. Paseos de perros solo en Alginet y Benifaió.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-xl">
              Valencia capital
            </h3>

            <p>
              Solo cuidado de gatos, en un radio de unos 5 km alrededor de la Avenida Pérez Galdós.
            </p>
          </div>

        </div>

      </section>
{/* CÓMO RESERVAR */}
<div className="max-w-6xl mx-auto px-6">
  <ComoReservar />
</div>
{/* DISPONIBILIDAD */}
<section className="bg-green-50 py-16">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl font-bold mb-4 text-center">
      Disponibilidad
    </h2>
    <p className="text-gray-600 mb-8 text-center">
      Calendario orientativo. Para confirmar tus fechas, escríbeme por WhatsApp.
    </p>
    <CalendarioDisponibilidad />
  </div>
</section>
{/* FAQ */}
<section className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-3xl font-bold mb-10">
    Preguntas frecuentes
  </h2>

  <details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Cómo funciona la entrega de llaves?
  </summary>

  <p className="mt-4">
    La entrega de llaves se realiza durante la pre-visita. En ese momento conocemos a las mascotas, revisamos sus rutinas y resolvemos cualquier duda.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Qué pasa si mi mascota enferma o necesita ir al veterinario?
  </summary>

  <p className="mt-4">
    Te aviso enseguida y, si hace falta, llevo a tu mascota al veterinario que tú me indiques. En la pre-visita apuntamos sus datos y los de tu veterinario de confianza. Los gastos veterinarios corren por cuenta del dueño.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Con cuánta antelación tengo que reservar?
  </summary>

  <p className="mt-4">
    Lo ideal es reservar con 1 o 2 semanas de antelación. En temporada alta (Navidad, Semana Santa, julio, agosto y puentes) te recomiendo hacerlo con 3 o 4 semanas, porque las fechas se llenan antes. Si es de última hora, escríbeme igualmente: si tengo hueco, te ayudo.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Aceptas estancias largas?
  </summary>

  <p className="mt-4">
    Sí, acepto reservas de larga duración, de varias semanas o más. Cuido de tu mascota con la misma rutina todos los días, te envío fotos, vídeos e informe en cada visita y te aviso con tiempo si queda poca comida, arena o medicación.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Recibiré fotos y vídeos?
  </summary>

  <p className="mt-4">
    Sí. Después de cada visita recibirás fotos, vídeos e información sobre el estado de tu mascota.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Administras medicación?
  </summary>

  <p className="mt-4">
    Sí. La medicación sencilla (pastilla en la comida, pipeta, jarabe o gotas una vez por visita) está incluida. La compleja (pastilla directa en la boca, insulina, o varias medicaciones y curas) tiene un suplemento de 3 € por visita. Para tratamientos de dos tomas al día, como la insulina, existe el Plan Medicación (2 visitas de 30 min) por 38 €.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Regáis las plantas?
  </summary>

  <p className="mt-4">
    Sí, es un extra gratis: durante las visitas programadas riego tus plantas sin coste adicional, para que al volver encuentres la casa como la dejaste.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Qué zonas cubrís?
  </summary>

  <p className="mt-4">
    En Alginet, Benifaió y el resto de la Ribera Alta (Algemesí, Carlet, L&apos;Alcúdia, Almussafes y poblaciones cercanas) cuido gatos, perros y pequeñas mascotas; los paseos de perros son solo en Alginet y Benifaió. En Valencia capital solo cuido gatos, en un radio de unos 5 km alrededor de la Avenida Pérez Galdós.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Cuántas mascotas están incluidas?
  </summary>

  <p className="mt-4">
    Las tarifas para gatos y pequeñas mascotas incluyen hasta 3 mascotas. A partir de la cuarta mascota se aplica un suplemento de 3 € por visita.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Hay suplemento por perros adicionales?
  </summary>

  <p className="mt-4">
    Sí. Los perros adicionales compatibles tienen un suplemento de 8 € por visita.
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Cómo reservo y qué pasa si cancelo?
  </summary>

  <p className="mt-4">
    {faqReserva().a}
  </p>
</details>

<details className="border rounded-xl p-6">
  <summary className="font-semibold text-lg cursor-pointer">
    ¿Las visitas mantienen la misma duración en temporada alta?
  </summary>

  <p className="mt-4">
    Durante periodos de alta demanda, como vacaciones, puentes o festivos, las visitas pueden ajustarse a una duración aproximada de entre 30 y 45 minutos para poder atender correctamente a todos los clientes.

    Los cuidados contratados seguirán realizándose con normalidad, incluyendo alimentación, limpieza, medicación cuando corresponda, fotos, vídeos e informe de seguimiento.
  </p>
</details>


</section>
{/* RESERVA */}
<section className="py-10">
  <div className="max-w-4xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-bold mb-6">
      🐾 ¿Listo para reservar?
    </h2>

    <p className="text-lg text-gray-600 mb-8">
      Ya conoces los servicios, tarifas, disponibilidad y condiciones.
      Escríbeme por WhatsApp y responderé personalmente a tu consulta.
    </p>

    <a
      href="https://wa.me/34654533971"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-xl bg-green-600 px-8 py-4 text-white font-semibold hover:bg-green-700"
    >
      Reservar por WhatsApp
    </a>

  </div>
</section>
{/* BOTÓN FLOTANTE WHATSAPP */}
<a
  href="https://wa.me/34654533971"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="WhatsApp"
  className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 rounded-full shadow-xl hover:bg-green-600 transition-all duration-300 flex items-center justify-center"
>
  <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="white"
  className="w-8 h-8"
>
  <path d="M20.52 3.48A11.86 11.86 0 0012.07 0C5.55 0 .25 5.29.25 11.82c0 2.08.54 4.11 1.57 5.89L0 24l6.47-1.7a11.8 11.8 0 005.6 1.43h.01c6.52 0 11.82-5.3 11.82-11.82 0-3.16-1.23-6.14-3.38-8.43zM12.08 21.7a9.87 9.87 0 01-5.03-1.37l-.36-.21-3.84 1.01 1.03-3.75-.24-.39a9.84 9.84 0 01-1.51-5.17c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 6.99 2.89a9.82 9.82 0 012.91 7.01c0 5.46-4.45 9.88-9.92 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.01 2.5.03 1.48 1.08 2.91 1.23 3.11.15.2 2.12 3.24 5.13 4.54.72.31 1.28.49 1.71.63.72.23 1.37.2 1.89.12.58-.08 1.76-.72 2.01-1.42.25-.7.25-1.31.18-1.43-.07-.12-.27-.2-.57-.35z"/>
</svg>

</a>
<EnlacesServicios />
     {/* FOOTER */}
<footer className="border-t py-10 mt-10">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <p className="text-gray-500 mb-4">
      © 2026 KuidaPet
    </p>

    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">

      <a href="/aviso-legal" className="hover:text-green-600">
        Aviso Legal
      </a>

      <a href="/privacidad" className="hover:text-green-600">
        Política de Privacidad
      </a>

      <a href="/cookies" className="hover:text-green-600">
        Política de Cookies
      </a>
      <a href="/condiciones-de-reserva" className="hover:text-green-600">
  Reservas y cancelación
</a>

    </div>

  </div>
</footer> 
    </main>
  );
}
