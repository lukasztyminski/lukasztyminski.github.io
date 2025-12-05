import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  srcDir: "src",
  integrations: [react()],
  output: "static",
  alias: {
    "@": "./",
  },
  site: "https://lukasztyminski.github.io",
  server: {
    port: 3000,
  },
});
