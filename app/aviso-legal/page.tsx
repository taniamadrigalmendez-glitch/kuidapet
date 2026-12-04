import type { Metadata } from "next";
import Link from "next/link";

const TITULAR = "Tania Madrigal";
const DOMICILIO = "Alginet (Valencia)";
const EMAIL = "kuidapetvalencia@gmail.com";

const url = "https://kuidapet.es/aviso-legal";
const title = "Aviso legal | KuidaPet";
const description =
  "Datos de la titular de kuidapet.es y condiciones de uso de la web de KuidaPet, cuidado de mascotas a domicilio.";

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

      <h1>Aviso legal</h1>
      <p>Última actualización: 4 de diciembre de 2026.</p>

      <h2>1. Datos de la titular</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio
        Electrónico (LSSI-CE), te informo de que la titular de este sitio web es:
      </p>
      <ul>
        <li>Titular: {TITULAR}</li>
        <li>Nombre comercial: KuidaPet</li>
        <li>Domicilio: {DOMICILIO}</li>
        <li>Correo electrónico: {EMAIL}</li>
        <li>Teléfono y WhatsApp: 654 53 39 71</li>
        <li>Sitio web: kuidapet.es</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        Esta web ofrece información sobre los servicios de cuidado de mascotas a domicilio que presto
        bajo la marca KuidaPet: visitas para gatos y pequeñas mascotas, cuidado de perros,
        administración de medicación y paseos.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        Al acceder a esta web adquieres la condición de usuario y aceptas estas condiciones. Te
        comprometes a utilizarla de forma lícita, respetuosa y conforme a la legislación vigente.
      </p>

      <h2>4. Propiedad intelectual</h2>
      <p>
        Los textos, imágenes, logotipos, diseños y demás contenidos de esta web, así como la marca
        KuidaPet, son de mi titularidad o se utilizan con la autorización correspondiente. No está
        permitido reproducirlos, distribuirlos ni modificarlos sin autorización previa, salvo para uso
        estrictamente personal.
      </p>

      <h2>5. Responsabilidad</h2>
      <p>
        Procuro que la información de la web sea correcta y esté actualizada, pero no puedo garantizar
        la ausencia de errores ni que todos los contenidos estén disponibles en todo momento. Puedo
        modificar, actualizar o eliminar contenidos sin previo aviso. Las tarifas y condiciones de cada
        servicio se confirman siempre por escrito antes de la reserva.
      </p>

      <h2>6. Enlaces a otros sitios</h2>
      <p>
        Esta web incluye enlaces a servicios de terceros, como WhatsApp. No soy responsable de su
        contenido, de su funcionamiento ni de sus políticas.
      </p>

      <h2>7. Legislación aplicable</h2>
      <p>Este aviso legal se rige por la legislación española.</p>

      <h2>8. Más información</h2>
      <p>
        Consulta también la <Link href="/privacidad">Política de privacidad</Link>, la{" "}
        <Link href="/cookies">Política de cookies</Link> y las{" "}
        <Link href="/condiciones-de-reserva">condiciones de reserva y cancelación</Link>.
      </p>
    </main>
  );
}
