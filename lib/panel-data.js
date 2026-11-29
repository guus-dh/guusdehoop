// Berekende gegevens voor een paneel (project of contact): afbeeldingen en carrousel-verhouding.
// Wordt gebruikt door src/projects/projects.11tydata.js en src/contact.11tydata.js.
import { processImage } from "./images.js";

const fileName = (data) => data.page.inputPath.replace(/^\.\//, "");

export const panelComputed = {
  slug: (data) => data.page.fileSlug,

  coverImage: async (data) => (data.cover ? processImage(data.cover, fileName(data)) : null),

  slideImages: async (data) => {
    const slides = data.slides || [];
    return Promise.all(
      slides.map((slide, index) => {
        if (!slide || !slide.image) {
          throw new Error(
            `Foto ${index + 1} in ${fileName(data)} heeft geen "image:". ` +
              `Elke foto onder "slides:" heeft een regel "image: map/bestand.jpg" nodig.`
          );
        }
        return processImage(slide.image, fileName(data));
      })
    );
  },

  carouselMaxRatio: async (data) => {
    const images = await data.slideImages;
    if (!images || !images.length) return null;
    return Math.max(...images.map((image) => image.ratio));
  },
};
