import type { Metadata } from "next";
import Link from "next/link";

const EMAIL = "kuidapetvalencia@gmail.com";

const url = "https://kuidapet.es/cookies";
const title = "Política de cookies | KuidaPet";
const description =
  "Información sobre las cookies que utiliza kuidapet.es y cómo gestionarlas desde tu navegador.";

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

      <h1>Política de cookies</h1>
      <p>Última actualización: 29 de noviembre de 2026.</p>

      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que un sitio web guarda en tu dispositivo cuando lo visitas.
        Sirven, por ejemplo, para que la web funcione correctamente, para recordar preferencias o para
        medir el uso del sitio.
      </p>

      <h2>2. Qué cookies utiliza esta web</h2>
      <p>
        Esta web <strong>no utiliza cookies analíticas, publicitarias ni de seguimiento</strong>, ni
        propias ni de terceros. Solo puede intervenir una cookie técnica de seguridad del proveedor de
        la infraestructura de la web, necesaria para que el sitio funcione y se proteja de tráfico
        automatizado. Este tipo de cookies no requiere tu consentimiento.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={celda}>Cookie</th>
              <th style={celda}>Titular</th>
              <th style={celda}>Finalidad</th>
              <th style={celda}>Duración</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={celda}>__cf_bm (si se establece)</td>
              <td style={celda}>Cloudflare</td>
              <td style={celda}>Seguridad y detección de tráfico automatizado</td>
              <td style={celda}>30 minutos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Para saber cuántas personas visitan la web y qué páginas se ven más, uso Cloudflare Web
        Analytics. <strong>No guarda cookies en tu dispositivo</strong> ni te identifica: solo cuenta
        visitas de forma anónima y agregada.
      </p>

      <h2>3. Enlaces a otros sitios</h2>
      <p>
        Esta web incluye enlaces, como el botón de WhatsApp, que te llevan fuera de kuidapet.es. Cada
        uno de esos servicios tiene su propia política de cookies y de privacidad, de las que no soy
        responsable.
      </p>

      <h2>4. Cómo gestionar o eliminar las cookies</h2>
      <p>
        Puedes permitir, bloquear o eliminar las cookies desde la configuración de tu navegador
        (Chrome, Edge, Firefox, Safari y otros). Ten en cuenta que bloquearlas puede afectar al
        funcionamiento de algunos sitios web.
      </p>

      <h2>5. Cambios en esta política</h2>
      <p>
        Si en el futuro la web incorpora otras cookies, por ejemplo de analítica, actualizaré esta
        política y te pediré tu consentimiento antes de activarlas.
      </p>

      <h2>6. Contacto</h2>
      <p>
        Si tienes dudas, escríbeme a {EMAIL}. Más información en la{" "}
        <Link href="/privacidad">Política de privacidad</Link> y en el{" "}
        <Link href="/aviso-legal">Aviso legal</Link>.
      </p>
    </main>
  );
}