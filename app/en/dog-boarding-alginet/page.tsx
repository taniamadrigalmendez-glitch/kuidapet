import type { Metadata } from "next";
import Link from "next/link";
import { NOCHE, NOCHE_ESPECIAL, DIA_EXCLUSIVA, PLAZAS_ALOJAMIENTO, SENAL } from "../../components/pagos";

// Versión en inglés de /alojamiento-perros-alginet. Fotos reales del piso, con permiso de los dueños.

const url = "https://kuidapet.es/en/dog-boarding-alginet";
const title = "Cage-Free Dog Boarding in Alginet, Valencia | KuidaPet";
const description = `Your dog stays in my flat in Alginet: no cages, heated and air-conditioned, no children or smokers, never more than ${PLAZAS_ALOJAMIENTO} dogs. English spoken. €${NOCHE} per night.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { es: "https://kuidapet.es/alojamiento-perros-alginet", en: url } },
  openGraph: { title, description, url, type: "website", locale: "en_GB", siteName: "KuidaPet", images: [{ url: "/fotos/piso/tres-perros.jpg", width: 1600, height: 900 }] },
};

const WHATSAPP =
  "https://wa.me/34654533971?text=" + encodeURIComponent("Hi, I'd like to check dates for my dog to stay in your flat in Alginet.");

const piso = [
  { t: "No cages or kennels", d: "Your dog moves freely around the flat and sleeps indoors, never shut away." },
  { t: "Sofa and bed allowed", d: "Just like at home: if your dog sleeps on the bed or naps on the sofa, it can here too." },
  { t: "Heated and air-conditioned", d: "Warm in winter, cool in summer." },
  { t: `Maximum ${PLAZAS_ALOJAMIENTO} dogs`, d: "Few dogs, little noise and attention for each one." },
  { t: "No children", d: "A calm home, ideal for senior, shy or easily stressed dogs." },
  { t: "No smokers", d: "Clean air, important for older dogs or dogs with breathing problems." },
  { t: "Always the same person", d: "No shifts or changing staff: your dog is with me the whole time." },
  { t: "Calm outings", d: "Several times a day for toilet breaks, unhurried and at your dog's pace." },
];

const comparativa = [
  ["Where it sleeps", "In a kennel or cage", "Indoors, no cage"],
  ["Sofa and bed", "Usually not", "Yes, like at home"],
  ["How many dogs", "Many at once", `Maximum ${PLAZAS_ALOJAMIENTO}`],
  ["Who cares for it", "Staff on shifts", "Always the same person"],
  ["At night", "Usually alone", "With company"],
  ["Medication", "Depends on the kennel", "Following your vet's instructions, on time"],
  ["News", "Depends on the kennel", "Photos, videos and a report every day"],
];

const special = [
  { t: "Senior dogs", d: "I respect their pace, naps and short walks. If your dog has reduced mobility or incontinence, I adapt." },
  { t: "Ill or recovering", d: "Medication, rest after surgery and simple care of small wounds, always following your vet's instructions." },
  { t: "Small, sensitive or anxious", d: "Small dogs that have never slept away from home, shy dogs and dogs stressed by noise: a calm flat, no children, few dogs, fixed routines and lots of patience." },
  { t: "Can't be with other dogs", d: "They stay exclusively. On those days I don't take any other dogs." },
];

const faqs = [
  { q: "How much does it cost?", a: `€${NOCHE} per night. Dogs with special needs (complex medication, wound care, after surgery): €${NOCHE_ESPECIAL} per night. Exclusive stay with no other dogs in the flat: €${DIA_EXCLUSIVA} per day.` },
  { q: "Is it a house with a garden?", a: "No, it's a flat in Alginet, heated and air-conditioned, with no children and no smokers. There is no garden: dogs go out several times a day, calmly and at their own pace." },
  { q: "My dog is anxious or doesn't get on with other dogs. Can it stay?", a: "Yes. These are the dogs I most like working with. If needed, your dog stays exclusively, with no other dogs those days." },
  { q: "My dog is old or ill. Can you look after it?", a: "Yes. I care for senior dogs, dogs with chronic illness, dogs recovering from surgery and dogs with reduced mobility. I give medication and clean small wounds, always following your vet's written instructions. I don't do veterinary treatment: if I notice anything unusual, I tell you and take your dog to the vet if needed." },
  { q: "What should I bring?", a: "Food, medication with the vet's instructions in writing, its bed or a blanket that smells of home, lead and favourite toy, plus its health booklet with vaccinations and worming up to date." },
  { q: "How do I book?", a: `Message me on WhatsApp with your dates. If there's space, you come to meet me and see the flat (this first visit is free), and if your dog is comfortable you book with a €${SENAL} deposit by Bizum, deducted from the total. You pay the rest on the day you drop your dog off.` },
  { q: "What if I need to cancel?", a: "Cancel 7 days or more before the stay and I refund 100% of what you paid, deposit included. Between 6 and 4 days before, 50%. 3 days or less before, no refund. If you collect your dog early, unused nights are not refunded." },
  { q: "Where is the flat?", a: "In Alginet (Valencia), about 30 minutes from Valencia city. For the safety of the dogs I care for, I give you the exact address when we arrange your visit." },
];

