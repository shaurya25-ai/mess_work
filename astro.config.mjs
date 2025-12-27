// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import customErrorOverlayPlugin from "./vite-error-overlay-plugin.js";

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(),
    react(),
  ],
  vite: {
    plugins: [
      customErrorOverlayPlugin(),
    ],
  },
  devToolbar: {
    enabled: false,
  },
  server: {
    host: true,
  },
});
