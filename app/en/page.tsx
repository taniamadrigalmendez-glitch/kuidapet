import type { Metadata } from "next";
import Link from "next/link";
import { SENAL, PREVISITA, NOCHE, NOCHE_ESPECIAL, DIA_EXCLUSIVA, PLAZAS_ALOJAMIENTO } from "../components/pagos";
import { resenas } from "../components/resenas";

// Portada en inglés. Mismo diseño que la portada en español (clases p2/p3 de globals.css).
// Las fotos de IA de public/fotos/portada solo se usan en las dos portadas.

const url = "https://kuidapet.es/en";
const title = "English-Speaking Pet Sitter in Alginet and Valencia | KuidaPet";
const description =
  "Cage-free dog boarding in my flat in Alginet, pet home visits in the Ribera Alta and cat sitting in Valencia city. English spoken, daily photos and reports.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { es: "https://kuidapet.es/", en: url } },
  openGraph: { title, description, url, type: "website", locale: "en_GB", siteName: "KuidaPet", images: [{ url: "/fotos/piso/tres-perros.jpg", width: 1600, height: 900 }] },
};

const WHATSAPP =
  "https://wa.me/34654533971?text=" + encodeURIComponent("Hi, I found KuidaPet and I would like some information about caring for my pet.");

const servicios = [
  {
    etiqueta: "In my flat",
    titulo: "Dog boarding in my flat",
    texto: `Your dog stays with me in Alginet like at home: no cages, allowed on the sofa and the bed, air-conditioned and heated, and never more than ${PLAZAS_ALOJAMIENTO} dogs. Ideal for senior, sick or anxious dogs.`,
    precio: `From €${NOCHE} / night`,
    foto: "/fotos/portada/perro-cama-piso.jpg",
    alt: "A small dog resting calmly on a bed",
    href: "/en/dog-boarding-alginet",
    boton: "See dog boarding",
  },
  {
    etiqueta: "In your home",
    titulo: "Cat and dog sitting at your home",
    texto: "I come to your home and your pet keeps its routine: 50-minute visits with food, fresh water, litter tray or a short outing, play, medication if needed and watering your plants.",
    precio: "From €24 per visit",
    foto: "/fotos/portada/beagle-gato.jpg",
    alt: "A beagle and a cat lying together on a pet bed",
    href: "#prices",
    boton: "See home visit prices",
  },
  {
    etiqueta: "Small pets",
    titulo: "Small pets and special care",
    texto: "Rabbits, guinea pigs, hamsters, ferrets, birds, tortoises and fish. Also medication, insulin, simple wound care and 4-hour company for pets who don't like being alone.",
    precio: "Up to 3 pets included",
    foto: "/fotos/portada/pequenas-mascotas.jpg",
    alt: "A rabbit, a guinea pig and other small pets",
    href: "#prices",
    boton: "See prices",
  },
];

const pasos = [
  { titulo: "Message me", texto: "Tell me on WhatsApp your dates, your area and about your pet. I reply within 1 hour with availability and a quote." },
  { titulo: `Book with €${SENAL}`, texto: `A €${SENAL} deposit by Bizum holds your dates. It is deducted from the total.` },
  { titulo: "We meet", texto: `Home visits: at the meet-and-greet (€${PREVISITA}) I meet your pet, we go over its routine and you give me the keys. For boarding, you come and see the flat first.` },
  { titulo: "Travel with peace of mind", texto: "Every day you get photos, videos and a report on how your pet is doing." },
];

const precios = [
  { grupo: "Dog boarding in my flat (Alginet)", filas: [
    ["Night", `€${NOCHE}`],
    ["Dogs with special needs (complex medication, wound care, after surgery), per night", `€${NOCHE_ESPECIAL}`],
    ["Exclusive stay, no other dogs in the flat, per day", `€${DIA_EXCLUSIVA}`],
  ] },
  { grupo: "Cats and small pets at your home", filas: [
    ["Standard visit (50 min), up to 3 pets", "€24"],
    ["Extended visit (75-90 min)", "€35"],
    ["Medication plan (2 visits of 30 min)", "€38"],
    ["Extra pet", "+€3 per visit"],
  ] },
  { grupo: "Dogs at your home", filas: [
    ["1 dog (50 min)", "€25"],
    ["2 dogs that live together (50 min)", "€33"],
    ["Extended visit (75-90 min)", "€36"],
    ["Company for 4 hours", "€90"],
  ] },
];

const faqs = [
  { q: "Do you speak English?", a: "Yes. I answer on WhatsApp in English or Spanish, usually within an hour (8 am to 8 pm), and I can send your daily reports in English." },
  { q: "Which areas do you cover?", a: "Home visits for cats, dogs and small pets in Alginet, Benifaió and the rest of the Ribera Alta (Algemesí, Carlet, L'Alcúdia, Almussafes…). In Valencia city, cats only, within about 5 km of Avenida Pérez Galdós. Dog boarding is in my flat in Alginet." },
  { q: "Do you use cages for dog boarding?", a: "Never. Dogs move freely around the flat, sleep indoors with company and can get on the sofa and the bed." },
  { q: "Can you give medication?", a: "Yes. Simple medication is included. Complex medication (tablets straight into the mouth, insulin, several medicines or basic wound cleaning) costs €3 extra per visit. I always follow your vet's instructions." },
  { q: "What if my pet gets ill?", a: "I let you know straight away and, if needed, take your pet to the vet you choose. Vet costs are paid by the owner." },
  { q: "How do I book and what if I cancel?", a: `Message me on WhatsApp, then pay a €${SENAL} deposit by Bizum. If you cancel more than 7 days in advance, you get 100 % of what you paid back.` },
];

