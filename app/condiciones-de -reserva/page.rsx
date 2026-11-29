import type { Metadata } from "next";
import Link from "next/link";

const url = "https://kuidapet.es/condiciones-de-reserva";
const title = "Reservas y política de cancelación | KuidaPet";
const description =
  "Cómo reservar el cuidado de tu mascota con KuidaPet: pre-visita, pago y política de cancelación.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet" },
};

export default function Page() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px", lineHeight: 1.7 }}>
      <p><Link href="/">← Volver a KuidaPet</Link></p>

      <h1>Reservas y política de cancelación</h1>
      <p>
        Estas son las condiciones del servicio de cuidado de mascotas a domicilio de KuidaPet en
        Alginet, Benifaió y la Ribera Alta.
      </p>

      <h2>Cómo reservar</h2>
      <ol>
        <li>Escríbeme por WhatsApp con las fechas, tu pueblo y los datos de tu mascota.</li>
        <li>Te confirmo disponibilidad y presupuesto.</li>
        <li>Hacemos una pre-visita (15 €) para conocernos, repasar las rutinas y entregar las llaves.</li>
        <li>La reserva queda confirmada cuando ambas partes lo acordamos por WhatsApp.</li>
      </ol>

      <h2>Pago</h2>
      <p>
        El pago se realiza al finalizar el servicio, por Bizum o transferencia. La pre-visita se
        abona el mismo día en que se realiza.
      </p>

      <h2>Política de cancelación</h2>
      <ul>
        <li>Cancelación con más de 48 horas de antelación: sin coste.</li>
        <li>Cancelación entre 48 y 24 horas antes del servicio: se cobra el 50 % de las visitas reservadas.</li>
        <li>Cancelación con menos de 24 horas o no presentación: se cobra el 100 % de la primera visita.</li>
        <li>Si tengo que cancelar yo por causa de fuerza mayor, te aviso lo antes posible y no se cobra nada.</li>
      </ul>

      <h2>Cambios de fechas</h2>
      <p>
        Puedes modificar las fechas avisando con la mayor antelación posible. Los cambios están
        sujetos a mi disponibilidad.
      </p>

      <h2>Temporada alta y festivos</h2>
      <p>
        En temporada alta (Navidad, Semana Santa, verano y festivos) conviene reservar con
        antelación, y las visitas pueden ajustarse a 30-45 minutos.
      </p>

      <h2>Servicios y zonas</h2>
      <p>
        Consulta los servicios y tarifas en{" "}
        <Link href="/cuidador-mascotas-alginet">Alginet</Link>,{" "}
        <Link href="/cuidador-mascotas-benifaio">Benifaió</Link> y{" "}
        <Link href="/cuidador-mascotas-ribera-alta">la Ribera Alta</Link>.
      </p>

      <p>
        <a
          href={"https://wa.me/34654533971?text=" + encodeURIComponent("Hola, quiero hacer una reserva.")}
          style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 20px", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}
        >
          Reservar por WhatsApp
        </a>
      </p>
      <p>También puedes llamar al <a href="tel:+34654533971">654 53 39 71</a>.</p>
    </main>
  );
}