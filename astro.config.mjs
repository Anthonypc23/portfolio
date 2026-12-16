// @ts-check
import { defineConfig } from "astro/config";

// Site 100% estático: cada design system tem as próprias rotas (/geist/, /carbon/, ...).
export default defineConfig({
  site: "https://anthony-richard.pages.dev",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