function Foto({ src, alt, ancho, alto, prioridad, pos }: { src: string; alt: string; ancho: number; alto: number; prioridad?: boolean; pos?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={ancho} height={alto} loading={prioridad ? undefined : "lazy"} fetchPriority={prioridad ? "high" : undefined} style={pos ? { objectPosition: pos } : undefined} />
  );
}

export default function HomeEn() {
  const nota = resenas.nota.toFixed(1);

  return (
    <main data-portada lang="en" className="p2 p3">
      <section className="p3-hero">
        <div className="p2-wrap p3-hero__rejilla">
          <div className="p3-hero__texto">
            <h1 className="p3-h1">English-speaking pet sitter in Valencia, Alginet, Benifaió and the Ribera Alta</h1>
            <p className="p3-titular">Pet care with the option that <span>suits you best</span></p>
            <p className="p2-lead">
              Cage-free dog boarding in my flat in Alginet, and home visits for cats in Valencia city and
              for cats, dogs and small pets in the Ribera Alta. Medication, photos, videos and a report
              every day. From €24.
            </p>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario p3-btn">
                Get a quote on WhatsApp
              </a>
              <a href="#prices" className="p2-btn p3-btn p3-btn--borde">See prices</a>
            </div>
            <p className="p3-idioma">
              Hablo español e inglés · <Link href="/" lang="es">Versión en español</Link>
            </p>
          </div>
          <div className="p3-hero__foto">
            <Foto src="/fotos/portada/cuidadora-perro-gato.jpg" alt="A pet sitter stroking a dog and a cat in a bright living room" ancho={1600} alto={900} prioridad pos="62% 50%" />
          </div>
        </div>
        <div className="p2-wrap">
          <ul className="p3-confianza">
            <li><span><strong>{nota}/5 on Google</strong><a href={resenas.verUrl} target="_blank" rel="noopener noreferrer">{resenas.total} real reviews</a></span></li>
            <li><span><strong>Every day</strong>8 am to 8 pm</span></li>
            <li><span><strong>Reply within 1 hour</strong>On WhatsApp</span></li>
            <li><span><strong>Local service</strong>Valencia, Alginet and Ribera Alta</span></li>
          </ul>
        </div>
      </section>

      <section id="services" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>How would you like us to look after your pet?</h2>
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

      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>How KuidaPet works</h2>
          </div>
          <ol className="p3-pasos">
            {pasos.map((p, i) => (
              <li key={p.titulo}>
                <span className="p3-pasos__num">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="prices" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Prices</h2>
            <p className="p2-sub">Every visit includes photos, videos, a report and, for free, watering your plants.</p>
          </div>
          <div className="p3-zonas">
            {precios.map((g) => (
              <div key={g.grupo} className="p2-caja">
                <h3>{g.grupo}</h3>
                <ul>
                  {g.filas.map(([t, p]) => (
                    <li key={t} className="flex items-baseline justify-between gap-4 border-b border-dashed border-gray-200 py-2.5">
                      <span>{t}</span>
                      <strong className="text-green-700 whitespace-nowrap">{p}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="p3-aviso p3-aviso--centro">
            Travel is included in Alginet, Benifaió and Valencia city; a small supplement applies in other
            Ribera Alta towns. More about cats in Valencia: <Link href="/en/cat-sitter-valencia">cat sitter in Valencia</Link>.
          </p>
        </div>
      </section>

      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap p3-sobre">
          <div className="p3-sobre__foto">
            <Foto src="/fotos/portada/perro-caricia.jpg" alt="A hand stroking a calm, resting dog" ancho={1000} alto={1000} />
          </div>
          <div className="p2-texto">
            <h2>Who will look after your pet?</h2>
            <p>
              I&apos;m the person behind KuidaPet. I worked in customer service for many years, so I listen
              carefully and don&apos;t forget details. Five years ago I moved to Spain, started caring for
              dogs and found my vocation.
            </p>
            <p>
              My own dog, Kira, lives with me, and I look after your pet the way I would like Kira to be
              looked after. KuidaPet is a family business: in Valencia city, cat visits are done by my
              mother, with the same method and the same care. I speak Spanish and English.
            </p>
          </div>
        </div>
      </section>

      <section className="p3-seccion">
        <div className="p2-wrap p2-split p2-split--arriba">
          <div className="p2-col">
            <h2>Questions</h2>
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
            <Foto src="/fotos/portada/perro-gato-cama.jpg" alt="A dog and a cat sleeping together on a bed" ancho={1000} alto={1000} />
          </div>
        </div>
      </section>

      <section className="p3-seccion p3-cierre">
        <div className="p2-wrap">
          <div className="p3-cierre__caja">
            <div>
              <h2>Tell me what your pet needs</h2>
              <p className="p2-sub">I reply within an hour, 8 am to 8 pm, in English or Spanish.</p>
            </div>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p3-btn p3-btn--blanco">Get a quote on WhatsApp</a>
              <a href="tel:+34654533971" className="p2-btn p3-btn p3-btn--transparente">Call +34 654 53 39 71</a>
            </div>
            <p className="p3-correo">
              Or email me: <a href="mailto:kuidapetvalencia@gmail.com">kuidapetvalencia@gmail.com</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
