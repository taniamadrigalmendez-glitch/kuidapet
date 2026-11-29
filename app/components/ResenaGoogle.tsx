// Enlace directo para dejar una reseña en el Perfil de Empresa de Google.
export const RESENA_URL = "https://g.page/r/CTu5VucD8rriEAE/review";

export default function ResenaGoogle() {
  return (
    <section className="my-8 rounded-xl border border-yellow-200 bg-yellow-50 p-6 text-gray-900">
      <h2 className="text-2xl font-semibold mb-2">⭐ ¿Ya has confiado en KuidaPet?</h2>
      <p className="mb-4">
        Si he cuidado de tu mascota, me ayudarías muchísimo dejando una reseña en Google. Cuéntalo
        con tus palabras: qué mascota tienes y en qué pueblo o barrio vives.
      </p>
      <a
        href={RESENA_URL}
        target="_blank"
        rel="noopener"
        className="inline-block rounded-lg bg-yellow-400 px-6 py-3 font-semibold text-gray-900 hover:bg-yellow-300"
      >
        Dejar una reseña en Google
      </a>
    </section>
  );
}
