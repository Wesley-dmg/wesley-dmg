// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Dépôt `wesley-dmg` = site « projet » GitHub Pages : https://wesley-dmg.github.io/wesley-dmg/
// Si le site passe un jour à la racine (dépôt `wesley-dmg.github.io` ou domaine personnalisé),
// mettre BASE à '' : tous les liens passent par ces valeurs.
const BASE = '/wesley-dmg';

export default defineConfig({
  site: 'https://wesley-dmg.github.io',
  base: BASE,
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    // Pages /en/ et /fr/ ; la racine / est une page de redirection écrite à la main
    // (src/pages/index.astro) qui choisit la langue du visiteur.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      // La page 404 et la redirection racine (noindex) n'ont pas leur place dans le sitemap.
      filter: (page) => new URL(page).pathname !== `${BASE}/` && !page.endsWith('/404/'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
