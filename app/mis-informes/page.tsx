import type { Metadata } from "next";
import MisInformes from "../components/informes/MisInformes";

export const metadata: Metadata = {
  title: "Mis informes | KuidaPet",
  // Herramienta privada de trabajo: fuera de Google y sin enlaces desde la web.
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "24px 16px", lineHeight: 1.5 }}>
      {/* En esta herramienta el botón flotante de WhatsApp de la web estorba al de dictar. */}
      <style>{`a[aria-label="WhatsApp"].fixed { display: none; }`}</style>
      <h1>🐾 Mis informes</h1>
      <p style={{ color: "#4b5563" }}>
        Cuéntame la visita en voz alta y la IA prepara el informe para WhatsApp. Todo se guarda solo
        en este móvil.
      </p>
      <div style={{ marginTop: 16 }}>
        <MisInformes />
      </div>
    </main>
  );
}
