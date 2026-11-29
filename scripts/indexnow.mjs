// Avisa a Bing (y a otros buscadores con IndexNow: Yandex, Seznam, Naver...)
// de que las páginas del sitemap han cambiado.
//
// Uso, después de que Cloudflare haya publicado los cambios:
//   npm run build        (genera out/sitemap.xml)
//   npm run indexnow
//
// La clave es pública por diseño: debe estar en https://kuidapet.es/<clave>.txt

import { readFileSync } from "node:fs";

const HOST = "kuidapet.es";
const KEY = "ef4f996517dfd43a5149a13e93b5042e";

const sitemap = readFileSync(new URL("../out/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error("No hay URLs en out/sitemap.xml. Ejecuta antes: npm run build");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: ${res.status} ${res.statusText} (${urlList.length} URLs enviadas)`);
if (res.status >= 300) process.exit(1);
