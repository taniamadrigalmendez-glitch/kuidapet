// Paseo en manada (grupos pequeños) para Alginet y Benifaió.
// Si cambias precios, horarios o normas aquí, cambian en todas las páginas.
// Las plazas libres se editan en plazasManada.ts.

import Link from "next/link";
import { plazasManada, type Manada } from "./plazasManada";
import ManadaIlustracion from "./ManadaIlustracion";

export const MANADA = {
  mensual1: 150,
  mensual2: 220,
  bono10_1: 80,
  bono10_2: 120,
  previsita: 15,
};

export const RUTA_MANADA = "/paseo-perros-grupo-alginet-benifaio";

const WHATSAPP = "34654533971";
const celda = { border: "1px solid #ddd", padding: "8px 10px", textAlign: "left" as const };

const enlaceWhatsApp = (texto: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

function estadoManada(m: Manada) {
  if (!m.abierta) return { texto: "Próximamente: se abre cuando se llenen las demás", color: "#6b7280", fondo: "#f3f4f6" };
  const libres = Math.max(m.maximo - m.ocupadas, 0);
  if (libres === 0) return { texto: "Completa: lista de espera", color: "#991b1b", fondo: "#fef2f2" };
  if (libres === 1) return { texto: "Última plaza libre", color: "#92400e", fondo: "#fffbeb" };
  return { texto: `${libres} plazas libres`, color: "#166534", fondo: "#f0fdf4" };
}

export function PlazasManada() {
  const fecha = new Date(plazasManada.actualizado + "T12:00:00").toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <div>
      <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: 8 }}>
        <thead>
          <tr>
            <th style={celda}>Manada (lunes a viernes)</th>
            <th style={celda}>Plazas</th>
          </tr>
        </thead>
        <tbody>
          {plazasManada.manadas.map((m) => {
            const e = estadoManada(m);
            const completa = m.abierta && m.ocupadas >= m.maximo;
            const texto = !m.abierta || completa
              ? `Hola, quiero apuntarme a la lista de espera del paseo en manada (${m.zona}, ${m.horario}).`
              : `Hola, quiero una plaza en el paseo en manada (${m.zona}, ${m.horario}).`;
            return (
              <tr key={m.zona + m.horario}>
                <td style={celda}>
                  <strong>{m.zona}</strong>
                  <br />
                  {m.horario}
                </td>
                <td style={{ ...celda, background: e.fondo }}>
                  <span style={{ color: e.color, fontWeight: 600 }}>{e.texto}</span>
                  <br />
                  <a href={enlaceWhatsApp(texto)} style={{ color: "#15803d", fontWeight: 600 }}>
                    {!m.abierta || completa ? "Apuntarme a la lista de espera →" : "Reservar plaza por WhatsApp →"}
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p style={{ fontSize: 14, color: "#6b7280" }}>
        {plazasManada.verano} Plazas actualizadas el {fecha}. Máximo 3 perros por grupo.
      </p>
    </div>
  );
}

export const faqsManada = () => [
  {
    q: "¿Cuánto cuesta el paseo en manada?",
    a: `El bono mensual incluye 20 paseos de lunes a viernes y cuesta ${MANADA.mensual1} € con 1 perro (7,50 € por paseo) y ${MANADA.mensual2} € con 2 perros de la misma casa. El bono de 10 paseos cuesta ${MANADA.bono10_1} € con 1 perro y ${MANADA.bono10_2} € con 2, vale durante 3 meses y se usa de lunes a viernes, excepto festivos. Cada paseo dura 45 minutos e incluye la recogida y la vuelta a casa.`,
  },
  {
    q: "¿A qué hora son los paseos en manada?",
    a: "De lunes a viernes: la manada de Alginet sale de 10:45 a 12:00 y la de Benifaió de 12:15 a 13:30. En julio y agosto, por el calor, hay una sola manada de 7:30 a 8:45. La franja se asigna al contratar el bono, según las plazas libres.",
  },
  {
    q: "¿Sueltas a los perros durante el paseo?",
    a: "No. Nunca suelto a los perros, aunque el dueño me lo autorice, porque un perro suelto puede escaparse, cruzar una carretera o pelearse. Solo podrían ir sueltos en un espacio cerrado y vallado, sin posibilidad de escape, y si son compatibles y vuelven cuando se les llama.",
  },
  {
    q: "¿Les das premios durante el paseo en manada?",
    a: "No. En grupo no doy premios ni comida, porque la comida provoca peleas entre perros que no conviven y algunos tienen alergias o dietas especiales. Les premio con caricias, juego y palabras. En el paseo individual sí puedo darle sus propios premios, si me los dejas.",
  },
  {
    q: "¿Los perros potencialmente peligrosos (PPP) pueden ir en manada?",
    a: "No. La normativa de perros potencialmente peligrosos (Ley 50/1999 y Real Decreto 287/2002) solo permite llevar un PPP por persona, con bozal y correa no extensible de menos de 2 metros. Por eso los PPP nunca van en grupo: solo pueden hacer paseo individual, consultando disponibilidad.",
  },
  {
    q: "¿Qué pasa si mi perra está en celo?",
    a: "Durante el celo, unas 3 semanas, la perra no puede ir en manada. Avísame en cuanto empiece. Puedes aplazar esos paseos, que se descuentan del bono del mes siguiente, o pasarlos a paseo individual pagando la diferencia.",
  },
  {
    q: "¿Qué pasa con los paseos si mi perro se pone enfermo?",
    a: "Avísame antes de las 9:00 del día del paseo. Con justificante del veterinario, los paseos que no haga se descuentan del bono del mes siguiente, o se amplía la validez del bono de 10 paseos. Si tiene una enfermedad contagiosa o acaba de operarse, no vuelve a la manada hasta que el veterinario le dé el alta.",
  },
];

// Resumen corto para otras páginas, con enlace a la página del paseo en manada.
export function ResumenManada() {
  return (
    <section style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "16px 20px", margin: "24px 0" }}>
      <div style={{ marginBottom: 12 }}>
        <ManadaIlustracion alto={200} />
      </div>
      <h2 style={{ marginTop: 0 }}>Paseo en manada: desde {MANADA.mensual1} € al mes</h2>
      <p>
        Grupos pequeños de 2 o 3 perros compatibles, 45 minutos, con recogida y vuelta a casa. Bono
        mensual de 20 paseos (lunes a viernes) por {MANADA.mensual1} € o bono de 10 paseos por {MANADA.bono10_1} €.
      </p>
      <p style={{ marginBottom: 0 }}>
        <Link href={RUTA_MANADA} style={{ fontWeight: 600 }}>
          Ver horarios, plazas libres y normas del paseo en manada →
        </Link>
      </p>
    </section>
  );
}

