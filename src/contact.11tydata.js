// Het contactpaneel: altijd het eerste paneel, geen losse pagina.
import { panelComputed } from "../lib/panel-data.js";

export default {
  permalink: false,
  isContact: true,
  eleventyComputed: panelComputed,
};
