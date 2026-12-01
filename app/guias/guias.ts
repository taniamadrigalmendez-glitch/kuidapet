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
  {
    slug: "cuantas-horas-puede-estar-solo-un-perro",
    titulo: "¿Cuántas horas puede estar solo un perro en casa?",
    descripcion:
      "Cuánto tiempo puede quedarse solo un perro según su edad, señales de que lo pasa mal y cómo organizarte si trabajas muchas horas o te vas de viaje.",
    resumen: "Cuánto tiempo puede quedarse solo un perro según su edad y qué hacer si trabajas muchas horas.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Depende de la edad y del perro",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Cachorros: muy poco tiempo seguido, porque necesitan salir a hacer sus necesidades a menudo.",
              "Perros adultos: la mayoría llevan bien unas 4 a 6 horas solos, si antes han paseado y jugado.",
              "Perros mayores o con problemas de salud: necesitan salir más a menudo y que alguien les vigile.",
            ],
          },
          {
            tipo: "p",
            texto:
              "Son orientaciones generales: cada perro es distinto, y tu veterinario es quien mejor puede decirte cuánto aguanta el tuyo.",
          },
        ],
      },
      {
        h2: "Señales de que lo pasa mal",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Ladra, llora o aúlla mucho rato cuando te vas.",
              "Rompe cosas, sobre todo cerca de la puerta.",
              "Hace sus necesidades en casa aunque normalmente no lo hace.",
              "Te recibe con una excitación exagerada o está muy apagado.",
            ],
          },
        ],
      },
      {
        h2: "Cómo organizarte",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Un buen paseo antes de irte ayuda a que descanse mientras no estás.",
              "Si trabajas jornadas largas, una visita o un paseo a mediodía le parte la espera.",
              "Si te vas de viaje, un cuidador que lo visite en casa le permite seguir con su rutina, su cama y sus olores.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Puedo dejar a mi perro solo un fin de semana?",
        a: "No es recomendable. Un perro necesita salir varias veces al día, comer, beber agua fresca y compañía. Si te vas, lo mejor es que alguien lo visite o lo pasee a diario.",
      },
      {
        q: "¿Cuánto cuesta una visita para mi perro?",
        a: "En Alginet y Benifaió, la visita de 45 a 60 minutos para un perro cuesta 25 € y el paseo de 30 minutos, 13 €, con el desplazamiento incluido.",
      },
    ],
    enlace: {
      href: "/cuidador-perros-alginet",
      texto: "cuidador de perros a domicilio",
      frase: "Si vives en Alginet, Benifaió o la Ribera Alta, mira nuestro servicio de",
    },
  },
  {
    slug: "cuanto-pasear-a-un-perro-al-dia",
    titulo: "¿Cuánto hay que pasear a un perro al día?",
    descripcion:
      "Cuántos paseos y cuánto tiempo necesita tu perro al día según su edad, tamaño y energía, y qué hacer cuando no puedes sacarlo tú.",
    resumen: "Cuántos paseos necesita tu perro según su edad y energía, y qué hacer si no puedes sacarlo.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Una orientación general",
        bloques: [
          {
            tipo: "p",
            texto:
              "La mayoría de los perros adultos necesitan salir al menos tres veces al día, y que alguno de esos paseos sea largo y tranquilo, para olfatear y explorar. En total, muchos perros están bien con una hora o más de paseo repartida a lo largo del día.",
          },
          {
            tipo: "lista",
            items: [
              "Perros jóvenes y con mucha energía: más tiempo de paseo y algo de juego.",
              "Perros mayores: paseos más cortos y frecuentes, a su ritmo.",
              "Razas pequeñas: también necesitan salir, aunque se cansen antes.",
            ],
          },
        ],
      },
      {
        h2: "No es solo hacer sus necesidades",
        bloques: [
          {
            tipo: "p",
            texto:
              "Olfatear, ver otros perros y explorar le cansan mentalmente y le ayudan a estar tranquilo en casa. Un perro que pasea poco suele aburrirse, ladrar más o romper cosas.",
          },
        ],
      },
      {
        h2: "Cuando no puedes sacarlo tú",
        bloques: [
          {
            tipo: "p",
            texto:
              "Si trabajas muchas horas o te vas unos días, un paseador de perros puede encargarse del paseo de mediodía o de todos los paseos mientras estás fuera, con fotos para que veas cómo va.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta un paseador de perros?",
        a: "En Alginet y Benifaió, el paseo de 30 minutos cuesta 13 € y el de 60 minutos, 22 €, para un perro. Cada perro adicional compatible suma 9 € en el paseo de 30 minutos y 15 € en el de 60 minutos.",
      },
      {
        q: "¿Hacéis paseos en Valencia capital?",
        a: "No. Los paseos de perros son solo en Alginet y Benifaió. En Valencia capital cuidamos solo gatos.",
      },
    ],
    enlace: {
      href: "/paseador-perros-alginet",
      texto: "paseador de perros en Alginet",
      frase: "¿Necesitas ayuda con los paseos? Mira nuestro servicio de",
    },
  },
  {
    slug: "gato-diabetico-insulina-vacaciones",
    titulo: "Gato diabético: cómo irte de viaje sin cortar la insulina",
    descripcion:
      "Qué tener en cuenta si tu gato necesita insulina y te vas de viaje: horarios, comida, señales de alarma y quién puede ponérsela en casa.",
    resumen: "Qué preparar si tu gato necesita insulina y te vas de viaje unos días.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Antes de nada",
        bloques: [
          {
            tipo: "aviso",
            texto:
              "Esta guía no sustituye a tu veterinario. La dosis, el horario y cualquier cambio en el tratamiento los decide siempre él.",
          },
        ],
      },
      {
        h2: "Por qué no se puede interrumpir",
        bloques: [
          {
            tipo: "p",
            texto:
              "Un gato diabético suele necesitar insulina dos veces al día, a horas fijas y normalmente junto con la comida. Saltarse dosis o cambiar los horarios puede descompensarlo, así que irse de viaje requiere que alguien de confianza siga exactamente la pauta.",
          },
        ],
      },
      {
        h2: "Qué dejar preparado",
        bloques: [
          {
            tipo: "lista",
            items: [
              "La pauta escrita por tu veterinario: dosis, horas y qué hacer si no come.",
              "Insulina suficiente, guardada en la nevera, y jeringas o agujas de sobra.",
              "La comida que toma, medida por raciones si es posible.",
              "El teléfono de tu veterinario y de una clínica de urgencias cercana.",
            ],
          },
        ],
      },
      {
        h2: "Señales de alarma",
        bloques: [
          {
            tipo: "lista",
            items: [
              "No come o come mucho menos de lo normal.",
              "Está muy débil, tembloroso o desorientado.",
              "Bebe y orina muchísimo más de lo habitual.",
              "Vomita o está muy apagado.",
            ],
          },
          {
            tipo: "p",
            texto: "Ante cualquiera de ellas, hay que contactar con el veterinario cuanto antes.",
          },
        ],
      },
      {
        h2: "Quién puede ponerle la insulina",
        bloques: [
          {
            tipo: "p",
            texto:
              "Un cuidador de gatos con experiencia en medicación puede visitar a tu gato dos veces al día, a la hora de cada dosis, ponerle la insulina siguiendo la pauta y vigilar que come con normalidad. Así no tiene que salir de casa ni cambiar de rutina.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Ponéis insulina a gatos diabéticos?",
        a: "Sí, siempre siguiendo la pauta de tu veterinario. Para dos dosis al día existe el Plan Medicación: 2 visitas de 30 minutos al día por 38 €.",
      },
      {
        q: "¿Y si mi gato no quiere comer el día que no estás?",
        a: "Te avisamos enseguida y seguimos las indicaciones que haya dejado tu veterinario para ese caso. Si hace falta, lo llevamos al veterinario que nos indiques; los gastos corren por cuenta del dueño.",
      },
    ],
    enlace: {
      href: "/cuidador-gatos-valencia",
      texto: "cuidador de gatos con medicación",
      frase: "En Valencia, Alginet, Benifaió y la Ribera Alta, mira nuestro servicio de",
    },
  },
  {
    slug: "conejo-cobaya-hamster-vacaciones",
    titulo: "Conejo, cobaya o hámster: qué hacer en vacaciones",
    descripcion:
      "Cómo cuidar a tu conejo, cobaya, hámster u otra pequeña mascota cuando te vas de viaje: comida, limpieza, temperatura y visitas a domicilio.",
    resumen: "Cómo cuidar a tu conejo, cobaya o hámster cuando te vas de viaje.",
    fecha: "2026-11-30",
    secciones: [
      {
        h2: "Las pequeñas mascotas también necesitan visitas",
        bloques: [
          {
            tipo: "p",
            texto:
              "Es habitual pensar que un conejo, una cobaya o un hámster pueden pasar unos días solos con comida de sobra, pero no es así. Necesitan heno y agua fresca a diario, limpieza de la jaula y alguien que compruebe que comen con normalidad: en estos animales, dejar de comer es una señal de alarma que hay que atender rápido.",
          },
        ],
      },
      {
        h2: "Lo básico de cada visita",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Heno fresco y en abundancia para conejos y cobayas, y su pienso en la cantidad habitual.",
              "Agua limpia en el bebedero o el cuenco.",
              "Verdura fresca, solo la que ya suele comer.",
              "Limpieza de la zona sucia de la jaula o el arenero.",
              "Comprobar que come, que hace sus cacas con normalidad y que está activo.",
            ],
          },
        ],
      },
      {
        h2: "Cuidado con el calor",
        bloques: [
          {
            tipo: "p",
            texto:
              "Conejos y cobayas toleran mal el calor. En verano, deja la jaula en la zona más fresca de la casa, lejos de ventanas con sol, y pide a quien los cuide que vigile la temperatura.",
          },
        ],
      },
      {
        h2: "Mejor en casa que de viaje",
        bloques: [
          {
            tipo: "p",
            texto:
              "Trasladar a una pequeña mascota a otra casa puede estresarla mucho. Con visitas a domicilio sigue en su jaula, con sus olores y su rutina.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué pequeñas mascotas cuidáis?",
        a: "Conejos, cobayas, hámsters, ratones y jerbos, hurones, aves domésticas, tortugas y peces ornamentales, en Alginet, Benifaió y la Ribera Alta.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "La visita estándar de 45 a 60 minutos cuesta 24 € e incluye hasta 3 mascotas. En Alginet y Benifaió el desplazamiento está incluido.",
      },
    ],
    enlace: {
      href: "/cuidador-mascotas-alginet",
      texto: "cuidado de pequeñas mascotas a domicilio",
      frase: "En Alginet, Benifaió y la Ribera Alta ofrecemos",
    },
  },
  {
    slug: "mascotas-navidad-nochevieja-petardos",
    titulo: "Navidad y Nochevieja con perros y gatos: guía de seguridad",
    descripcion:
      "Comidas tóxicas, adornos peligrosos y petardos de Nochevieja: cómo proteger a tu perro o tu gato en Navidad y qué hacer si te vas de viaje.",
    resumen: "Comidas tóxicas, adornos peligrosos y petardos: cómo cuidar a tu mascota en Navidad y Nochevieja.",
    fecha: "2026-12-01",
    secciones: [
      {
        h2: "Las fiestas también cambian su rutina",
        bloques: [
          {
            tipo: "p",
            texto:
              "Visitas, ruido, comidas fuera de horario, adornos nuevos y, en Nochevieja, petardos. Para un perro o un gato son muchos cambios a la vez. Con unas pocas precauciones evitas sustos y visitas de urgencia al veterinario en plenas fiestas.",
          },
        ],
      },
      {
        h2: "Comidas navideñas que son peligrosas",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Chocolate y bombones: tóxicos para perros y gatos, más cuanto más puro es el cacao.",
              "Uvas y pasas: muy peligrosas para los perros, incluso en poca cantidad. Ojo con las uvas de Nochevieja que caen al suelo.",
              "Turrones y dulces «sin azúcar»: muchos llevan xilitol, un edulcorante muy tóxico para los perros.",
              "Cebolla, ajo y puerro, también en salsas, rellenos y caldos.",
              "Huesos cocinados de pavo, pollo o cordero: se astillan y pueden causar heridas u obstrucciones.",
              "Alcohol, cava y restos de bebidas en vasos que se quedan a su alcance.",
              "Comidas muy grasas, como piel, embutido o restos del asado: pueden provocar vómitos, diarrea o pancreatitis.",
            ],
          },
          {
            tipo: "aviso",
            texto:
              "Si tu mascota come algo de esta lista, llama a tu veterinario o a una urgencia veterinaria aunque todavía esté bien. No le provoques el vómito por tu cuenta.",
          },
          {
            tipo: "p",
            texto:
              "Pide a tus invitados que no le den nada de la mesa y deja la basura bien cerrada: es la fuente de muchos atracones navideños.",
          },
        ],
      },
      {
        h2: "Adornos y plantas que conviene vigilar",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Espumillón, cintas y lazos: a los gatos les encantan, pero tragados pueden causar una obstrucción intestinal grave.",
              "Bolas de cristal y adornos pequeños: se rompen o se pueden tragar. Ponlos en la parte alta del árbol.",
              "Cables de las luces: protégelos o desenchúfalos cuando no estés, sobre todo con cachorros y gatos jóvenes.",
              "El agua del árbol natural: no dejes que beban de ella.",
              "Plantas navideñas: la flor de Pascua irrita la boca y el estómago, y el muérdago, el acebo y las amarilis son tóxicos. Los lirios de los centros de flores son muy peligrosos para los gatos.",
              "Velas encendidas: una cola o un salto en mal momento y hay un accidente.",
            ],
          },
          {
            tipo: "p",
            texto:
              "Si tienes gato, sujeta bien el árbol a la pared o a una base pesada: trepar por él es casi una tradición.",
          },
        ],
      },
      {
        h2: "Petardos de Nochevieja: cómo ayudarle",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Pasea a tu perro antes de que anochezca, con correa y, si se asusta mucho, con arnés y collar a la vez. Muchos perros se escapan en Nochevieja.",
              "Comprueba que lleva la placa con tu teléfono y que los datos del microchip están actualizados.",
              "Prepárale un refugio: una habitación interior, con su cama, persianas bajadas y ventanas cerradas.",
              "Pon música o la televisión de fondo para tapar los ruidos de fuera.",
              "Si busca tu compañía, dásela con calma. Si prefiere esconderse, déjale: no le obligues a salir.",
              "No le riñas ni le castigues por tener miedo, y no le dejes solo en el balcón, la terraza o el patio.",
              "En los gatos, cierra bien ventanas y balcones: un gato asustado puede saltar.",
            ],
          },
          {
            tipo: "aviso",
            texto:
              "Si tu mascota lo pasa muy mal con los ruidos, habla con tu veterinario con unas semanas de antelación. Nunca le des tranquilizantes de personas.",
          },
        ],
      },
      {
        h2: "Si te vas de viaje en Navidad",
        bloques: [
          {
            tipo: "p",
            texto:
              "Navidad y Fin de Año son temporada alta para los cuidadores de mascotas: las fechas se llenan pronto. Reserva con varias semanas de antelación y deja por escrito su comida, su medicación y el teléfono de tu veterinario.",
          },
          {
            tipo: "p",
            texto:
              "Quedarse en casa, con su rutina, suele ser la opción más tranquila, sobre todo para los gatos. Si coincide con Nochevieja, pide que la visita de esa tarde sea antes de que empiecen los petardos y que dejen la casa preparada como un refugio.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué hago si mi perro se ha comido uvas o chocolate?",
        a: "Llama enseguida a tu veterinario o a una urgencia veterinaria, aunque parezca estar bien, e indica qué ha comido, cuánto y cuándo. No le provoques el vómito sin indicación veterinaria.",
      },
      {
        q: "¿Cuidáis mascotas en Navidad y Nochevieja?",
        a: "Sí. Las visitas cuestan lo mismo todos los días, también festivos. En Navidad las fechas se llenan pronto, así que conviene reservar con antelación por WhatsApp.",
      },
    ],
    enlace: {
      href: "/cuidador-mascotas-ribera-alta",
      texto: "cuidado de mascotas a domicilio en Navidad",
      frase: "En Valencia capital (gatos), Alginet, Benifaió y la Ribera Alta ofrecemos",
    },
  },
  {
    slug: "fallas-petardos-perros-gatos",
    titulo: "Fallas y petardos: cómo proteger a tu perro o tu gato",
    descripcion:
      "Mascletàs, despertàs y la Cremà: cómo preparar a tu perro o tu gato para el ruido de las Fallas y qué hacer si te vas de Valencia esos días.",
    resumen: "Cómo preparar a tu perro o tu gato para los petardos de las Fallas y qué hacer si te vas esos días.",
    fecha: "2026-12-01",
    secciones: [
      {
        h2: "Por qué las Fallas son tan duras para muchas mascotas",
        bloques: [
          {
            tipo: "p",
            texto:
              "Durante las Fallas los petardos no duran una noche: hay ruido casi a cualquier hora durante días, con despertàs por la mañana, mascletàs a mediodía, petardos por las calles y fuegos artificiales por la noche, hasta la Cremà. Y no solo en Valencia: muchos pueblos de la Ribera también celebran sus Fallas. Para un perro o un gato con miedo a los ruidos son días muy estresantes.",
          },
          {
            tipo: "p",
            texto:
              "La buena noticia es que se puede preparar con tiempo, y que con unos cambios en la rutina lo pasan bastante mejor.",
          },
        ],
      },
      {
        h2: "Prepáralo con semanas de antelación",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Si sabes que le dan miedo los petardos, habla con tu veterinario en febrero, no la víspera. Algunos tratamientos necesitan días o semanas para hacer efecto.",
              "Pregunta por la desensibilización: acostumbrarle poco a poco a grabaciones de petardos a volumen muy bajo, siempre asociadas a algo agradable. Mejor con la guía de un profesional.",
              "Revisa que el microchip tenga tus datos actualizados y que lleve una placa con tu teléfono.",
              "Si sale con collar y le asustan los ruidos, añade un arnés bien ajustado para que no pueda soltarse.",
            ],
          },
        ],
      },
      {
        h2: "Durante las Fallas: paseos y casa",
        bloques: [
          {
            tipo: "lista",
            items: [
              "Busca las horas más tranquilas para pasear y evita las de la despertà, la mascletà y la noche.",
              "Paseos cortos, siempre con correa y lejos de las calles con falla y casales. Nunca lo sueltes, ni siquiera en un parque.",
              "En casa, prepárale un refugio: una habitación interior, con su cama, persianas bajadas, ventanas cerradas y música o la televisión de fondo.",
              "No le dejes solo en el balcón, la terraza ni el patio.",
              "Si busca tu compañía, dásela con calma; si prefiere esconderse, déjale. No le riñas por tener miedo.",
              "En los gatos, cierra ventanas y balcones: un gato asustado puede saltar o escaparse.",
            ],
          },
          {
            tipo: "aviso",
            texto:
              "Nunca le des tranquilizantes de personas. Cualquier medicación para el miedo a los ruidos debe pautarla tu veterinario.",
          },
        ],
      },
      {
        h2: "Si te vas de Valencia durante las Fallas",
        bloques: [
          {
            tipo: "p",
            texto:
              "Muchas familias aprovechan las Fallas para irse unos días. Para un gato, quedarse en su casa, con su rutina y su escondite, suele ser mucho más tranquilo que un traslado. Con visitas diarias alguien comprueba que come, bebe y usa el arenero, cierra bien ventanas y persianas y le deja el refugio preparado.",
          },
          {
            tipo: "p",
            texto:
              "Las Fallas son temporada alta para los cuidadores de mascotas en Valencia: reserva con varias semanas de antelación.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿A qué hora es mejor pasear al perro en Fallas?",
        a: "Evita las horas de la despertà por la mañana, la mascletà a mediodía y la noche, que es cuando más petardos y fuegos hay. Paseos cortos, con correa y lejos de las calles con falla.",
      },
      {
        q: "¿Cuidáis gatos en Valencia durante las Fallas?",
        a: "Sí. En Valencia capital cuidamos gatos a domicilio en un radio de unos 5 km alrededor de la Avenida Pérez Galdós, también en Fallas y festivos, al mismo precio. Conviene reservar con antelación.",
      },
    ],
    enlace: {
      href: "/cuidador-gatos-valencia",
      texto: "cuidado de gatos a domicilio durante las Fallas",
      frase: "En Valencia capital ofrecemos",
    },
  },
];

export const guiaPorSlug = (slug: string) => guias.find((g) => g.slug === slug);
