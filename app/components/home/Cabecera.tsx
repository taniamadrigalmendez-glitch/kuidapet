"use client";

// Menú fijo de toda la web. En el móvil se abre con el botón de las tres rayas.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import BanderaUK from "../BanderaUK";

const WHATSAPP =
  "https://wa.me/34654533971?text=" +
  encodeURIComponent("Hola, he encontrado KuidaPet y me gustaría solicitar información sobre el cuidado de mi mascota.");

// Servicios y zonas: se muestran en el desplegable «Servicios» del menú.
const zonas = [
  { href: "/alojamiento-perros-alginet", texto: "Estancia de perros en mi piso", detalle: "Alginet, sin jaulas, máximo 3 perros" },
  { href: "/cuidador-gatos-valencia", texto: "Gatos a domicilio en Valencia", detalle: "Solo gatos, zona Pérez Galdós" },
  { href: "/cuidador-mascotas-alginet", texto: "Alginet", detalle: "Gatos, perros y pequeñas mascotas a domicilio" },
  { href: "/cuidador-mascotas-benifaio", texto: "Benifaió", detalle: "Gatos, perros y pequeñas mascotas" },
  { href: "/cuidador-mascotas-ribera-alta", texto: "Resto de la Ribera Alta", detalle: "Algemesí, Carlet, L'Alcúdia, Almussafes…" },
];

// Los enlaces a secciones de la portada son <a> normales para que funcionen desde cualquier página.
const enlaces = [
  { href: "/#tarifas", texto: "Precios" },
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#opiniones", texto: "Opiniones" },
  { href: "/#sobre-mi", texto: "Sobre mí" },
  { href: "/#contacto", texto: "Contacto" },
];

// Página equivalente en el otro idioma (si no hay, la portada).
const traducciones: Record<string, string> = {
  "/alojamiento-perros-alginet": "/en/dog-boarding-alginet",
  "/cuidador-gatos-valencia": "/en/cat-sitter-valencia",
};
const enEspanol = Object.fromEntries(Object.entries(traducciones).map(([es, en]) => [en, es]));

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  const ruta = (usePathname() ?? "/").replace(/\/$/, "") || "/";
  const ingles = ruta === "/en" || ruta.startsWith("/en/");
  const otroIdioma = ingles ? enEspanol[ruta] ?? "/" : traducciones[ruta] ?? "/en";

  return (
    <header className="sticky top-0 z-40 border-b border-green-100 bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-xl text-green-800" style={{ fontFamily: "var(--font-redonda), sans-serif" }}>
          {/* El dibujo de la casa con el perro y el gato, recortado del logo completo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-kuidapet-icono.png" alt="" width={190} height={120} className="h-10 w-auto" />
          KuidaPet
        </Link>

        {!ingles && (
          <nav aria-label="Menú principal" className="hidden lg:flex items-center gap-5 text-sm font-medium text-gray-700 whitespace-nowrap">
            <div className="relative group">
              <Link href="/#servicios" className="inline-flex items-center gap-1 text-green-800 font-semibold hover:text-green-700 transition-colors">
                Servicios <span aria-hidden="true" className="text-xs transition-transform group-hover:rotate-180">▾</span>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80">
                <ul className="rounded-2xl border border-green-100 bg-white p-2 shadow-xl">
                  {zonas.map((z) => (
                    <li key={z.href}>
                      <Link href={z.href} className="block rounded-xl px-4 py-3 hover:bg-green-50">
                        <span className="block font-semibold text-gray-900">{z.texto}</span>
                        <span className="block text-xs text-gray-500">{z.detalle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {enlaces.map((e) => (
              <a key={e.href} href={e.href} className="hover:text-green-700 transition-colors">
                {e.texto}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {ingles ? (
            <Link href={otroIdioma} lang="es" className="text-sm font-medium text-gray-700 hover:text-green-700 mr-2">
              Español
            </Link>
          ) : (
            <Link href={otroIdioma} lang="en" title="English version" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-green-700 mr-1 px-2">
              <BanderaUK /> EN
            </Link>
          )}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={(ingles ? "inline-block" : "hidden sm:inline-block") + " whitespace-nowrap rounded-full bg-green-600 px-5 py-2 text-sm text-white font-semibold hover:bg-green-700 transition-colors"}
          >
            {ingles ? "WhatsApp" : "Escríbeme por WhatsApp"}
          </a>
          {!ingles && (
            <button
              type="button"
              onClick={() => setAbierto((v) => !v)}
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              <span aria-hidden="true" className="text-xl leading-none">{abierto ? "✕" : "☰"}</span>
            </button>
          )}
        </div>
      </div>

      {abierto && !ingles && (
        <nav id="menu-movil" aria-label="Menú móvil" className="lg:hidden border-t border-green-100 bg-white">
          <ul className="max-w-6xl mx-auto px-6 py-3">
            <li className="py-3 border-b border-gray-100">
              <p className="text-base font-semibold text-green-800 mb-2">Servicios y zonas</p>
              <ul className="grid gap-1">
                {zonas.map((z) => (
                  <li key={z.href}>
                    <Link
                      href={z.href}
                      onClick={() => setAbierto(false)}
                      className="block rounded-lg px-3 py-2 bg-green-50 hover:bg-green-100"
                    >
                      <span className="block font-medium text-gray-900">{z.texto}</span>
                      <span className="block text-xs text-gray-500">{z.detalle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {enlaces.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  onClick={() => setAbierto(false)}
                  className="block py-3 text-base font-medium text-gray-800 border-b border-gray-100 hover:text-green-700"
                >
                  {e.texto}
                </a>
              </li>
            ))}
            <li className="pt-4 pb-2">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center rounded-full bg-green-600 px-5 py-3 text-white font-semibold hover:bg-green-700"
              >
                Escríbeme por WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