function Foto({ src, alt, ancho, alto, prioridad, pos }: { src: string; alt: string; ancho: number; alto: number; prioridad?: boolean; pos?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={ancho} height={alto} loading={prioridad ? undefined : "lazy"} fetchPriority={prioridad ? "high" : undefined} style={pos ? { objectPosition: pos } : undefined} />
  );
}

export default function Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main data-portada lang="en" className="p2 p3">
      <section className="p3-hero">
        <div className="p2-wrap p3-hero__rejilla">
          <div className="p3-hero__texto">
            <p className="p3-miga"><Link href="/en">KuidaPet</Link> / Dog boarding</p>
            <h1 className="p3-titular">Cage-free dog boarding <span>in Alginet</span></h1>
            <p className="p2-lead">
              <strong>Your dog doesn&apos;t sleep in a kennel: it sleeps in my flat, with me, and on the sofa or the bed if it likes.</strong>{" "}
              I look after no more than {PLAZAS_ALOJAMIENTO} dogs at a time in a calm, heated and
              air-conditioned flat in Alginet, near Valencia. I specialise in the dogs that struggle most
              in kennels: senior dogs, sick dogs, anxious dogs and dogs that can&apos;t be with others.
            </p>
            <ul className="p3-chips">
              <li>No cages</li>
              <li>Air-conditioned</li>
              <li>No children</li>
              <li>No smokers</li>
              <li>Max. {PLAZAS_ALOJAMIENTO} dogs</li>
            </ul>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p2-btn--primario p3-btn">Check dates on WhatsApp</a>
              <a href="#prices" className="p2-btn p3-btn p3-btn--borde">From €{NOCHE} per night</a>
            </div>
            <p className="p3-idioma">
              <Link href="/alojamiento-perros-alginet" lang="es">Versión en español</Link>
            </p>
          </div>
          <div className="p3-hero__foto p3-hero__foto--alta">
            <Foto src="/fotos/piso/pastor-sofa.jpg" alt="A dog lying relaxed on the sofa in the flat" ancho={900} alto={1600} prioridad pos="50% 55%" />
          </div>
        </div>
      </section>

      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza"><h2>What my flat is like</h2></div>
          <ul className="p3-rasgos">
            {piso.map((p) => (
              <li key={p.t}><h3>{p.t}</h3><p>{p.d}</p></li>
            ))}
          </ul>
          <ul className="p3-galeria" aria-label="Dogs that have stayed in the flat">
            <li><Foto src="/fotos/piso/perros-regazo.jpg" alt="Two dogs resting on the sitter's lap" ancho={1600} alto={900} /></li>
            <li><Foto src="/fotos/piso/westie-cama.jpg" alt="A westie resting on the bed" ancho={900} alto={1600} /></li>
            <li><Foto src="/fotos/piso/perro-mayor-manta.jpg" alt="A senior dog resting under a blanket" ancho={900} alto={1600} /></li>
          </ul>
        </div>
      </section>

      <section className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza"><h2>Why my flat and not a kennel?</h2></div>
          <div className="p3-tabla">
            <table>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Aspect</span></th>
                  <th scope="col">Typical kennel</th>
                  <th scope="col" className="p3-tabla__mia">My flat</th>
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
            <Foto src="/fotos/piso/tres-perros.jpg" alt="Three small dogs together in the living room of the flat" ancho={1600} alto={900} pos="60% 60%" />
            <figcaption>Three dogs that get on well, together in the flat: never more than 3 at a time.</figcaption>
          </figure>
          <p className="p3-aviso p3-aviso--centro">
            If your dog is young, very sociable and needs to run around outdoors with other dogs, a kennel
            with outdoor facilities may suit it better. I&apos;ll tell you honestly when we meet.
          </p>
        </div>
      </section>

      <section className="p3-seccion p2-superficie">
        <div className="p2-wrap">
          <div className="p3-cabeza">
            <h2>Dogs that need special care</h2>
            <p className="p2-sub">Not every dog needs the same care. The dogs that struggle most in kennels are exactly the ones I know best.</p>
          </div>
          <ul className="p3-rasgos">
            {special.map((s) => (
              <li key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ul>
          <p className="p3-aviso p3-aviso--centro">
            Before the stay I ask for your vet&apos;s instructions in writing. I follow them exactly, never
            change doses and don&apos;t do veterinary treatment: if I notice anything unusual, I tell you
            straight away and take your dog to its vet if needed.
          </p>
        </div>
      </section>

      <section id="prices" className="p3-seccion">
        <div className="p2-wrap">
          <div className="p3-cabeza"><h2>Prices</h2></div>
          <ul className="p3-precios">
            <li><span className="p3-precios__nombre">Stay</span><span className="p3-precios__cifra">€{NOCHE}</span><span>per night</span></li>
            <li><span className="p3-precios__nombre">Special needs</span><span className="p3-precios__cifra">€{NOCHE_ESPECIAL}</span><span>per night · complex medication, wound care or after surgery</span></li>
            <li><span className="p3-precios__nombre">Exclusive</span><span className="p3-precios__cifra">€{DIA_EXCLUSIVA}</span><span>per day · no other dogs in the flat</span></li>
          </ul>
          <p className="p3-aviso p3-aviso--centro">
            Limited places: up to {PLAZAS_ALOJAMIENTO} small or medium dogs at a time. Large dogs are
            welcome when there are no other bookings those days. Christmas, Easter, Fallas and summer fill
            up early.
          </p>
          <div className="p2-caja p3-requisitos">
            <h3>Requirements</h3>
            <ul className="p2-lista-info">
              <li>Vaccinations, worming and flea and tick treatment up to date (health booklet).</li>
              <li>Your vet&apos;s instructions in writing if your dog takes medication or needs wound care.</li>
              <li>A free meet-and-greet visit before the first stay.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="p3-seccion">
        <div className="p2-wrap p2-split p2-split--arriba">
          <div className="p2-col">
            <h2>Questions</h2>
            <div className="p2-faq">
              {faqs.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
          <div className="p2-foto p2-foto--fija">
            <Foto src="/fotos/piso/perrita-manta-gris.jpg" alt="A little dog curled up in a grey blanket" ancho={900} alto={1600} />
          </div>
        </div>
      </section>

      <section className="p3-seccion p3-cierre">
        <div className="p2-wrap">
          <div className="p3-cierre__caja">
            <div>
              <h2>Got dates? Check availability</h2>
              <p className="p2-sub">I reply within an hour, 8 am to 8 pm, in English or Spanish.</p>
            </div>
            <div className="p2-botones">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="p2-btn p3-btn p3-btn--blanco">Check dates on WhatsApp</a>
              <a href="tel:+34654533971" className="p2-btn p3-btn p3-btn--transparente">Call +34 654 53 39 71</a>
            </div>
            <p className="p3-correo">
              Or email me: <a href="mailto:kuidapetvalencia@gmail.com">kuidapetvalencia@gmail.com</a>
            </p>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
