// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Static site, hosted on Netlify (settings in netlify.toml).
// `site` is the site's public address, used for canonical links and link-preview
// images. Netlify provides it as URL during its builds (the custom domain once
// one is added, otherwise https://chayapoothi.netlify.app). Local builds have none.

// Node's environment variables, read loosely: the project has no Node type definitions.
const env = /** @type {any} */ (globalThis).process?.env ?? {};

export default defineConfig({
  site: env.URL || undefined,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
