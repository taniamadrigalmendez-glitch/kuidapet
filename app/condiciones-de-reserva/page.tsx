import type { Metadata } from "next";
import Link from "next/link";

const url = "https://kuidapet.es/condiciones-de-reserva";
const title = "Reservas, pago y política de cancelación | KuidaPet";
const description =
  "Cómo reservar el cuidado de tu mascota con KuidaPet: pago por adelantado, política de cancelación con reembolso y tarifa única todos los días del año.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

const celda = { border: "1px solid #d1d5db", padding: "10px 14px", textAlign: "left" as const };

export default function Page() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px", lineHeight: 1.7 }}>
      <p><Link href="/">← Volver a KuidaPet</Link></p>

      <h1>Reservas, pago y política de cancelación</h1>
      <p>
        Aquí tienes cómo reservar, cómo se paga y qué pasa si tus planes cambian, para que lo sepas
        todo antes de empezar.
      </p>

      <h2>Cómo reservar</h2>
      <ol>
        <li>Escríbeme por WhatsApp con las fechas, tu pueblo y los datos de tu mascota.</li>
        <li>Te confirmo disponibilidad y presupuesto.</li>
        <li>Hacemos una pre-visita (15 €) para conocernos, repasar las rutinas y entregar las llaves.</li>
        <li>Abonas el servicio por adelantado y la reserva queda confirmada.</li>
      </ol>

      <h2>Pago</h2>
      <p>
        Para bloquear tus fechas en mi agenda, el servicio se abona por completo por adelantado.
        Puedes pagar por <strong>Bizum</strong>, <strong>transferencia bancaria</strong> o en{" "}
        <strong>efectivo</strong>.
      </p>

      <h2>Política de cancelación</h2>
      <p>
        Si tus planes cambian, tienes estas garantías de devolución. Los plazos se cuentan desde el
        inicio del servicio.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={celda}>Cuándo avisas</th>
              <th style={celda}>Reembolso</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={celda}>Con más de 7 días de antelación</td>
              <td style={celda}><strong>100 %</strong></td>
            </tr>
            <tr>
              <td style={celda}>Entre 7 días y 48 horas antes</td>
              <td style={celda}><strong>50 %</strong></td>
            </tr>
            <tr>
              <td style={celda}>Con menos de 48 horas</td>
              <td style={celda}><strong>Sin reembolso</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Importante:</strong> si ya se ha realizado la pre-visita, 15 € no son reembolsables.
      </p>
      <p>
        <strong>Ejemplo:</strong> reservas un servicio de 100 €. Si cancelas 10 días antes, te devuelvo
        100 €. Si cancelas 5 días antes, 50 €. Si cancelas el día anterior, no hay reembolso.
      </p>
      <p>
        Para cancelar, avísame por WhatsApp. Si soy yo quien tiene que cancelar por causa de fuerza
        mayor, te devuelvo el importe completo.
      </p>

      <h2>Tarifa única</h2>
      <p>
        El precio del servicio es el mismo todos los días del año: sin recargos sorpresa por fines de
        semana ni festivos. En Alginet, Benifaió y Valencia capital (unos 5 km alrededor de la Avenida
        Pérez Galdós) el desplazamiento está incluido. En el resto de
        pueblos de la Ribera Alta se añade un suplemento de desplazamiento, que te indico en el
        presupuesto antes de reservar.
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