// Qué se considera medicación sencilla y compleja. Se muestra en todas las
// páginas de servicio: si cambia algo, edítalo solo aquí.

export const MED_SENCILLA = [
  "Pastilla o jarabe mezclado con la comida o con un premio.",
  "Pipeta antiparasitaria o pomada sobre la piel.",
  "Jarabe o pasta oral con jeringa, si la mascota colabora.",
  "Gotas en ojos u oídos una vez por visita.",
];

export const MED_COMPLEJA = [
  "Pastilla directa en la boca, para gatos o perros que no la aceptan con la comida.",
  "Inyección de insulina para mascotas diabéticas, con horario fijo.",
  "Varias medicaciones en la misma visita, o limpieza básica de una herida o de los puntos, según la pauta del veterinario.",
];

export const MED_RESUMEN =
  "La medicación sencilla (pastilla en la comida, pipeta, jarabe o gotas una vez por visita) está incluida. La compleja (pastilla directa en la boca, insulina, o varias medicaciones o limpieza básica de una herida) tiene un suplemento de 3 € por visita.";

export default function MedicacionInfo({ animal = "tu mascota" }: { animal?: string }) {
  return (
    <section className="my-8 rounded-xl border border-green-200 bg-green-50 p-6">
      <h2 className="text-2xl font-semibold mb-3">💊 Medicación: qué está incluido</h2>
      <p className="mb-4">
        Doy la medicación a {animal} siguiendo siempre las pautas, dosis y horarios que indique tu
        veterinario.
      </p>
      <p className="mb-4">
        <strong>📄 Antes del primer servicio te pido la pauta por escrito:</strong> una foto de la
        receta o del informe del veterinario, o un mensaje con el medicamento, la dosis y el horario.
        La guardo en su ficha para seguirla al pie de la letra. No cambio dosis ni doy nada que no esté
        pautado, y no hago tratamientos veterinarios: si noto algo raro, te aviso a ti y, si hace
        falta, a su veterinario.
      </p>

      <h3 className="text-xl font-semibold mb-2">Medicación sencilla: incluida en la visita</h3>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        {MED_SENCILLA.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>

      <h3 className="text-xl font-semibold mb-2">Medicación compleja: +3 € por visita</h3>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        {MED_COMPLEJA.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>

      <p>
        <strong>Plan Medicación (38 €):</strong> 2 visitas de 30 minutos al día, pensado para
        tratamientos que necesitan dos tomas diarias, como la insulina. Si no sabes en qué caso
        está {animal}, cuéntamelo por WhatsApp y te digo cuál corresponde.
      </p>
    </section>
  );
}
