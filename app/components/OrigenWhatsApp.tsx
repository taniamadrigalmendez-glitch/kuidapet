"use client";

// Añade al final de los mensajes de WhatsApp desde qué página (y sección) de la web se escribe,
// para saber qué páginas y servicios traen clientes. Solo afecta a los enlaces al WhatsApp de
// KuidaPet: los informes de «Mis informes» van a los números de los clientes y no se tocan.

import { useEffect } from "react";

const NUMERO = "34654533971";

function origen(enlace: HTMLAnchorElement) {
  const pagina =
    location.pathname === "/" ? "Portada" : document.title.replace(/\s*\|\s*KuidaPet\s*$/, "").trim();
  const seccion = enlace.closest("section[id], [id^='calc-']")?.id;
  const nombres: Record<string, string> = {
    inicio: "arriba",
    servicios: "servicios",
    tarifas: "tarifas",
    presupuesto: "calculadora",
    "calc-resultado": "calculadora",
    "sobre-mi": "sobre mí",
    zonas: "zonas",
    disponibilidad: "disponibilidad",
    preguntas: "preguntas",
    "paseo-en-manada": "paseo en manada",
    reservar: "botón final de reservar",
  };
  if (enlace.closest("header")) return `${pagina} · menú`;
  if (enlace.matches("a.fixed")) return `${pagina} · botón flotante`;
  return seccion && nombres[seccion] ? `${pagina} · ${nombres[seccion]}` : pagina;
}

export default function OrigenWhatsApp() {
  useEffect(() => {
    const alPulsar = (e: MouseEvent) => {
      const enlace = (e.target as Element | null)?.closest?.("a[href*='wa.me/']") as HTMLAnchorElement | null;
      if (!enlace) return;
      let url: URL;
      try {
        url = new URL(enlace.href);
      } catch {
        return;
      }
      if (!url.pathname.includes(NUMERO)) return;
      const marca = "(Desde la web:";
      const texto = url.searchParams.get("text") ?? "Hola, he visto la web de KuidaPet y me gustaría información.";
      if (texto.includes(marca)) return;
      url.searchParams.set("text", `${texto}\n\n${marca} ${origen(enlace)})`);
      enlace.href = url.toString();
    };
    // En fase de captura, para cambiar el enlace antes de que el navegador lo abra.
    document.addEventListener("click", alPulsar, true);
    document.addEventListener("auxclick", alPulsar, true);
    return () => {
      document.removeEventListener("click", alPulsar, true);
      document.removeEventListener("auxclick", alPulsar, true);
    };
  }, []);
  return null;
}
