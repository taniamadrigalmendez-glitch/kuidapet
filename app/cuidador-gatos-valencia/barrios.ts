// Barrios y municipios de Valencia donde cuidamos gatos (unos 5 km alrededor de
// la Avenida Pérez Galdós). Cada uno genera su página en
// /cuidador-gatos-valencia/<slug>. Para añadir una zona, copia un bloque.

export type Barrio = {
  slug: string;
  nombre: string;
  /** "barrio" de Valencia ciudad o "municipio" del área metropolitana. */
  tipo: "barrio" | "municipio";
  /** Sub-barrios o zonas que se cubren, para el texto y la descripción. */
  zonas: string[];
  intro: string[];
  porQue: string[];
  faqs: { q: string; a: string }[];
  /** Slugs de zonas cercanas para enlazar. */
  cerca: string[];
};

export const barrios: Barrio[] = [
  {
    slug: "patraix",
    nombre: "Patraix",
    tipo: "barrio",
    zonas: ["Patraix", "Sant Isidre", "Vara de Quart", "Safranar", "Favara"],
    intro: [
      "Cuidamos a tu gato en su propia casa en Patraix mientras estás de vacaciones, de viaje o fuera unos días. Tu gato sigue con su rutina y tú recibes fotos, vídeos e informe después de cada visita.",
      "Patraix está muy cerca de la Avenida Pérez Galdós, el centro de nuestra zona de trabajo en Valencia, así que llegamos con facilidad tanto al núcleo de Patraix como a Sant Isidre, Vara de Quart, Safranar o Favara.",
    ],
    porQue: [
      "En Patraix la mayoría de los gatos viven en pisos y conocen muy bien su casa: cada rincón, cada ventana y su sitio para dormir. Sacarlos de ahí para llevarlos a una residencia suele estresarlos más que quedarse solos con visitas diarias.",
      "Con visitas a domicilio mantiene sus horarios de comida y su arenero, y yo comprobamos cada día que come, bebe y está bien.",
    ],
    faqs: [
      {
        q: "¿Cubres todo Patraix?",
        a: "Sí: Patraix, Sant Isidre, Vara de Quart, Safranar y Favara. Si vives en el límite con otro barrio, escríbenos y lo confirmamos.",
      },
      {
        q: "¿Cuidas perros en Patraix?",
        a: "No. En Valencia capital solo cuidamos gatos. Los perros y los paseos los atendemos en Alginet, Benifaió y la Ribera Alta.",
      },
    ],
    cerca: ["extramurs", "olivereta", "jesus", "xirivella"],
  },
  {
    slug: "extramurs",
    nombre: "Extramurs",
    tipo: "barrio",
    zonas: ["Arrancapins", "La Roqueta", "La Petxina", "El Botànic"],
    intro: [
      "Si vives en Extramurs y necesitas a alguien de confianza para tu gato, voy a tu casa a darle de comer, limpiar el arenero, jugar con él y darle su medicación si la necesita.",
      "Extramurs está pegado a la Avenida Pérez Galdós, así que es una de las zonas donde mejor puedo adaptarme a los horarios de tu gato: Arrancapins, La Roqueta, La Petxina y El Botànic.",
    ],
    porQue: [
      "Los gatos son muy territoriales. Quedarse en su piso, con sus olores y su rutina, es casi siempre la opción más tranquila cuando tú no estás.",
      "Después de cada visita te enviamos fotos, vídeos y un informe, para que sepas cómo está aunque estés lejos.",
    ],
    faqs: [
      {
        q: "¿Qué barrios de Extramurs cubres?",
        a: "Los cuatro: Arrancapins, La Roqueta, La Petxina y El Botànic.",
      },
      {
        q: "¿Puedes venir dos veces al día?",
        a: "Sí. Para gatos con medicación, como la insulina, o cachorros, existe el Plan Medicación (2 visitas de 30 minutos) por 38 €. Extramurs está muy cerca de nuestra zona, así que es fácil de organizar.",
      },
    ],
    cerca: ["patraix", "olivereta", "campanar", "ruzafa"],
  },
  {
    slug: "olivereta",
    nombre: "L'Olivereta",
    tipo: "barrio",
    zonas: ["Nou Moles", "Soternes", "Tres Forques", "La Fontsanta", "La Llum"],
    intro: [
      "Cuidamos gatos a domicilio en L'Olivereta: Nou Moles, Soternes, Tres Forques, La Fontsanta y La Llum. Tu gato se queda en casa y tú recibes fotos, vídeos e informe de cada visita.",
      "L'Olivereta está junto a la Avenida Pérez Galdós, así que es una de las zonas que mejor cubro en Valencia.",
    ],
    porQue: [
      "Un gato en su casa conserva su territorio, sus escondites y sus horarios. Es especialmente importante para gatos mayores, tímidos o con alguna enfermedad crónica.",
      "Si tu gato necesita medicación, se la damos siguiendo las pautas de tu veterinario, incluida la insulina para gatos diabéticos.",
    ],
    faqs: [
      {
        q: "¿Cubres Nou Moles y Tres Forques?",
        a: "Sí, y también Soternes, La Fontsanta y La Llum: todo L'Olivereta.",
      },
      {
        q: "Mi gato no se deja coger. ¿Es un problema?",
        a: "No. Muchos gatos son así. No lo forzamos: comprobamos que come, bebe y usa el arenero, y le damos tiempo para acercarse si quiere.",
      },
    ],
    cerca: ["extramurs", "patraix", "mislata", "campanar"],
  },
  {
    slug: "campanar",
    nombre: "Campanar",
    tipo: "barrio",
    zonas: ["Campanar", "Les Tendetes", "El Calvari", "Sant Pau"],
    intro: [
      "Cuidamos a tu gato en su casa en Campanar mientras estás fuera: comida, agua, arenero, juego, medicación y fotos, vídeos e informe de cada visita.",
      "Cubro todo el distrito: Campanar, Les Tendetes, El Calvari y Sant Pau, a pocos minutos de la zona de Pérez Galdós.",
    ],
    porQue: [
      "Para un gato de piso, su casa es todo su mundo. Las visitas a domicilio evitan el transportín, el coche y los olores desconocidos de una residencia.",
      "Tú decides cuántas visitas necesita: una al día para la mayoría de gatos adultos, dos si es cachorro, mayor o toma medicación.",
    ],
    faqs: [
      {
        q: "¿Cubres Sant Pau y Les Tendetes?",
        a: "Sí. Cubro todo Campanar: Campanar, Les Tendetes, El Calvari y Sant Pau.",
      },
      {
        q: "¿Puedo reservar solo un fin de semana?",
        a: "Sí. Puedes reservar visitas sueltas o todos los días que estés fuera. Escríbenos por WhatsApp con las fechas.",
      },
    ],
    cerca: ["extramurs", "olivereta", "mislata"],
  },
  {
    slug: "jesus",
    nombre: "Jesús",
    tipo: "barrio",
    zonas: ["La Raiosa", "L'Hort de Senabre", "La Creu Coberta", "Sant Marcel·lí", "Camí Real"],
    intro: [
      "Si vives en el distrito de Jesús, cuidamos a tu gato en su propia casa: La Raiosa, L'Hort de Senabre, La Creu Coberta, Sant Marcel·lí y Camí Real.",
      "Está muy cerca de la Avenida Pérez Galdós, así que puedo organizar visitas diarias o dos al día sin problema.",
    ],
    porQue: [
      "Quedarse en casa reduce el estrés del gato: no cambia de entorno, no comparte espacio con otros animales y mantiene su rutina.",
      "Después de cada visita recibes fotos, vídeos y un informe de cómo ha comido, si ha usado el arenero y cómo estaba de ánimo.",
    ],
    faqs: [
      {
        q: "¿Qué zonas del distrito de Jesús cubres?",
        a: "La Raiosa, L'Hort de Senabre, La Creu Coberta, Sant Marcel·lí y Camí Real.",
      },
      {
        q: "¿Cuidas también conejos u otras mascotas en Valencia?",
        a: "No. En Valencia capital solo cuidamos gatos. Las pequeñas mascotas y los perros los atendemos en Alginet, Benifaió y la Ribera Alta.",
      },
    ],
    cerca: ["patraix", "ruzafa", "extramurs"],
  },
  {
    slug: "ruzafa",
    nombre: "Ruzafa",
    tipo: "barrio",
    zonas: ["Ruzafa (Russafa)", "Gran Vía", "Pla del Remei"],
    intro: [
      "Cuidamos gatos a domicilio en Ruzafa (Russafa) y el resto de L'Eixample: Gran Vía y Pla del Remei. Tu gato se queda en casa y tú recibes fotos, vídeos e informe de cada visita.",
      "Te atendemos en español o en inglés por WhatsApp, así que si eres de fuera no hay problema. English-speaking cat sitter in Ruzafa.",
    ],
    porQue: [
      "En Ruzafa muchos gatos viven en pisos antiguos o con balcón. Conocemos bien las precauciones: ventanas y balcones cerrados, comprobar que no se ha escondido en un sitio peligroso y que todo queda igual al salir.",
      "Las visitas a domicilio le evitan el estrés del transportín y de una residencia.",
    ],
    faqs: [
      {
        q: "Do you speak English?",
        a: "Yes. We speak Spanish and English on WhatsApp, and we can send you the photos, videos and daily report in English.",
      },
      {
        q: "¿Cubres todo L'Eixample?",
        a: "Sí: Ruzafa, Gran Vía y Pla del Remei.",
      },
    ],
    cerca: ["extramurs", "jesus", "patraix"],
  },
  {
    slug: "mislata",
    nombre: "Mislata",
    tipo: "municipio",
    zonas: ["Mislata"],
    intro: [
      "Cuidamos a tu gato en su propia casa en Mislata mientras estás de vacaciones, trabajando o fuera unos días. Después de cada visita recibes fotos, vídeos e informe.",
      "Mislata está pegada a Valencia por el oeste, muy cerca de la Avenida Pérez Galdós, así que entra de lleno en nuestra zona de trabajo.",
    ],
    porQue: [
      "Los gatos llevan mal los cambios. Con visitas a domicilio siguen en su casa, con sus horarios de comida, su arenero limpio y alguien que vigila que están bien.",
      "Si tu gato necesita medicación, se la damos con las pautas de tu veterinario, incluida la insulina.",
    ],
    faqs: [
      {
        q: "¿Cubres todo Mislata?",
        a: "Sí, todo el municipio de Mislata.",
      },
      {
        q: "¿Cuidas perros en Mislata?",
        a: "No. En Mislata y Valencia capital solo cuidamos gatos. Los perros los atendemos en Alginet, Benifaió y la Ribera Alta.",
      },
    ],
    cerca: ["olivereta", "campanar", "xirivella"],
  },
  {
    slug: "xirivella",
    nombre: "Xirivella",
    tipo: "municipio",
    zonas: ["Xirivella"],
    intro: [
      "Si vives en Xirivella y te vas unos días, cuidamos a tu gato en su casa: comida, agua, arenero, juego, medicación y fotos, vídeos e informe de cada visita.",
      "Xirivella limita con Valencia, a pocos kilómetros de la Avenida Pérez Galdós, dentro de nuestra zona de trabajo.",
    ],
    porQue: [
      "Un gato que se queda en casa no sufre el viaje ni el cambio de entorno. Para gatos mayores o con enfermedades crónicas, esa estabilidad es muy importante.",
      "Tú decides cuántas visitas al día necesita y yo nos adaptamos a sus horarios.",
    ],
    faqs: [
      {
        q: "¿Cubres todo Xirivella?",
        a: "Sí, todo el municipio de Xirivella.",
      },
      {
        q: "¿Cuántas visitas necesita mi gato?",
        a: "Para la mayoría de gatos adultos basta con una al día. Si es cachorro, mayor o toma medicación, pueden ser dos. Lo hablamos en la pre-visita.",
      },
    ],
    cerca: ["patraix", "mislata", "olivereta"],
  },
];

export const barrioPorSlug = (slug: string) => barrios.find((b) => b.slug === slug);
