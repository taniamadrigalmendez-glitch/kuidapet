// Ilustración del paseo en manada: tres perros felices paseando con correa por la huerta.
// Dibujada en SVG (sin imágenes externas), así carga rápido y se ve bien en cualquier pantalla.

type Perro = {
  x: number;
  s: number; // escala
  cuerpo: string;
  oreja: string;
  hocico: string;
  collar: string;
  mancha?: string;
};

const SUELO = 268;

function DibujoPerro({ x, s, cuerpo, oreja, hocico, collar, mancha }: Perro) {
  const y = SUELO - 45 * s;
  const oscuro = "#3b2f2f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* cola levantada y contenta */}
      <path d="M-45 -8 Q-62 -22 -60 -46" stroke={cuerpo} strokeWidth="9" fill="none" strokeLinecap="round" />
      {/* patas del fondo */}
      <rect x="-30" y="8" width="11" height="37" rx="5" fill={cuerpo} opacity="0.75" />
      <rect x="22" y="8" width="11" height="37" rx="5" fill={cuerpo} opacity="0.75" />
      {/* cuerpo */}
      <ellipse cx="0" cy="0" rx="50" ry="25" fill={cuerpo} />
      {mancha && <ellipse cx="-12" cy="-6" rx="18" ry="12" fill={mancha} />}
      {/* patas delanteras */}
      <rect x="-40" y="10" width="11" height="35" rx="5" fill={cuerpo} />
      <rect x="32" y="10" width="11" height="35" rx="5" fill={cuerpo} />
      {/* cabeza */}
      <circle cx="50" cy="-30" r="24" fill={cuerpo} />
      <ellipse cx="71" cy="-23" rx="15" ry="11" fill={hocico} />
      <circle cx="84" cy="-27" r="4.5" fill={oscuro} />
      <circle cx="56" cy="-37" r="3.6" fill={oscuro} />
      <circle cx="57.2" cy="-38.2" r="1.2" fill="#fff" />
      {/* oreja */}
      <ellipse cx="38" cy="-40" rx="9" ry="16" fill={oreja} transform="rotate(-25 38 -40)" />
      {/* sonrisa y lengua */}
      <path d="M68 -16 Q75 -10 82 -16" stroke={oscuro} strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="76" cy="-10" rx="4" ry="6" fill="#f28b9b" />
      {/* collar con chapa */}
      <path d="M33 -16 Q38 -4 46 -6" stroke={collar} strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="-4" r="4" fill="#f5c542" />
    </g>
  );
}

const perros: Perro[] = [
  { x: 190, s: 1.1, cuerpo: "#d9a441", oreja: "#b9822a", hocico: "#f3d9a4", collar: "#e4572e" },
  { x: 375, s: 0.9, cuerpo: "#2f2f35", oreja: "#1d1d22", hocico: "#f4f1ea", collar: "#2a9d8f", mancha: "#f4f1ea" },
  { x: 540, s: 0.72, cuerpo: "#9a5b34", oreja: "#6e3d20", hocico: "#d9a77f", collar: "#7b5ea7" },
];

// Punto donde cada collar se une a la correa (coordenadas globales).
const enganche = (p: Perro) => ({ x: p.x + 40 * p.s, y: SUELO - 45 * p.s - 4 * p.s });
const MANO = { x: 716, y: 118 };

function Naranjo({ x, s }: { x: number; s: number }) {
  return (
    <g transform={`translate(${x} ${SUELO}) scale(${s})`}>
      <rect x="-6" y="-70" width="12" height="70" rx="4" fill="#8a5a3b" />
      <circle cx="0" cy="-95" r="42" fill="#3f8f4f" />
      <circle cx="-22" cy="-80" r="26" fill="#4ca35d" />
      <circle cx="22" cy="-82" r="26" fill="#4ca35d" />
      {[[-18, -100], [14, -110], [24, -80], [-28, -78], [2, -84], [-4, -118]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="6.5" fill="#f39a1e" />
      ))}
    </g>
  );
}

function Corazon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 4 C-6 -4 -14 2 0 12 C14 2 6 -4 0 4 Z"
      fill="#f06c8a"
    />
  );
}

export default function ManadaIlustracion({ alto = 320 }: { alto?: number }) {
  return (
    <svg
      viewBox="0 0 800 320"
      role="img"
      aria-label="Tres perros felices paseando juntos con correa por la huerta"
      style={{ width: "100%", height: "auto", maxHeight: alto, display: "block" }}
    >
      {/* cielo y sol */}
      <rect x="0" y="0" width="800" height="320" rx="18" fill="#eaf6ff" />
      <circle cx="90" cy="70" r="34" fill="#ffd45c" />
      <ellipse cx="300" cy="60" rx="46" ry="14" fill="#fff" opacity="0.9" />
      <ellipse cx="520" cy="45" rx="36" ry="11" fill="#fff" opacity="0.9" />
      {/* huerta */}
      <path d="M0 230 Q200 190 400 222 T800 210 L800 320 L0 320 Z" fill="#a8d672" />
      <Naranjo x={70} s={0.75} />
      <Naranjo x={455} s={0.55} />
      <Naranjo x={650} s={0.65} />
      {/* camino */}
      <path d="M0 300 Q400 250 800 285 L800 320 L0 320 Z" fill="#e9d3a8" />
      <path d="M0 262 Q400 244 800 258 L800 290 Q400 262 0 300 Z" fill="#8fc45c" />

      {/* correas hasta la mano de la cuidadora */}
      {perros.map((p) => {
        const e = enganche(p);
        // Curva por encima de las cabezas para que las correas no crucen a los otros perros.
        const cx = (e.x + MANO.x) / 2;
        const cy = Math.min(e.y, MANO.y) - 25;
        return (
          <path
            key={p.x}
            d={`M${e.x} ${e.y} Q${cx} ${cy} ${MANO.x} ${MANO.y}`}
            stroke="#e4572e"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
        );
      })}

      {perros.map((p) => (
        <DibujoPerro key={p.x} {...p} />
      ))}

      {/* brazo y mano de la cuidadora */}
      <rect x="722" y="102" width="100" height="32" rx="16" fill="#16a34a" />
      <circle cx={MANO.x} cy={MANO.y} r="15" fill="#f1c27d" />

      {/* corazones de felicidad */}
      <Corazon x={275} y={120} s={1.2} />
      <Corazon x={440} y={150} />
      <Corazon x={595} y={170} s={0.8} />
    </svg>
  );
}
