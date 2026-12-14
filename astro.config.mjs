// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The public URL of the site, used for canonical links and social previews.
  // Change it when you connect a custom domain (e.g. 'https://example.com').
  site: 'https://nazarkhatsko.github.io',

  // Every page is built as a folder with index.html, so URLs end with "/".
  trailingSlash: 'always',
});
