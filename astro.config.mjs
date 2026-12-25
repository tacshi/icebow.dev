import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://icebow.dev",
  trailingSlash: "never",
  // The default drops the space between words and a link on the next line.
  compressHTML: false,
  integrations: [sitemap()],
  // Styles and scripts are files of their own, so the policy in public/_headers can refuse inline scripts.
  build: { format: "file", inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
