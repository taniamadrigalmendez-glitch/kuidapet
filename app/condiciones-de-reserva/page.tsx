import type { Metadata } from "next";
import Link from "next/link";
import { SENAL, PREVISITA } from "../components/pagos";

const url = "https://kuidapet.es/condiciones-de-reserva";
const title = "Reservas, pago y política de cancelación | KuidaPet";
const description = `Cómo reservar con KuidaPet visitas a domicilio o el alojamiento de tu perro: señal de ${SENAL} € que se descuenta del total, pagos y política de cancelación.`;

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
        Aquí tienes cómo reservar, cuándo se paga cada cosa y qué pasa si tus planes cambian, para
        que lo sepas todo antes de empezar. Las visitas a domicilio y el{" "}
        <a href="#alojamiento">alojamiento de perros en mi piso</a> tienen condiciones distintas.
      </p>

      <h2>Visitas a domicilio: cómo reservar</h2>
      <ol>
        <li>
          <strong>Escríbeme por WhatsApp</strong> con las fechas, tu pueblo o barrio y los datos de
          tu mascota. Te respondo en 1 hora como máximo (de 8:00 a 20:00) con disponibilidad y
          presupuesto.
        </li>
        <li>
          <strong>Reserva con una señal de {SENAL} €</strong> por Bizum. Tus fechas quedan
          bloqueadas y la señal se descuenta del total.
        </li>
        <li>
          <strong>Nos conocemos en la pre-visita ({PREVISITA} €)</strong>: conocemos a tu mascota,
          repasamos sus rutinas, apuntamos su veterinario y nos entregas las llaves. En ese momento
          pagas la pre-visita y el resto del servicio.
        </li>
        <li>
          <strong>Viaja tranquilo.</strong> Cada día recibes fotos, vídeos e informe de cómo está.
        </li>
      </ol>

      <h2>Visitas a domicilio: cómo se paga</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={celda}>Tu reserva</th>
              <th style={celda}>Al reservar</th>
              <th style={celda}>En la pre-visita</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={celda}>3 visitas o más</td>
              <td style={celda}>Señal de <strong>{SENAL} €</strong></td>
              <td style={celda}>Pre-visita ({PREVISITA} €) + el resto del servicio</td>
            </tr>
            <tr>
              <td style={celda}>1 o 2 visitas</td>
              <td style={celda}>El servicio completo</td>
              <td style={celda}>Pre-visita ({PREVISITA} €)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Ejemplo:</strong> reservas 7 visitas para tu gato a 24 € (168 €). Al reservar dejas
        una señal de {SENAL} €. En la pre-visita pagas {PREVISITA} € de la pre-visita y{" "}
        {168 - SENAL} € del resto del servicio. En total, {168 + PREVISITA} €, y no pagas nada más
        durante el servicio.
      </p>
      <p>
        La señal se paga por <strong>Bizum</strong>. El resto puedes pagarlo por{" "}
        <strong>Bizum</strong>, <strong>transferencia bancaria</strong> o en{" "}
        <strong>efectivo</strong>. El servicio queda siempre pagado antes de la primera visita.
      </p>

      <h2>Visitas a domicilio: política de cancelación</h2>
      <p>
        Si tus planes cambian, se te devuelve una parte de lo que hayas pagado del servicio según
        cuándo avises. Los plazos se cuentan desde el inicio del servicio.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={celda}>Cuándo avisas</th>
              <th style={celda}>Reembolso de lo pagado</th>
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
        <strong>Importante:</strong> si la pre-visita ya se ha realizado, sus {PREVISITA} € no se
        devuelven, porque ese trabajo ya está hecho.
      </p>
      <p>
        <strong>Ejemplos</strong> con la reserva de 7 visitas de antes:
      </p>
      <ul>
        <li>
          Cancelas 10 días antes, cuando solo has dejado la señal: te devuelvo los {SENAL} €.
        </li>
        <li>
          Cancelas 5 días antes, después de la pre-visita: te devuelvo el 50 % del servicio (84 €).
          Los {PREVISITA} € de la pre-visita no se devuelven.
        </li>
        <li>Cancelas el día anterior: no hay reembolso.</li>
      </ul>
      <p>
        Para cancelar, avísame por WhatsApp. Si somos nosotras quienes tenemos que cancelar por causa
        de fuerza mayor, te devolvemos todo lo que hayas pagado.
      </p>

      <h2 id="alojamiento">Alojamiento de perros en mi piso de Alginet</h2>
      <p>
        Si tu perro se queda en mi piso, las condiciones son estas. Las tarifas están en la página
        del <Link href="/alojamiento-perros-alginet">alojamiento para perros sin jaulas en Alginet</Link>.
      </p>

      <h3>Reserva y pago</h3>
      <ol>
        <li>
          <strong>Escríbeme por WhatsApp</strong> con las fechas y los datos de tu perro.
        </li>
        <li>
          <strong>Visita previa gratis</strong> antes de la primera estancia: venís al piso, conozco a
          tu perro y vemos que está a gusto.
        </li>
        <li>
          <strong>Reserva con una señal de {SENAL} €</strong> por Bizum. Tus fechas quedan
          bloqueadas y la señal se descuenta del total.
        </li>
        <li>
          <strong>El resto se paga el día que dejas a tu perro</strong>, por Bizum, transferencia o
          en efectivo.
        </li>
      </ol>

      <h3>Cancelación del alojamiento</h3>
      <p>Los plazos se cuentan desde el día de llegada de tu perro.</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={celda}>Cuándo avisas</th>
              <th style={celda}>Reembolso de lo pagado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={celda}>Con 7 días o más de antelación</td>
              <td style={celda}><strong>100 %</strong> (señal incluida)</td>
            </tr>
            <tr>
              <td style={celda}>Entre 6 y 4 días antes</td>
              <td style={celda}><strong>50 %</strong></td>
            </tr>
            <tr>
              <td style={celda}>Con 3 días o menos</td>
              <td style={celda}><strong>Sin reembolso</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Si recoges a tu perro antes de lo previsto, las noches reservadas no se devuelven. Si soy yo
        quien tiene que cancelar por causa de fuerza mayor, te devuelvo todo lo que hayas pagado.
      </p>

      <h3>Requisitos y condiciones básicas</h3>
      <ul>
        <li>Vacunas, desparasitación interna y antiparasitario externo (pulgas y garrapatas) al día, con la cartilla.</li>
        <li>Si toma medicación o necesita curas, la pauta de su veterinario por escrito. Sigo la pauta y no hago tratamientos veterinarios.</li>
        <li>Me cuentas con sinceridad su salud y su carácter: miedos, enfermedades, si ha mordido o si no se lleva bien con otros perros. Así puedo cuidarlo bien y decidir si se queda en exclusiva.</li>
        <li>Las hembras en celo solo pueden quedarse en exclusiva, sin otros perros en el piso.</li>
        <li>Traes su comida, su correa y, si quieres, su cama o una manta con su olor.</li>
        <li>La entrega y la recogida se hacen a la hora que acordemos, y necesito un teléfono de contacto disponible durante la estancia.</li>
        <li>Si se pone malo, te aviso enseguida y lo llevo a su veterinario o al más cercano. Los gastos veterinarios corren por cuenta del dueño.</li>
      </ul>

      <h2>Tarifa única</h2>
      <p>
        El precio del servicio es el mismo todos los días del año: sin recargos sorpresa por fines de
        semana ni festivos. En Alginet, Benifaió y Valencia capital (unos 5 km alrededor de la Avenida
        Pérez Galdós) el desplazamiento está incluido. En el resto de pueblos de la Ribera Alta se
        añade un suplemento de desplazamiento, que te indico en el presupuesto antes de reservar.
      </p>

      <h2>Servicios y zonas</h2>
      <p>
        Consulta los servicios y tarifas en{" "}
        <Link href="/cuidador-mascotas-alginet">Alginet</Link>,{" "}
        <Link href="/cuidador-mascotas-benifaio">Benifaió</Link>,{" "}
        <Link href="/cuidador-mascotas-ribera-alta">la Ribera Alta</Link> y{" "}
        <Link href="/cuidador-gatos-valencia">Valencia capital (solo gatos)</Link>.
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
