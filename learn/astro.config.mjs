import { defineConfig } from "astro/config";

/**
 * SITE SETTINGS
 * ---------------------------------------------------------------
 * `site`          the live address. It is used for links that Google reads.
 * `format: file`  makes html/links.html instead of html/links/index.html.
 *
 * This site is built by the main site's build (scripts/build-learn.mjs)
 * and opens at www.phantomiretechnologies.com/learn.
 */
export default defineConfig({
  site: "https://www.phantomiretechnologies.com/learn/",
  build: { format: "file" },
  markdown: { syntaxHighlight: false },
});
