// Preguntas frecuentes que se repiten en varias páginas.
// Si cambias el texto aquí, cambia en toda la web.

export const veterinarioPregunta = (animal = "mi mascota") =>
  `¿Qué pasa si ${animal} enferma o necesita ir al veterinario?`;

export const veterinarioRespuesta = (animal = "tu mascota") =>
  `Te aviso enseguida y, si hace falta, llevo a ${animal} al veterinario que tú me indiques. En la pre-visita apuntamos sus datos y los de tu veterinario de confianza. Los gastos veterinarios corren por cuenta del dueño.`;

export const faqVeterinario = (animalPregunta = "mi mascota", animalRespuesta = "tu mascota") => ({
  q: veterinarioPregunta(animalPregunta),
  a: veterinarioRespuesta(animalRespuesta),
});

export const faqAntelacion = () => ({
  q: "¿Con cuánta antelación tengo que reservar?",
  a: "Lo ideal es reservar con 1 o 2 semanas de antelación. En temporada alta (Navidad, Semana Santa, julio, agosto y puentes) te recomiendo hacerlo con 3 o 4 semanas, porque las fechas se llenan antes. Si es de última hora, escríbeme igualmente: si tengo hueco, te ayudo.",
});

export const faqLargaDuracion = (animal = "tu mascota") => ({
  q: "¿Aceptas estancias largas?",
  a: `Sí, acepto reservas de larga duración, de varias semanas o más. Cuido de ${animal} con la misma rutina todos los días, te envío fotos, vídeos e informe en cada visita y te aviso con tiempo si queda poca comida, arena o medicación.`,
});

