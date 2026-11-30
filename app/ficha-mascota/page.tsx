import type { Metadata } from "next";
import Link from "next/link";
import FichaMascota from "../components/FichaMascota";

const url = "https://kuidapet.es/ficha-mascota";
const title = "Ficha de tu mascota | KuidaPet";
const description =
  "Rellena la ficha de tu mascota antes de la pre-visita: comida, rutinas, medicación, carácter y veterinario. Se envía por WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  // Es una herramienta para clientes, no una página para buscar en Google.
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px", lineHeight: 1.6 }}>
      <p><Link href="/">← Volver a KuidaPet</Link></p>

      <h1>📋 Ficha de tu mascota</h1>
      <p>
        Cuéntame cómo es tu mascota y cuál es su rutina antes de la pre-visita. Así llego sabiéndolo
        todo, la pre-visita es más rápida y nada queda en el aire: comida, medicación, manías y a quién
        llamar si pasa algo.
      </p>
      <p>
        Solo tienes que rellenarla una vez. En las siguientes reservas, avísame si ha cambiado algo.
        Los campos con <span style={{ color: "#dc2626" }}>*</span> son obligatorios; el resto, rellena lo que
        sepas.
      </p>

      <div style={{ marginTop: 24 }}>
        <FichaMascota />
      </div>
    </main>
  );
}
