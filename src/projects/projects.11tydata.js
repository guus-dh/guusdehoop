// Instellingen voor alle projecten in deze map: geen losse pagina per project,
// en de afbeeldingen worden automatisch verwerkt.
import { panelComputed } from "../../lib/panel-data.js";

export default {
  permalink: false,
  eleventyComputed: panelComputed,
};
