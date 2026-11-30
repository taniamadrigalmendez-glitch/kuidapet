// Guías de KuidaPet. Cada una genera su página en /guias/<slug>.
// Para añadir otra, copia un bloque. Los enlaces internos llevan al servicio relacionado.

export type Bloque =
  | { tipo: "p"; texto: string }
  | { tipo: "lista"; items: string[] }
  | { tipo: "aviso"; texto: string };

export type Guia = {
  slug: string;
  titulo: string; // H1 y título de la página (65 caracteres o menos con «| KuidaPet»)
  descripcion: string; // 160 caracteres o menos
  resumen: string; // para el índice de guías
  fecha: string;
  secciones: { h2: string; bloques: Bloque[] }[];
  faqs: { q: string; a: string }[];
  enlace: { href: string; texto: string; frase: string };
};

export const guias: Guia[] = [
  {
    slug: "dejar-gato-solo-fin-de-semana",
    titulo: "¿Puedo dejar a mi gato solo un fin de semana?",
    descripcion:
      "Cuánto tiempo puede quedarse solo un gato, qué riesgos tiene y cuántas visitas necesita mientras estás fuera. Guía práctica para irte tranquilo.",
    resumen: "Cuánto tiempo puede estar solo un gato y cuántas visitas necesita mientras estás fuera.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "La respuesta corta",
        bloques: [
          {
            tipo: "p",
            texto:
              "Un gato adulto y sano puede pasar unas horas solo sin problema, pero no es buena idea dejarlo dos o tres días sin que nadie pase por casa. Aunque le dejes comida y agua de sobra, pueden surgir imprevistos que nadie verá a tiempo.",
          },
        ],
      },
      {
        h2: "Qué puede pasar si nadie lo visita",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Se vuelca el bebedero o el agua se ensucia, y deja de beber.",
              "Se come toda la comida el primer día y luego pasa hambre.",
              "El arenero se llena y empieza a hacer sus necesidades fuera.",
              "Se queda encerrado en una habitación o un armario.",
              "Aparece un problema de salud, como no orinar, vomitar o dejar de comer, y nadie lo detecta.",
            ],
          },
          {
            tipo: "p",
            texto:
              "Los gatos esconden muy bien el malestar. Por eso una visita diaria no es solo para darle de comer: sirve para comprobar que come, bebe y usa el arenero con normalidad.",
          },
        ],
      },
      {
        h2: "¿Cuántas visitas necesita?",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Gato adulto y sano: una visita al día suele ser suficiente.",
              "Cachorro, gato mayor o con enfermedad crónica: lo ideal son dos visitas al día.",
              "Gato con medicación dos veces al día (por ejemplo, insulina): dos visitas, a horas fijas.",
              "Varios gatos en casa: una visita al día, algo más larga, para dedicar tiempo a cada uno.",
            ],
          },
        ],
      },
      {
        h2: "¿Y un comedero automático?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Ayuda a repartir la comida, pero no sustituye a una persona: no limpia el arenero, no detecta si el gato está enfermo y puede atascarse. Si lo usas, que sea como apoyo a las visitas, no en lugar de ellas.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuántas horas puede estar solo un gato?",
        a: "Un gato adulto y sano lleva bien una jornada de trabajo normal. A partir de 24 horas conviene que alguien pase por casa para revisar comida, agua y arenero, y comprobar que está bien.",
      },
      {
        q: "¿Es mejor dejarlo en una residencia?",
        a: "Para la mayoría de los gatos, no. Quedarse en casa con visitas evita el estrés del transportín y de un entorno nuevo. La residencia tiene más sentido para estancias muy largas o gatos que necesitan vigilancia las 24 horas.",
      },
    ],
    enlace: {
      href: "/cuidador-gatos-valencia",
      texto: "cuidador de gatos a domicilio",
      frase: "Si vives en Valencia, Alginet, Benifaió o la Ribera Alta, puedes reservar un",
    },
  },
  {
    slug: "gato-de-vacaciones-residencia-o-cuidador",
    titulo: "Me voy de vacaciones: ¿residencia o cuidador para mi gato?",
    descripcion:
      "Comparamos residencia felina, dejar el gato a un familiar y cuidador a domicilio: ventajas, inconvenientes y cuál elegir según tu gato.",
    resumen: "Residencia, familiar o cuidador a domicilio: ventajas e inconvenientes de cada opción.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Las tres opciones habituales",
        bloques: [
          {
            tipo: "p",
            texto:
              "Cuando te vas unos días, tu gato puede ir a una residencia felina, quedarse con un familiar o amigo, o quedarse en casa con un cuidador que lo visita. No hay una respuesta única: depende del carácter de tu gato y de cuánto tiempo estés fuera.",
          },
        ],
      },
      {
        h2: "Residencia felina",
        bloques: [
          {
            tipo: "lista",
            items: [
              "A favor: hay personal pendiente durante el día y suele ser buena opción para estancias muy largas.",
              "En contra: el viaje en transportín y el cambio de entorno estresan a muchos gatos, que pueden dejar de comer o esconderse.",
              "En contra: conviven cerca de otros gatos, con el riesgo de contagios que eso supone.",
            ],
          },
        ],
      },
      {
        h2: "Un familiar o un amigo",
        bloques: [
          {
            tipo: "lista",
            items: [
              "A favor: es una persona de confianza y suele ser barato o gratis.",
              "En contra: si se lleva el gato a su casa, tiene el mismo estrés del cambio de entorno.",
              "En contra: si pasa por tu casa, no siempre puede ir a diario ni sabe detectar señales de malestar o dar medicación.",
            ],
          },
        ],
      },
      {
        h2: "Cuidador de gatos a domicilio",
        bloques: [
          {
            tipo: "lista",
            items: [
              "A favor: tu gato no sale de casa y mantiene sus rutinas, su territorio y sus escondites.",
              "A favor: recibe visitas diarias de alguien acostumbrado a gatos, que limpia el arenero, juega con él y te envía fotos e informe.",
              "A favor: puede dar medicación, incluida la insulina, siguiendo las pautas de tu veterinario.",
              "En contra: el gato pasa ratos solo entre visita y visita, algo que la mayoría lleva bien.",
            ],
          },
        ],
      },
      {
        h2: "Entonces, ¿qué elijo?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Para la mayoría de los gatos, sobre todo los tímidos, los mayores y los que toman medicación, quedarse en casa con un cuidador es la opción menos estresante. La residencia tiene sentido si vas a estar fuera mucho tiempo o tu gato necesita vigilancia constante.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Mi gato me echará de menos si se queda solo en casa?",
        a: "Notará tu ausencia, pero estar en su territorio le da seguridad. Con visitas diarias, juego y compañía, la mayoría de los gatos pasan esos días con mucha más calma que fuera de casa.",
      },
      {
        q: "¿Con cuánta antelación reservo?",
        a: "Lo ideal es 1 o 2 semanas antes, y 3 o 4 semanas en Navidad, Semana Santa, verano y puentes, que es cuando más se llenan las fechas.",
      },
    ],
    enlace: {
      href: "/cuidador-gatos-valencia",
      texto: "cuidado de gatos a domicilio en Valencia",
      frase: "Si quieres que tu gato se quede en casa, mira nuestro servicio de",
    },
  },
  {
    slug: "como-dar-una-pastilla-a-un-gato",
    titulo: "Cómo dar una pastilla a un gato (sin pelearte con él)",
    descripcion:
      "Trucos para dar una pastilla a tu gato: escondida en comida, con dispensador o directamente en la boca, paso a paso y sin estrés para los dos.",
    resumen: "Trucos para dar una pastilla a tu gato, de lo más fácil a lo más complicado.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Antes de empezar",
        bloques: [
          {
            tipo: "aviso",
            texto:
              "Sigue siempre la pauta de tu veterinario. Pregúntale antes de partir, triturar o mezclar una pastilla con comida: algunas no se pueden manipular o deben tomarse en ayunas.",
          },
        ],
      },
      {
        h2: "1. Escondida en comida",
        bloques: [
          {
            tipo: "p",
            texto:
              "Es lo más fácil. Esconde la pastilla en un poco de comida húmeda, un trocito de paté o un snack blando pensado para medicación. Dale primero un trocito sin pastilla, luego el que la lleva y después otro sin pastilla, para que no sospeche.",
          },
        ],
      },
      {
        h2: "2. Con un dispensador de pastillas",
        bloques: [
          {
            tipo: "p",
            texto:
              "Es una especie de jeringa con punta blanda que deja la pastilla al fondo de la boca sin meter los dedos. Se compra en clínicas veterinarias y tiendas de mascotas, y es muy útil con gatos que detectan la pastilla en la comida.",
          },
        ],
      },
      {
        h2: "3. Directamente en la boca",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Si se resiste, envuélvelo en una toalla dejando fuera solo la cabeza.",
              "Sujeta la cabeza por los pómulos e inclínala un poco hacia atrás: la boca se abre sola.",
              "Deja la pastilla lo más atrás posible en el centro de la lengua.",
              "Cierra la boca con suavidad y acaríciale la garganta hasta que trague.",
              "Ofrécele después un poco de agua o comida húmeda para que la pastilla no se quede en el esófago.",
            ],
          },
        ],
      },
      {
        h2: "Si no hay manera",
        bloques: [
          {
            tipo: "p",
            texto:
              "Pregunta a tu veterinario si existe la misma medicación en jarabe, pasta o pipeta. Y si te vas de viaje y tu gato está en tratamiento, un cuidador acostumbrado a medicar gatos puede encargarse en tu casa sin que el tratamiento se interrumpa.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Puedo triturar la pastilla y mezclarla con la comida?",
        a: "Solo si tu veterinario lo autoriza. Algunas pastillas pierden efecto al triturarlas o tienen un sabor muy amargo que hace que el gato rechace la comida.",
      },
      {
        q: "¿Un cuidador puede dar la medicación mientras estoy fuera?",
        a: "Sí. Nosotras damos la medicación siguiendo la pauta de tu veterinario. Dársela escondida en la comida está incluido; directamente en la boca, insulina o varias medicaciones tiene un suplemento de 3 € por visita.",
      },
    ],
    enlace: {
      href: "/cuidador-gatos-alginet",
      texto: "cuidador de gatos con medicación",
      frase: "¿Te vas y tu gato está en tratamiento? Mira nuestro servicio de",
    },
  },
  {
    slug: "preparar-casa-antes-de-irte-de-viaje-mascota",
    titulo: "Antes de viajar: lista para dejar a tu mascota en casa",
    descripcion:
      "Todo lo que debes preparar antes de irte de viaje si tu gato, perro o pequeña mascota se queda en casa con un cuidador: comida, llaves, veterinario y más.",
    resumen: "Lista práctica para preparar tu casa y a tu mascota antes de irte de viaje.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Comida, agua y material",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Comida para todos los días que estés fuera, más un par de días extra por si se alarga el viaje.",
              "Arena de sobra para el arenero, y bolsas si tienes perro.",
              "Medicación suficiente, con la pauta por escrito: dosis, horas y si va con comida.",
              "Juguetes y premios que conozca, para mantener sus rutinas.",
            ],
          },
        ],
      },
      {
        h2: "Información para el cuidador",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Nombre, teléfono y dirección de tu veterinario de confianza.",
              "Horarios de comida, cantidades y cualquier manía o miedo de tu mascota.",
              "Dónde suele esconderse, sobre todo si es un gato tímido.",
              "Un teléfono de contacto de alguien cercano por si hay una urgencia.",
            ],
          },
        ],
      },
      {
        h2: "La casa",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Ventanas y balcones cerrados o protegidos, especialmente con gatos.",
              "Productos de limpieza, plantas tóxicas y cables fuera de su alcance.",
              "Una copia de llaves para el cuidador, que se entrega en la pre-visita.",
              "Si tienes plantas, déjalas juntas: algunos cuidadores las riegan como extra.",
            ],
          },
        ],
      },
      {
        h2: "La pre-visita",
        bloques: [
          {
            tipo: "p",
            texto:
              "Lo ideal es que el cuidador conozca a tu mascota antes de que te vayas. En esa visita repasáis juntos las rutinas, la comida, la medicación y el veterinario, le entregas las llaves y tu mascota se familiariza con su olor y su voz. Es la mejor forma de empezar con tranquilidad.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuándo hago la pre-visita?",
        a: "Unos días antes de irte, para tener tiempo de resolver cualquier duda. Con nosotras la pre-visita cuesta 15 € y en ella también se entregan las llaves.",
      },
      {
        q: "¿Qué pasa si mi mascota se pone enferma mientras estoy fuera?",
        a: "El cuidador te avisa enseguida y, si hace falta, la lleva al veterinario que le hayas indicado. Los gastos veterinarios corren por cuenta del dueño.",
      },
    ],
    enlace: {
      href: "/cuidador-mascotas-ribera-alta",
      texto: "cuidador de mascotas a domicilio en la Ribera Alta",
      frase: "¿Necesitas a alguien de confianza? Mira nuestro servicio de",
    },
  },
];

export const guiaPorSlug = (slug: string) => guias.find((g) => g.slug === slug);
