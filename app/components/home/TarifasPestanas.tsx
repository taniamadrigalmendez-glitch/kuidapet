"use client";

// Pestañas de tarifas. Todo el contenido se genera en el servidor y está en el HTML
// (Google lo lee aunque la pestaña esté cerrada); aquí solo se elige cuál se ve.

import { useState, type ReactNode } from "react";

export type Pestana = { id: string; titulo: string; contenido: ReactNode };

export default function TarifasPestanas({ pestanas }: { pestanas: Pestana[] }) {
  const [activa, setActiva] = useState(pestanas[0]?.id);

  return (
    <div>
      <div role="tablist" aria-label="Tarifas por servicio" className="flex flex-wrap gap-2 mb-6">
        {pestanas.map((p) => {
          const sel = p.id === activa;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`pestana-${p.id}`}
              aria-selected={sel}
              aria-controls={`panel-${p.id}`}
              onClick={() => setActiva(p.id)}
              className={
                "rounded-full px-5 py-2.5 text-sm md:text-base font-semibold border transition-all " +
                (sel
                  ? "bg-green-600 text-white border-green-600 shadow-md"
                  : "bg-white text-gray-700 border-gray-200 hover:border-green-400 hover:text-green-700")
              }
            >
              {p.titulo}
            </button>
          );
        })}
      </div>

      {pestanas.map((p) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`panel-${p.id}`}
          aria-labelledby={`pestana-${p.id}`}
          hidden={p.id !== activa}
          className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"
        >
          {p.contenido}
        </div>
      ))}
    </div>
  );
}
