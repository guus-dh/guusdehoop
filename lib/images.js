// Zet een afbeelding uit src/assets/img/ om naar AVIF/WebP/JPEG in meerdere breedtes
// en geeft de gegevens terug die de templates nodig hebben (bronnen, breedte, hoogte, verhouding).
import fs from "node:fs";
import path from "node:path";
import Image from "@11ty/eleventy-img";

export const IMAGE_DIR = "src/assets/img";

// Maximaal 2400 px breed: een achtergrondfoto vult de volle schermhoogte, dus een liggende
// foto heeft op een Retina-scherm ~2700 px nodig. 2400 is een compromis tussen scherpte en
// bestandsgrootte. Kleinere originelen worden niet vergroot (eleventy-img slaat die breedtes over).
const OPTIONS = {
  widths: [480, 960, 1600, 2400],
  formats: ["avif", "webp", "jpeg"],
  outputDir: "_site/assets/img/generated/",
  urlPath: "/assets/img/generated/",
};

export async function processImage(relativePath, usedIn) {
  const src = path.join(IMAGE_DIR, relativePath);
  if (!fs.existsSync(src)) {
    throw new Error(
      `Afbeelding niet gevonden: "${relativePath}" (gebruikt in ${usedIn}).\n` +
        `Controleer of het bestand in de map ${IMAGE_DIR}/ staat en of de naam precies klopt, ` +
        `inclusief hoofdletters en de extensie (.jpg, .png).`
    );
  }

  const metadata = await Image(src, OPTIONS);
  const formats = Object.values(metadata);
  const fallback = metadata.jpeg;
  const largest = fallback[fallback.length - 1];

  return {
    width: largest.width,
    height: largest.height,
    ratio: Math.round((largest.width / largest.height) * 10000) / 10000,
    src: largest.url,
    sources: formats.map((entries) => ({
      type: entries[0].sourceType,
      srcset: entries.map((entry) => entry.srcset).join(", "),
    })),
  };
}
