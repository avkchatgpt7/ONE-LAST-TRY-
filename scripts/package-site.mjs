import { mkdir, readFile, writeFile } from "node:fs/promises";
import { zipSync } from "fflate";

const paths = ["index.html", "manifest.webmanifest", "sw.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
const files = Object.fromEntries(await Promise.all(paths.map(async path => [path, await readFile(`dist/${path}`)])));
const archive = zipSync(files, { level: 6 });
for (const folder of ["public/downloads", "dist/downloads"]) {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/jarvis-kurukshetra-offline.zip`, archive);
}
console.log(`Offline site package ready: dist/downloads/jarvis-kurukshetra-offline.zip (${Math.round(archive.length / 1024)} KB)`);