// Pueblos de la Ribera Alta con suplemento de desplazamiento.
// Los suplementos se usan en la página de la Ribera Alta y en las páginas de gatos de cada pueblo:
// si cambias un número aquí, cambia en toda la web.

export type PuebloRibera = {
  slug: string; // la página queda en /cuidador-gatos-<slug>
  nombre: string;
  distancia: string;
  sup: number; // € por visita
  intro: string[];
  porQue: string[];
  faqs: { q: string; a: string }[];
  vecinos: string[]; // slugs de otros pueblos para enlazar
};

export const pueblosRibera: PuebloRibera[] = [
  {
    slug: "algemesi",
    nombre: "Algemesí",
    distancia: "9 km de Alginet",
    sup: 5,
    intro: [
      "Si vives en Algemesí y te vas de viaje, cuido a tu gato en su propia casa: comida, agua, arenero, juego y medicación si la necesita, con fotos, vídeos e informe después de cada visita.",
      "Algemesí está a unos 9 km de Alginet, donde tengo mi base. Cubro todo el pueblo, tanto el casco urbano como los pisos, chalets y casas de los alrededores.",
    ],
    porQue: [
      "Los gatos llevan mal los cambios de casa. Quedarse en su territorio, con sus olores y sus escondites, les ahorra el estrés del transportín y de una residencia.",
      "Es especialmente importante para gatos mayores, tímidos o con medicación diaria, que necesitan estabilidad y que alguien compruebe cada día que comen y beben bien.",
    ],
    faqs: [
      {
        q: "¿Cubres todo Algemesí?",
        a: "Sí. Cubro todo el municipio, casco urbano, pisos, chalets y casas de las afueras.",
      },
      {
        q: "¿Cuidas también perros en Algemesí?",
        a: "Sí. En Algemesí cuido gatos, perros y pequeñas mascotas con visitas a domicilio. Los paseos de perros son solo en Alginet y Benifaió.",
      },
    ],
    vecinos: ["alcudia", "carlet", "almussafes"],
  },
  {
    slug: "carlet",
    nombre: "Carlet",
    distancia: "7 km de Alginet",
    sup: 4,
    intro: [
      "Cuido a tu gato a domicilio en Carlet mientras estás fuera: visitas para darle de comer, limpiar el arenero, jugar con él y darle su medicación, con fotos, vídeos e informe de cada visita.",
      "Carlet está a unos 7 km de Alginet, así que puedo ir a diario e incluso dos veces al día si tu gato lo necesita. Cubro el casco urbano, los chalets y las fincas.",
    ],
    porQue: [
      "En su casa, tu gato mantiene sus horarios de comida, su arenero y su rutina. Para un animal tan territorial es la forma más tranquila de pasar unos días sin ti.",
      "Si toma medicación, como pastillas o insulina, se la doy siguiendo siempre las pautas de tu veterinario.",
    ],
    faqs: [
      {
        q: "¿Puedes venir dos veces al día a Carlet?",
        a: "Sí. Para gatos con medicación dos veces al día existe el Plan Medicación (2 visitas de 30 minutos) por 38 €, al que se suma el suplemento de desplazamiento de cada visita.",
      },
      {
        q: "¿Cubres chalets y fincas de las afueras?",
        a: "Sí, cubro todo el término de Carlet, también chalets y fincas.",
      },
    ],
    vecinos: ["alcudia", "algemesi"],
  },
  {
    slug: "alcudia",
    nombre: "L'Alcúdia",
    distancia: "8 km de Alginet",
    sup: 4,
    intro: [
      "Si buscas quien cuide a tu gato en L'Alcúdia, voy a tu casa para que no tenga que moverse: comida, agua fresca, arenero limpio, juego y compañía, con fotos, vídeos e informe en cada visita.",
      "L'Alcúdia está a unos 8 km de Alginet. Cubro todo el pueblo, pisos, chalets y fincas, y organizo mis rutas para llegar en los horarios que necesite tu gato.",
    ],
    porQue: [
      "Un gato en su casa conserva su territorio y su rutina, y se ahorra el viaje y los olores desconocidos de una residencia.",
      "Además, alguien vigila cada día que come, bebe y usa el arenero con normalidad, que es la mejor forma de detectar a tiempo cualquier problema.",
    ],
    faqs: [
      {
        q: "¿Cubres todo L'Alcúdia?",
        a: "Sí, todo el pueblo: casco urbano, pisos, chalets y fincas.",
      },
      {
        q: "¿Cuidas otras mascotas en L'Alcúdia?",
        a: "Sí. También cuido perros y pequeñas mascotas como conejos, cobayas o tortugas con visitas a domicilio.",
      },
    ],
    vecinos: ["carlet", "algemesi"],
  },
  {
    slug: "almussafes",
    nombre: "Almussafes",
    distancia: "cerca de Benifaió",
    sup: 4,
    intro: [
      "Cuido a tu gato en su casa en Almussafes mientras estás de vacaciones o de viaje de trabajo, con fotos, vídeos e informe después de cada visita.",
      "Almussafes está junto a Benifaió, así que llego con facilidad. Cubro todo el municipio, pisos, chalets y casas.",
    ],
    porQue: [
      "Quedarse en casa evita que tu gato tenga que adaptarse a otro sitio: sigue con su arenero, sus escondites y sus horarios.",
      "Y si necesita medicación, se la doy siguiendo las pautas de tu veterinario, también la insulina.",
    ],
    faqs: [
      {
        q: "¿Cubres todo Almussafes?",
        a: "Sí, todo el municipio de Almussafes.",
      },
      {
        q: "¿Puedo reservar visitas sueltas?",
        a: "Sí. Puedes reservar un fin de semana o todos los días que estés fuera. Escríbeme por WhatsApp con las fechas.",
      },
    ],
    vecinos: ["algemesi", "carlet"],
  },
];

export const puebloRiberaPorSlug = (slug: string) => pueblosRibera.find((p) => p.slug === slug);
export const supDe = (slug: string) => puebloRiberaPorSlug(slug)?.sup ?? 0;
