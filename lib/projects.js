// Bouwt de lijst met projecten in de volgorde van src/_data/projectOrder.json
// en controleert de gegevens. Fouten stoppen de build met een Nederlandse melding.
import fs from "node:fs";

const ORDER_FILE = "src/_data/projectOrder.json";
const CATEGORIES_FILE = "src/_data/projectCategories.json";
const PROJECT_GLOB = "src/projects/*.md";

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(
      `Het bestand ${file} kan niet gelezen worden: ${error.message}\n` +
        `Meestal is dit een ontbrekende of extra komma, of een ontbrekend aanhalingsteken.`
    );
  }
}

export function loadCategories() {
  const categories = readJson(CATEGORIES_FILE);
  if (!Array.isArray(categories)) {
    throw new Error(`${CATEGORIES_FILE} moet een lijst zijn die begint met [ en eindigt met ].`);
  }
  categories.forEach((category, index) => {
    for (const key of ["slug", "label", "color"]) {
      if (!category || !category[key]) {
        throw new Error(`Categorie ${index + 1} in ${CATEGORIES_FILE} mist "${key}".`);
      }
    }
  });
  return categories;
}

export function orderedProjects(collectionApi) {
  const order = readJson(ORDER_FILE);
  if (!Array.isArray(order) || order.some((name) => typeof name !== "string")) {
    throw new Error(
      `${ORDER_FILE} moet een lijst met projectnamen zijn, bijvoorbeeld ["ergens", "waterkabinet"].`
    );
  }

  const categorySlugs = new Set(loadCategories().map((category) => category.slug));
  const projects = collectionApi.getFilteredByGlob(PROJECT_GLOB);
  const bySlug = new Map(projects.map((project) => [project.fileSlug, project]));
  const errors = [];
  const seen = new Set();

  for (const name of order) {
    if (seen.has(name)) errors.push(`"${name}" staat twee keer in ${ORDER_FILE}.`);
    seen.add(name);
    if (!bySlug.has(name)) {
      errors.push(
        `"${name}" staat in ${ORDER_FILE}, maar het bestand src/projects/${name}.md bestaat niet.`
      );
    }
  }

  for (const project of projects) {
    const file = project.inputPath.replace(/^\.\//, "");
    const { title, categories, slides } = project.data;

    if (!title) errors.push(`${file} heeft geen "title:".`);

    if (!Array.isArray(categories) || !categories.length) {
      errors.push(`${file} heeft geen "categories:", bijvoorbeeld: categories: [podcast]`);
    } else {
      for (const category of categories) {
        if (!categorySlugs.has(category)) {
          errors.push(
            `${file} gebruikt de categorie "${category}", maar die staat niet in ${CATEGORIES_FILE}. ` +
              `Bestaande categorieën: ${[...categorySlugs].join(", ")}.`
          );
        }
      }
    }

    (slides || []).forEach((slide, index) => {
      if (!slide || !slide.alt) {
        errors.push(
          `Foto ${index + 1} in ${file} heeft geen "alt:". Beschrijf kort wat er op de foto te zien is.`
        );
      }
    });

    if (!seen.has(project.fileSlug)) {
      console.warn(
        `[let op] ${file} staat niet in ${ORDER_FILE} en wordt dus niet getoond op de site.`
      );
    }
  }

  if (errors.length) {
    throw new Error(`De site kan niet gebouwd worden:\n- ${errors.join("\n- ")}`);
  }

  return order.map((name) => bySlug.get(name));
}
