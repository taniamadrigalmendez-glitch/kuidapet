// Datos estructurados de negocio local (schema.org) para Google.
// Si cambias teléfono, zonas o servicios, actualízalos aquí.

const ciudad = (name: string) => ({ "@type": "City", name });

// Pueblos de la Ribera Alta: gatos, perros y pequeñas mascotas.
const riberaAlta = [
  "Alginet",
  "Benifaió",
  "Carlet",
  "L'Alcúdia",
  "Algemesí",
  "Almussafes",
  "Catadau",
  "Guadassuar",
];

// Valencia capital: solo gatos, unos 5 km alrededor de la Avenida Pérez Galdós
// (punto central aproximado de la avenida, sin número de calle).
const valenciaCirculo = {
  "@type": "GeoCircle",
  name: "Valencia capital, alrededor de la Avenida Pérez Galdós",
  geoMidpoint: { "@type": "GeoCoordinates", latitude: 39.4699, longitude: -0.3894 },
  geoRadius: 5000,
};

const servicio = (name: string, description: string, areaServed: unknown) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, areaServed },
});

const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://kuidapet.es/#negocio",
  name: "KuidaPet",
  description:
    "Cuidado de mascotas a domicilio. Gatos, perros y pequeñas mascotas en Alginet, Benifaió y la Ribera Alta; paseos de perros en Alginet y Benifaió; cuidado de gatos en Valencia capital.",
  url: "https://kuidapet.es/",
  logo: "https://kuidapet.es/logo-kuidapet.png",
  image: "https://kuidapet.es/logo-kuidapet.png",
  telephone: "+34654533971",
  priceRange: "13 € - 90 €",
  currenciesAccepted: "EUR",
  knowsLanguage: ["es", "en"],
  // Perfiles en redes sociales. Si cambia algún usuario, actualízalo aquí.
  sameAs: [
    "https://www.instagram.com/kuidapet.es",
    "https://www.facebook.com/kuidapet.es",
    "https://www.tiktok.com/@kuidapet.valencia",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Alginet",
    postalCode: "46230",
    addressRegion: "Valencia",
    addressCountry: "ES",
  },
  areaServed: [...riberaAlta.map(ciudad), valenciaCirculo],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de KuidaPet",
    itemListElement: [
      servicio(
        "Cuidado de gatos a domicilio",
        "Visitas a domicilio para gatos: comida, agua, arenero, juego, medicación, fotos, vídeos e informe.",
        [...riberaAlta.map(ciudad), valenciaCirculo],
      ),
      servicio(
        "Cuidado de perros a domicilio",
        "Visitas a domicilio para perros: comida, agua, compañía, salida corta y medicación.",
        riberaAlta.map(ciudad),
      ),
      servicio(
        "Alojamiento de perros sin jaulas en el piso de la cuidadora",
        "Máximo 3 perros, sin jaulas y climatizado. Perros mayores, enfermos, en recuperación, con ansiedad o que no conviven con otros perros.",
        [ciudad("Alginet")],
      ),
      servicio(
        "Cuidado de pequeñas mascotas a domicilio",
        "Conejos, cobayas, hámsters, hurones, aves, tortugas y peces.",
        riberaAlta.map(ciudad),
      ),
      servicio("Paseo de perros", "Paseos de 30 y 60 minutos.", [
        ciudad("Alginet"),
        ciudad("Benifaió"),
      ]),
    ],
  },
};

export default function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
