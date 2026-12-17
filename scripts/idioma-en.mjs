// Tras `next build`: las páginas inglesas (/en y /en/...) salen con <html lang="es">
// porque comparten el layout raíz. Aquí se corrige el atributo en el HTML exportado.
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const archivos = [];
if (existsSync(join(OUT, "en.html"))) archivos.push(join(OUT, "en.html"));

function recorrer(dir) {
  if (!existsSync(dir)) return;
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (nombre.endsWith(".html")) archivos.push(ruta);
  }
}
recorrer(join(OUT, "en"));

let cambiados = 0;
for (const archivo of archivos) {
  const html = readFileSync(archivo, "utf8");
  const nuevo = html.replace(/<html lang="es"/, '<html lang="en"');
  if (nuevo !== html) {
    writeFileSync(archivo, nuevo);
    cambiados++;
  }
}
console.log(`[idioma] lang="en" en ${cambiados} de ${archivos.length} páginas inglesas`);
if (archivos.length === 0) {
  console.error("[idioma] No se han encontrado páginas inglesas en out/: revisa la exportación");
  process.exit(1);
}
