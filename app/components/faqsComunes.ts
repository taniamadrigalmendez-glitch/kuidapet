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
