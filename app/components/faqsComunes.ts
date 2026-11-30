import { SENAL, PREVISITA } from "./pagos";

// Preguntas frecuentes que se repiten en varias páginas.
// Si cambias el texto aquí, cambia en toda la web.

export const veterinarioPregunta = (animal = "mi mascota") =>
  `¿Qué pasa si ${animal} enferma o necesita ir al veterinario?`;

export const veterinarioRespuesta = (animal = "tu mascota", plural = false) =>
  plural
    ? `Te avisamos enseguida y, si hace falta, llevamos a ${animal} al veterinario que tú nos indiques. En la pre-visita apuntamos sus datos y los de tu veterinario de confianza. Los gastos veterinarios corren por cuenta del dueño.`
    : `Te aviso enseguida y, si hace falta, llevo a ${animal} al veterinario que tú me indiques. En la pre-visita apuntamos sus datos y los de tu veterinario de confianza. Los gastos veterinarios corren por cuenta del dueño.`;

export const faqVeterinario = (animalPregunta = "mi mascota", animalRespuesta = "tu mascota", plural = false) => ({
  q: veterinarioPregunta(animalPregunta),
  a: veterinarioRespuesta(animalRespuesta, plural),
});

export const faqAntelacion = (plural = false) => ({
  q: "¿Con cuánta antelación tengo que reservar?",
  a:
    `Lo ideal es reservar con 1 o 2 semanas de antelación. En temporada alta (Navidad, Semana Santa, julio, agosto y puentes) ${plural ? "te recomendamos" : "te recomiendo"} hacerlo con 3 o 4 semanas, porque las fechas se llenan antes. Si es de última hora, ${plural ? "escríbenos igualmente: si tenemos hueco, te ayudamos." : "escríbeme igualmente: si tengo hueco, te ayudo."}`,
});

export const faqLargaDuracion = (animal = "tu mascota", plural = false) => ({
  q: plural ? "¿Aceptáis estancias largas?" : "¿Aceptas estancias largas?",
  a: plural
    ? `Sí, aceptamos reservas de larga duración, de varias semanas o más. Cuidamos de ${animal} con la misma rutina todos los días, te enviamos fotos, vídeos e informe en cada visita y te avisamos con tiempo si queda poca comida, arena o medicación.`
    : `Sí, acepto reservas de larga duración, de varias semanas o más. Cuido de ${animal} con la misma rutina todos los días, te envío fotos, vídeos e informe en cada visita y te aviso con tiempo si queda poca comida, arena o medicación.`,
});


export const faqReserva = (plural = false) => ({
  q: "¿Cómo reservo y qué pasa si cancelo?",
  a: plural
    ? `Nos escribes por WhatsApp y, si hay disponibilidad, reservas tus fechas con una señal de ${SENAL} € por Bizum, que se descuenta del total. El resto lo pagas en la pre-visita (${PREVISITA} €), cuando ya nos conocemos y antes de empezar. Si reservas 1 o 2 visitas, pagas el servicio al reservar. Si cancelas con más de 7 días de antelación te devolvemos el 100 % de lo pagado, y entre 7 días y 48 horas, el 50 %.`
    : `Me escribes por WhatsApp y, si hay disponibilidad, reservas tus fechas con una señal de ${SENAL} € por Bizum, que se descuenta del total. El resto lo pagas en la pre-visita (${PREVISITA} €), cuando ya nos conocemos y antes de empezar. Si reservas 1 o 2 visitas, pagas el servicio al reservar. Si cancelas con más de 7 días de antelación te devuelvo el 100 % de lo pagado, y entre 7 días y 48 horas, el 50 %.`,
});
