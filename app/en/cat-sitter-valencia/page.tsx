import type { Metadata } from "next";
import Link from "next/link";
import { barrios } from "../../cuidador-gatos-valencia/barrios";

// Página en inglés para el público extranjero de Valencia (Ruzafa, centro…).
// Las visitas en Valencia las hace la madre; la fundadora atiende en inglés por WhatsApp.

const url = "https://kuidapet.es/en/cat-sitter-valencia";
const title = "Cat Sitter in Valencia | Home Cat Care | KuidaPet";
const description =
  "English-speaking cat sitter in Valencia (Pérez Galdós area, Ruzafa, Extramurs, Patraix). Home visits with feeding, litter, play, medication, photos and daily reports.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
    languages: {
      es: "https://kuidapet.es/cuidador-gatos-valencia",
      en: url,
    },
  },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    locale: "en_GB",
    siteName: "KuidaPet",
    images: ["/logo-kuidapet.png"],
  },
};

const faqs = [
  {
    q: "Do you speak English?",
    a: "Yes. We answer on WhatsApp in English or Spanish, usually within an hour (8 am to 8 pm), and we can send your photos, videos and daily reports in English.",
  },
  {
    q: "Which areas of Valencia do you cover?",
    a: "About 5 km around Avenida Pérez Galdós: Extramurs, Patraix, L'Olivereta, Campanar, Jesús, Ruzafa (Russafa), Mislata and Xirivella. If you live nearby, message us and we'll check.",
  },
  {
    q: "How much does it cost?",
    a: "A standard visit of 45-60 minutes is €24 and includes up to 3 cats. An extended visit of 75-90 minutes is €35. Travel is included in our Valencia area, and the price is the same every day of the year, weekends and holidays included.",
  },
  {
    q: "Can you give my cat medication?",
    a: "Yes, always following your vet's instructions. Simple medication (pills in food, spot-on, syrup or drops) is included. Complex medication (pills directly in the mouth, insulin, several medicines or wound care) is €3 extra per visit. For twice-daily treatments there's a Medication Plan (2 visits of 30 min) for €38.",
  },
  {
    q: "What if my cat gets sick?",
    a: "We let you know straight away and, if needed, we take your cat to the vet you tell us. We note your vet's details during the first meeting. Vet costs are paid by the owner.",
  },
  {
    q: "How do I book and what is the cancellation policy?",
    a: "Message us on WhatsApp and, if we are available, book your dates with a €25 deposit by Bizum, which is deducted from the total. You pay the rest at the meet & greet (€15), once you have met us and before the service starts. For 1 or 2 visits, you pay the full service when booking. If you cancel more than 7 days before, you get 100% of what you paid back; between 7 days and 48 hours, 50%.",
  },
];

const enlace = "text-green-700 underline hover:text-green-900";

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
    <main lang="en" className="max-w-4xl mx-auto px-6 py-16 leading-relaxed text-gray-900">
      <p className="mb-6 flex flex-wrap gap-4">
        <Link href="/" className={enlace}>
          ← KuidaPet home
        </Link>
        <Link href="/cuidador-gatos-valencia" hrefLang="es" className={enlace}>
          Leer en español
        </Link>
      </p>

      <h1 className="text-4xl font-bold mb-6">Cat sitter in Valencia: home visits for your cat</h1>
      <p className="mb-4">
        Going away for the holidays, a work trip or a long weekend? We look after your cat in its own
        home, so it keeps its territory, smells and routine. No carriers, no catteries, no stress.
      </p>
      <p className="mb-8">
        After every visit you get photos, videos and a short report, in English, so you always know
        how your cat is doing.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Who will look after your cat?</h2>
      <p className="mb-4">
        KuidaPet is a small family business. In Valencia, the visits are done by my mother, with the
        same method and the same love I use with the pets I care for in the Ribera Alta.
      </p>
      <p className="mb-8">
        She does the meet &amp; greet, gets to know your cat and goes through its routine with you.
        I handle all messages on WhatsApp, in English or Spanish, so communication is easy even if
        you don&apos;t speak Spanish.
      </p>

      <h2 className="text-2xl font-semibold mb-4">What every visit includes</h2>
      <ul className="list-disc pl-6 mb-8 space-y-2">
        <li>Fresh food and water, following your cat&apos;s schedule.</li>
        <li>Litter box cleaned at every visit.</li>
        <li>Play, cuddles and company, at your cat&apos;s pace.</li>
        <li>Medication when needed, following your vet&apos;s instructions.</li>
        <li>Photos, videos and a report after each visit.</li>
        <li>Free extra: we water your plants.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-4">Prices</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Standard visit (45-60 min): €24</li>
        <li>Extended visit (75-90 min): €35</li>
        <li>Medication Plan (2 visits of 30 min a day): €38</li>
        <li>Long company visit (4 hours): €90</li>
        <li>Up to 3 pets included. Extra pet: +€3 per visit</li>
        <li>Meet &amp; greet and key handover: €15</li>
      </ul>
      <p className="mb-8">
        Travel included within about 5 km of Avenida Pérez Galdós. Same price all year round, with no
        weekend or holiday surcharges. Long stays of several weeks are welcome.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Areas we cover in Valencia</h2>
      <ul className="list-disc pl-6 mb-8 space-y-2">
        {barrios.map((b) => (
          <li key={b.slug}>
            {b.nombre}
            {b.zonas.length > 1 ? ` (${b.zonas.join(", ")})` : ""}
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mb-4">How to book</h2>
      <ol className="list-decimal pl-6 mb-8 space-y-2">
        <li>Message us on WhatsApp with your dates, your neighbourhood and a bit about your cat.</li>
        <li>Book your dates with a €25 deposit by Bizum. It is deducted from the total.</li>
        <li>
          We meet you and your cat at home and collect the keys (meet &amp; greet, €15). You pay the
          rest of the service then, before it starts.
        </li>
        <li>Enjoy your trip: you get photos, videos and a report after every visit.</li>
      </ol>

      <h2 className="text-2xl font-semibold mb-4">Frequently asked questions</h2>
      <div className="mb-8 space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-xl font-semibold mb-2">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <p className="mb-4">
        <a
          href={
            "https://wa.me/34654533971?text=" +
            encodeURIComponent("Hi! I'm looking for a cat sitter in Valencia. Are you available on these dates?")
          }
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Message us on WhatsApp
        </a>
      </p>
      <p>
        Or call{" "}
        <a href="tel:+34654533971" className={enlace}>
          +34 654 53 39 71
        </a>
        .
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
