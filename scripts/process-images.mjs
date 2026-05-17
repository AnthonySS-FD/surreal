// Procesa los logos JPG y la lengua.png para tener PNGs sin fondo.
// Estrategia:
//   1. Cargar el JPG/PNG con sharp.
//   2. Leer pixels raw (RGBA).
//   3. Para cada pixel, calcular su distancia al color "fondo" en RGB.
//      Si está dentro de la tolerancia → alfa 0 (transparente).
//      Si está cerca de la frontera → alfa intermedio (suaviza el borde).
//   4. Recortar al bounding box opaco.
//   5. Guardar como PNG con alfa.

import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC = path.resolve(__dirname, "..", "public");

/** Distancia euclidiana RGB */
function dist(r, g, b, tr, tg, tb) {
  const dr = r - tr;
  const dg = g - tg;
  const db = b - tb;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Quita un color de fondo y guarda como PNG transparente.
 * tolerance: distancia RGB por debajo de la cual el pixel se vuelve transparente.
 * featherRange: ancho de la zona de transición (anti-alias en el borde).
 */
async function removeBackground({
  input,
  output,
  bg, // [r, g, b]
  tolerance = 60,
  featherRange = 35,
  trim = true,
}) {
  const img = sharp(path.join(PUBLIC, input)).ensureAlpha();
  const { data, info } = await img
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.from(data);

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const d = dist(r, g, b, bg[0], bg[1], bg[2]);

    let alpha;
    if (d <= tolerance) {
      alpha = 0;
    } else if (d <= tolerance + featherRange) {
      // suavizado lineal
      alpha = Math.round(
        255 * ((d - tolerance) / featherRange)
      );
    } else {
      alpha = 255;
    }
    out[i + 3] = alpha;
  }

  let pipeline = sharp(out, {
    raw: { width, height, channels },
  }).png({ compressionLevel: 9, palette: false });

  if (trim) {
    // Recortar el área transparente sobrante alrededor del logo
    pipeline = pipeline.trim({
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      threshold: 1,
    });
  }

  await pipeline.toFile(path.join(PUBLIC, output));
  console.log(`✓ ${output}`);
}

async function main() {
  // logo_surreal.jpg     → texto beige + navy sobre NARANJA (#ff4e0e aprox)
  await removeBackground({
    input: "logo_surreal.jpg",
    output: "logo-surreal-orange-bg.png",
    bg: [255, 78, 14],
    tolerance: 55,
    featherRange: 30,
  });

  // logo_surreal_2.jpg   → texto navy + naranja sobre BEIGE (#e6d5b7 aprox)
  await removeBackground({
    input: "logo_surreal_2.jpg",
    output: "logo-surreal-beige-bg.png",
    bg: [230, 213, 183],
    tolerance: 50,
    featherRange: 25,
  });

  // logo_surreal_3.jpg   → texto naranja + beige sobre NAVY (#1e223d aprox)
  await removeBackground({
    input: "logo_surreal_3.jpg",
    output: "logo-surreal-navy-bg.png",
    bg: [30, 34, 61],
    tolerance: 50,
    featherRange: 30,
  });

  // lengua.png — fondo blanco (#ffffff) que hay que quitar
  await removeBackground({
    input: "lengua.png",
    output: "lengua-clean.png",
    bg: [255, 255, 255],
    tolerance: 35,
    featherRange: 20,
  });

  // imagen_surreal_1.jpg → fondo navy. Generamos versión con fondo transparente
  // para superponer en cualquier sección.
  await removeBackground({
    input: "imagen_surreal_1.jpg",
    output: "boca-surreal.png",
    bg: [30, 34, 61],
    tolerance: 28,
    featherRange: 15,
  });

  // imagen-apoyo.jpg → fondo naranja. Versión sin fondo para usar como
  // collage en hero / about.
  await removeBackground({
    input: "imagen-apoyo.jpg",
    output: "bombillo-surreal.png",
    bg: [200, 60, 18],
    tolerance: 60,
    featherRange: 30,
  });

  console.log("\n✅ Listo. PNGs sin fondo generados en /public");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