export default function PaseoManada() {
  return (
    <>
      <h2>Precios</h2>
      <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: 12 }}>
        <thead>
          <tr>
            <th style={celda}>Bono</th>
            <th style={celda}>1 perro</th>
            <th style={celda}>2 perros de la misma casa</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={celda}>Bono mensual: 20 paseos (lunes a viernes)</td>
            <td style={celda}><strong>{MANADA.mensual1} €</strong></td>
            <td style={celda}><strong>{MANADA.mensual2} €</strong></td>
          </tr>
          <tr>
            <td style={celda}>Bono de 10 paseos (válido 3 meses)</td>
            <td style={celda}><strong>{MANADA.bono10_1} €</strong></td>
            <td style={celda}><strong>{MANADA.bono10_2} €</strong></td>
          </tr>
        </tbody>
      </table>
      <ul>
        <li>Pre-visita con evaluación del perro y paseo de prueba: {MANADA.previsita} €.</li>
        <li>Recogida y vuelta a casa incluidas en Alginet y Benifaió.</li>
        <li>
          Pago por Bizum y por adelantado: el bono mensual, antes del día 1 de cada mes; el bono de
          10 paseos, al contratarlo.
        </li>
        <li>Máximo 3 perros por grupo.</li>
      </ul>

      <h2>Qué incluye cada paseo</h2>
      <ul>
        <li>🏠 Recogida en casa y vuelta a casa.</li>
        <li>🐾 45 minutos de paseo por la huerta y zonas tranquilas, siempre con correa.</li>
        <li>💧 Agua fresca en un cuenco propio para cada perro (no compartimos cuencos, para evitar contagios).</li>
        <li>🛍️ Bolsas para recoger sus excrementos.</li>
        <li>🧻 Toalla para secarle y limpiarle las patas si llueve o hay barro.</li>
        <li>📸 Foto o vídeo al terminar, y un mensaje corto: si ha hecho sus necesidades y cómo ha ido.</li>
        <li>🩹 Botiquín de primeros auxilios en cada paseo.</li>
        <li>🔦 En invierno, luz y chaleco reflectante en la manada de tarde, para que nos vean bien.</li>
      </ul>

      <h2>Seguridad: siempre con correa</h2>
      <p>
        <strong>Nunca suelto a los perros, aunque el dueño me lo autorice.</strong> Un susto, un
        coche o un perro que se escapa son riesgos que no vale la pena correr. Solo podrían ir sueltos
        en un espacio cerrado y vallado, sin ninguna posibilidad de escape, y siempre que sean
        compatibles y vuelvan cuando se les llama.
      </p>
      <p>
        Tu perro debe llevar un arnés o collar bien ajustado, que no se pueda quitar, y una placa con
        tu teléfono.
      </p>

      <h2>Premios y comida: no en manada</h2>
      <p>
        En la manada <strong>no doy premios ni comida</strong>. La comida es la causa más habitual de
        peleas entre perros que no conviven, y además algunos perros tienen alergias, dietas
        veterinarias o problemas digestivos. Les premio con caricias, juego y palabras. En el paseo
        individual sí puedo darle sus propios premios, si tú me los dejas y me lo autorizas.
      </p>

      <h2>Horarios, zonas y plazas libres</h2>
      <PlazasManada />
      <p>
        Paseamos por los caminos de la huerta y las zonas tranquilas de Alginet y Benifaió, siempre
        con correa. La franja se asigna al contratar el bono, según la zona y las plazas libres. Si
        tu manada está completa, apúntate a la lista de espera: cuando se llenen las manadas de la
        mañana, abro la de la tarde.
      </p>

      <h2>Qué perros pueden ir en manada</h2>
      <ul>
        <li>
          Perros compatibles: se llevan bien con otros perros, tienen un tamaño y un ritmo de paseo
          parecidos y caminan bien con correa. Lo comprobamos en la pre-visita y en el paseo de prueba.
        </li>
        <li>
          Con microchip, vacunas al día (incluida la de la rabia, obligatoria en la Comunitat
          Valenciana) y desparasitación al día.
        </li>
        <li>Cachorros, solo cuando hayan completado su vacunación.</li>
        <li>
          Si un perro deja de ser compatible con el grupo, pasa a paseo individual, al precio del
          paseo individual.
        </li>
      </ul>

      <h2>Perros potencialmente peligrosos (PPP): siempre solos</h2>
      <p>
        La normativa de perros potencialmente peligrosos (Ley 50/1999 y Real Decreto 287/2002) solo
        permite llevar un PPP por persona, con bozal y correa no extensible de menos de 2 metros, y
        exige licencia a quien lo pasea. Por eso <strong>los PPP nunca van en manada</strong>: solo
        pueden hacer paseo individual, al precio del paseo individual y consultando disponibilidad.
      </p>

      <h2>Hembras en celo</h2>
      <p>
        Durante el celo, unas 3 semanas, la perra <strong>no puede ir en manada</strong>, para su
        tranquilidad y la del grupo. Avísame en cuanto empiece. Puedes elegir entre:
      </p>
      <ul>
        <li>Aplazar esos paseos: se descuentan del bono del mes siguiente (o se amplía la validez del bono de 10 paseos).</li>
        <li>Pasarlos a paseo individual, pagando la diferencia.</li>
      </ul>
      <p>Los machos sin castrar pueden ir en manada si son compatibles, pero nunca con una hembra en celo.</p>

      <h2>Si tu perro se pone enfermo</h2>
      <ul>
        <li>Avísame antes de las 9:00 del día del paseo.</li>
        <li>
          Con justificante del veterinario, los paseos que no haga se descuentan del bono del mes
          siguiente (o se amplía la validez del bono de 10 paseos).
        </li>
        <li>
          Si tiene una enfermedad contagiosa (como la tos de las perreras) o acaba de operarse, no
          vuelve a la manada hasta que el veterinario le dé el alta, para proteger al resto del grupo.
          Mientras tanto, si el veterinario lo permite, puede hacer paseo individual tranquilo.
        </li>
        <li>
          Si noto algo raro durante el paseo, te aviso enseguida y, si hace falta, lo llevo al
          veterinario que me indicaste en la pre-visita. Los gastos veterinarios corren por cuenta
          del dueño.
        </li>
      </ul>

      <h2>Cancelaciones, lluvia y festivos</h2>
      <ul>
        <li>
          Si avisas con al menos 24 horas, puedes cambiar el paseo a otro día del mismo mes si hay
          plaza (en el bono de 10 paseos, simplemente no se descuenta).
        </li>
        <li>
          Con menos de 24 horas de aviso, el paseo cuenta como hecho, salvo enfermedad con
          justificante del veterinario.
        </li>
        <li>
          Con lluvia ligera paseamos igual. Con aviso naranja o rojo de AEMET, o si no es seguro, el
          paseo se cancela y se recupera.
        </li>
        <li>
          No hay paseos en manada los fines de semana ni los festivos (nacionales, de la Comunitat
          Valenciana y locales de Alginet y Benifaió).
        </li>
        <li>
          Bono mensual: incluye 20 paseos de lunes a viernes. En los meses con más de 20 días
          laborables, acordamos qué días no hay paseo. Si por festivos, o porque yo no pueda pasear,
          no llegas a los 20, los que falten se recuperan otro día o se descuentan del bono siguiente.
        </li>
        <li>
          Bono de 10 paseos: no se puede usar en festivos. Como el paseo no se descuenta, lo haces
          otro día laborable dentro de los 3 meses de validez.
        </li>
      </ul>
    </>
  );
}
