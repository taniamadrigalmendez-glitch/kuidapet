"use client";

// Menú fijo de toda la web. En el móvil se abre con el botón de las tres rayas.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { RUTA_MANADA } from "../PaseoManada";

const WHATSAPP =
  "https://wa.me/34654533971?text=" +
  encodeURIComponent("Hola, he encontrado KuidaPet y me gustaría solicitar información sobre el cuidado de mi mascota.");

// Los enlaces a secciones de la portada son <a> normales para que funcionen desde cualquier página.
const enlaces = [
  { href: "/#servicios", texto: "Servicios" },
  { href: RUTA_MANADA, texto: "Paseo en manada" },
  { href: "/#tarifas", texto: "Tarifas" },
  { href: "/guias", texto: "Guías" },
  { href: "/#sobre-mi", texto: "Sobre mí" },
  { href: "/#preguntas", texto: "Preguntas" },
];

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  const ingles = usePathname()?.startsWith("/en") ?? false;

  return (
    <header className="sticky top-0 z-40 border-b border-green-100 bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-green-800">
          <span aria-hidden="true" className="text-2xl">🐾</span> KuidaPet
        </Link>

        {!ingles && (
          <nav aria-label="Menú principal" className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700">
            {enlaces.map((e) => (
              <a key={e.href} href={e.href} className="hover:text-green-700 transition-colors">
                {e.texto}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {ingles && (
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-green-700 mr-2">
              Español
            </Link>
          )}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={(ingles ? "inline-block" : "hidden sm:inline-block") + " rounded-full bg-green-600 px-5 py-2 text-sm text-white font-semibold hover:bg-green-700 transition-colors"}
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
