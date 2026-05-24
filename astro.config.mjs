import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  srcDir: "./astro/src",
  integrations: [react()]
});
