// Pie de página común a toda la web y botón flotante de WhatsApp.

import Link from "next/link";

const servicios = [
  { href: "/cuidador-gatos-valencia", texto: "Cuidador de gatos en Valencia" },
  { href: "/cuidador-mascotas-alginet", texto: "Cuidado de mascotas en Alginet" },
  { href: "/cuidador-mascotas-benifaio", texto: "Cuidado de mascotas en Benifaió" },
  { href: "/cuidador-mascotas-ribera-alta", texto: "Cuidado de mascotas en la Ribera Alta" },
  { href: "/alojamiento-perros-alginet", texto: "Estancia de perros sin jaulas" },
  { href: "/guias", texto: "Guías para cuidar a tu mascota" },
];

const legales = [
  { href: "/ficha-mascota", texto: "Ficha de tu mascota" },
  { href: "/condiciones-de-reserva", texto: "Reservas y cancelación" },
  { href: "/aviso-legal", texto: "Aviso legal" },
  { href: "/privacidad", texto: "Política de privacidad" },
  { href: "/cookies", texto: "Política de cookies" },
];

export function BotonWhatsApp() {
  return (
    <a
      href="https://wa.me/34654533971"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 rounded-full shadow-xl hover:bg-green-600 hover:scale-110 transition-all duration-300 flex items-center justify-center"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0012.07 0C5.55 0 .25 5.29.25 11.82c0 2.08.54 4.11 1.57 5.89L0 24l6.47-1.7a11.8 11.8 0 005.6 1.43h.01c6.52 0 11.82-5.3 11.82-11.82 0-3.16-1.23-6.14-3.38-8.43zM12.08 21.7a9.87 9.87 0 01-5.03-1.37l-.36-.21-3.84 1.01 1.03-3.75-.24-.39a9.84 9.84 0 01-1.51-5.17c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 6.99 2.89a9.82 9.82 0 012.91 7.01c0 5.46-4.45 9.88-9.92 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.01 2.5.03 1.48 1.08 2.91 1.23 3.11.15.2 2.12 3.24 5.13 4.54.72.31 1.28.49 1.71.63.72.23 1.37.2 1.89.12.58-.08 1.76-.72 2.01-1.42.25-.7.25-1.31.18-1.43-.07-.12-.27-.2-.57-.35z" />
      </svg>
    </a>
  );
}

export default function PiePagina() {
  return (
    <footer className="border-t border-green-100 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3 text-sm">
        <div>
          <p className="flex items-center gap-2 font-bold text-lg text-green-800 mb-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-kuidapet-icono.png" alt="" width={190} height={120} className="h-9 w-auto" />
            KuidaPet
          </p>
          <p className="text-gray-600 leading-relaxed">
            Estancia de perros sin jaulas en mi piso de Alginet y cuidado de gatos, perros y pequeñas
            mascotas a domicilio en la Ribera Alta, y de gatos en Valencia capital.
          </p>
          <p className="mt-3">
            <a href="tel:+34654533971" className="font-semibold text-green-700 hover:underline">654 53 39 71</a>
          </p>
          <p className="mt-2">
            <a href="mailto:kuidapetvalencia@gmail.com" className="font-semibold text-green-700 hover:underline">kuidapetvalencia@gmail.com</a>
          </p>
          {/* Solo Instagram: Facebook y TikTok aún no tienen contenido y restarían confianza. */}
          <p className="mt-3">
            <a
              href="https://www.instagram.com/kuidapet.es"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-green-700 hover:underline"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
              </svg>
              Instagram @kuidapet.es
            </a>
          </p>
        </div>
        <div>
          <p className="font-semibold text-gray-900 mb-3">Servicios</p>
          <ul className="space-y-2">
            {servicios.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-gray-600 hover:text-green-700">{s.texto}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gray-900 mb-3">Información</p>
          <ul className="space-y-2">
            {legales.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-gray-600 hover:text-green-700">{s.texto}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-gray-100 py-5 text-center text-xs text-gray-500">© 2026 KuidaPet</p>
    </footer>
  );
}
