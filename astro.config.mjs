// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The public URL of the site, used for canonical links and social previews.
  // Keep it in sync with public/CNAME.
  site: 'https://khatsko.me',

  // Every page is built as a folder with index.html, so URLs end with "/".
  trailingSlash: 'always',
});
