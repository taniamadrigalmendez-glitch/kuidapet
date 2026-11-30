import type { Metadata } from "next";
import Link from "next/link";

const TITULAR = "Tania Madrigal";
const DOMICILIO = "Alginet (Valencia)";
const EMAIL = "kuidapetvalencia@gmail.com";

const url = "https://kuidapet.es/privacidad";
const title = "Política de privacidad | KuidaPet";
const description =
  "Información sobre cómo KuidaPet trata tus datos personales: responsable, finalidades, conservación y derechos.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "es_ES", siteName: "KuidaPet", images: ["/logo-kuidapet.png"] },
};

export default function Page() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px", lineHeight: 1.7 }}>
      <p><Link href="/">← Volver a KuidaPet</Link></p>

      <h1>Política de privacidad</h1>
      <p>Última actualización: 30 de noviembre de 2026.</p>
      <p>
        En KuidaPet me tomo en serio la protección de tus datos. Aquí te explico qué datos trato, para
        qué, durante cuánto tiempo y cuáles son tus derechos, conforme al Reglamento (UE) 2016/679
        (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Titular: {TITULAR}</li>
        <li>Domicilio: {DOMICILIO}</li>
        <li>Correo electrónico: {EMAIL}</li>
        <li>Teléfono y WhatsApp: 654 53 39 71</li>
        <li>Sitio web: kuidapet.es</li>
      </ul>

      <h2>2. Qué datos trato</h2>
      <ul>
        <li>
          <strong>Datos de contacto:</strong> nombre, teléfono y, en su caso, correo electrónico, que
          me facilitas al escribirme por WhatsApp, por teléfono o por correo.
        </li>
        <li>
          <strong>Datos para prestar el servicio:</strong> dirección del domicilio donde se realiza
          el servicio, fechas, datos de acceso o llaves, y los datos de tu mascota (nombre, especie,
          rutinas, alimentación, carácter, salud y medicación pautada por su veterinario).
        </li>
        <li>
          <strong>Datos de otras personas que me facilitas:</strong> el nombre y el teléfono de tu
          veterinario de confianza y de un contacto de emergencia, solo para avisarles si le pasa algo
          a tu mascota o no consigo localizarte. Si me das el teléfono de otra persona, avísale de que
          lo tengo y para qué.
        </li>
        <li>
          <strong>Datos de pago:</strong> la información necesaria para registrar el cobro del
          servicio por Bizum, transferencia o efectivo.
        </li>
        <li>
          <strong>Calculadora de presupuesto y ficha de tu mascota:</strong> lo que escribes en ellas
          no se guarda ni se envía a esta web. Al pulsar el botón se abre WhatsApp con el texto
          preparado, y solo me llega si decides enviarlo. Esta web no tiene zona de usuarios ni
          contraseñas.
        </li>
        <li>
          <strong>Datos de navegación:</strong> al visitar la web, el proveedor de alojamiento puede
          registrar datos técnicos como la dirección IP por motivos de seguridad.
        </li>
      </ul>

      <h2>3. Para qué uso tus datos y con qué base legal</h2>
      <ul>
        <li>
          <strong>Atender tus consultas y enviarte presupuestos:</strong> base legal, la aplicación
          de medidas precontractuales a petición tuya y tu consentimiento al escribirme.
        </li>
        <li>
          <strong>Prestar el servicio contratado y gestionar reservas, pagos y cancelaciones:</strong>{" "}
          base legal, la ejecución del contrato.
        </li>
        <li>
          <strong>Cumplir obligaciones legales</strong> fiscales y contables: base legal, el
          cumplimiento de una obligación legal.
        </li>
      </ul>
      <p>No uso tus datos para enviarte publicidad ni para tomar decisiones automatizadas.</p>

      <h2>4. Cuánto tiempo conservo tus datos</h2>
      <p>
        Si solo me haces una consulta, conservo tus datos durante el tiempo necesario para atenderla.
        Si contratas el servicio, los conservo mientras dure la relación y, después, durante los plazos
        que exige la normativa fiscal y mercantil. Pasado ese tiempo, los elimino de forma segura.
      </p>

      <h2>5. A quién comunico tus datos</h2>
      <p>
        No vendo ni cedo tus datos a terceros, salvo obligación legal. Para poder prestar el servicio
        utilizo proveedores que pueden acceder a ellos solo para esa función: el servicio de
        mensajería WhatsApp, el servicio de inteligencia artificial de Anthropic (que uso para redactar
        el informe de cada visita a partir de lo que le cuento; le envío la ficha de tu mascota sin
        teléfonos ni datos de contacto, y reviso cada informe antes de mandártelo), el proveedor de
        alojamiento y red de la web (Cloudflare) y, si procede,
        mi asesoría fiscal o contable.
      </p>

      <h2>6. Transferencias internacionales</h2>
      <p>
        Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese
        caso, lo hacen con las garantías adecuadas que exige el RGPD.
      </p>

      <h2>7. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del
        tratamiento y portabilidad escribiendo a {EMAIL}, indicando el derecho que quieres ejercer y
        un medio para identificarte. Respondo en el plazo legal de un mes.
      </p>
      <p>
        Si consideras que no he tratado tus datos correctamente, puedes presentar una reclamación ante
        la Agencia Española de Protección de Datos (www.aepd.es).
      </p>

      <h2>8. Seguridad</h2>
      <p>
        Aplico medidas técnicas y organizativas razonables para proteger tus datos frente a accesos no
        autorizados, pérdida o alteración. Las llaves y los datos de acceso a tu domicilio los uso
        únicamente para prestar el servicio.
      </p>

      <h2>9. Menores de edad</h2>
      <p>Esta web y los servicios que ofrece están dirigidos a personas mayores de edad.</p>

      <h2>10. Más información</h2>
      <p>
        Consulta también el <Link href="/aviso-legal">Aviso legal</Link> y la{" "}
        <Link href="/cookies">Política de cookies</Link>.
      </p>
    </main>
  );
}