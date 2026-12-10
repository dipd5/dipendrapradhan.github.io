import { defineConfig } from "astro/config";

import react from "@astrojs/react";

export default defineConfig({
  site: "https://dipendrapradhan.space",
  output: "static",
  redirects: {
    "/archive": "/stories/",
    "/visuals": "/"
  },

  image: {
    service: {
      entrypoint: "astro/assets/services/sharp"
    }
  },

  markdown: {
    shikiConfig: {
      theme: "github-dark"
    }
  },

  integrations: [react()]
});