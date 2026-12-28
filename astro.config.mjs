// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Change this to your real domain once it's live (used for canonical URLs / sitemaps).
  site: 'https://www.example.com',

  // Plain HTML/CSS/JS output — upload the contents of `dist/` to GoDaddy.
  output: 'static',

  // `/about` is built as `/about/index.html`, which Apache (GoDaddy) serves
  // without needing any rewrite rules.
  build: {
    format: 'directory',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
