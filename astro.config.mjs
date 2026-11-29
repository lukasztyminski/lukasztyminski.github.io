import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://lukasztyminski.github.io",
  output: "static",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "pl",
    locales: ["pl", "en"],
    routing: { prefixDefaultLocale: false },
  },
  server: { port: 3000 },
});
