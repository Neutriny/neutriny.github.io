import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "blog.neutriny.dev",
  integrations: [sitemap()],
  redirects: {
    //"/sitemap": "/sitemap.xml",
    "/index.html": "/",
  },
});
