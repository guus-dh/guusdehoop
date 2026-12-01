import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import { loadCategories, orderedProjects } from "./lib/projects.js";

export default function (eleventyConfig) {
  // Zet het voorvoegsel (pathPrefix) voor alle interne links in de HTML: href, src en srcset.
  // Nodig zolang de site in een submap staat (guus-dh.github.io/guusdehoop/); zie de workflow.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Markdown: HTML toegestaan (bijv. <br> in het contactpaneel)
  const md = markdownIt({ html: true, linkify: true, typographer: true });
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addFilter("markdown", (text) => (text ? md.render(String(text)) : ""));

  // Categorie opzoeken op slug: {{ "podcast" | category }} → { slug, label, color }
  eleventyConfig.addFilter("category", (slug) => {
    const category = loadCategories().find((item) => item.slug === slug);
    if (!category) throw new Error(`Onbekende categorie "${slug}".`);
    return category;
  });

  // Projecten in de volgorde van src/_data/projectOrder.json
  eleventyConfig.addCollection("orderedProjects", orderedProjects);
  eleventyConfig.addCollection("contact", (api) => api.getFilteredByGlob("src/contact.md"));

  // CSS en JS ongewijzigd kopiëren; afbeeldingen worden door eleventy-img verwerkt
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addWatchTarget("src/assets/");
  eleventyConfig.addWatchTarget("lib/");

  // Alleen tijdens `npm start`: het oude prototype op /prototype/ om mee te vergelijken.
  // Komt niet in de echte build.
  if (process.env.ELEVENTY_RUN_MODE === "serve") {
    eleventyConfig.addPassthroughCopy({ "prototype/index.html": "prototype/index.html" });
  }

  return {
    // Standaard "/" (eigen domein, lokaal). De workflow zet ELEVENTY_PATH_PREFIX=/guusdehoop/
    // zolang de site op guus-dh.github.io/guusdehoop/ staat.
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    // Geen template-code in Markdown: accolades in teksten van Guus geven dan geen fouten
    markdownTemplateEngine: false,
  };
}
