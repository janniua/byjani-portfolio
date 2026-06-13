// @ts-check
import { defineConfig } from "astro/config";

// NOTE: when deploying to GitHub Pages, update `site` and `base` to match the repo.
// For a project page the URL is https://<user>.github.io/<repo>/ → set base: "/<repo>".
// For a user page (repo named <user>.github.io) or a custom domain, leave base undefined.
const SITE = process.env.SITE_URL || "https://example.github.io";
const BASE = process.env.BASE_PATH || undefined;

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "ignore",
  image: {
    // allow large source images to be processed
    service: { entrypoint: "astro/assets/services/sharp" },
  },
});
